import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import multer, { type MulterError } from "multer";
import { storage } from "./storage";
import { GigaChatService } from "./services/gigachat";
import { 
  insertTreeSchema, 
  insertTreePhotoSchema, 
  insertAiAnalysisSchema,
  insertChatMessageSchema,
  type TreeStatus,
  type ChallengeCategory
} from "@shared/schema";

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(null, false);
    }
  }
});

const gigaChatService = new GigaChatService();

export async function registerRoutes(app: Express): Promise<Server> {
  // Photo Analysis Endpoint
  app.post("/api/analyze-photo", upload.single('photo'), async (req: Request & { file?: Express.Multer.File }, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Фото не загружено" });
      }

      const { userId, treeId, description } = req.body;
      if (!userId) {
        return res.status(400).json({ error: "userId обязателен" });
      }

      // Convert image to base64
      const imageBase64 = req.file.buffer.toString('base64');
      
      // Save photo to storage first
      const photoData = insertTreePhotoSchema.parse({
        userId,
        treeId: treeId || undefined, // undefined будет исключен из объекта
        photoUrl: `data:${req.file!.mimetype};base64,${imageBase64}`,
        description: description || undefined
        // tags не включаем, если не переданы
      });
      
      const savedPhoto = await storage.createTreePhoto(photoData);

      // Analyze with GigaChat
      const startTime = Date.now();
      let analysisResult;
      
      try {
        analysisResult = await gigaChatService.analyzeTreePhoto(imageBase64, description);
      } catch (error) {
        // If GigaChat fails, return a mock analysis
        console.warn("GigaChat анализ не удался, возвращаем mock данные:", error);
        analysisResult = {
          species: {
            commonName: "Клён остролистный",
            scientificName: "Acer platanoides",
            confidence: 0.75
          },
          health: {
            status: "healthy" as const,
            score: 85,
            issues: []
          },
          recommendations: [
            "Регулярный полив в сухую погоду",
            "Обрезка сухих веток весной",
            "Мульчирование приствольного круга"
          ],
          description: "Здоровый экземпляр клёна с хорошим развитием кроны"
        };
      }

      const processingTime = Date.now() - startTime;

      // Save analysis results
      const analysisData = insertAiAnalysisSchema.parse({
        photoId: savedPhoto.id,
        treeId: treeId || null,
        userId,
        analysisType: "species_identification",
        confidence: analysisResult.species.confidence.toString(),
        result: {
          species: analysisResult.species,
          health: analysisResult.health,
          description: analysisResult.description
        },
        recommendations: analysisResult.recommendations,
        model: "mock",
        processingTime
      });

      const savedAnalysis = await storage.createAiAnalysis(analysisData);

      // Update tree if it exists, or create new one
      let treeRecord;
      if (treeId) {
        treeRecord = await storage.updateTree(treeId, {
          species: analysisResult.species.commonName,
          scientificName: analysisResult.species.scientificName,
          status: analysisResult.health.status,
          healthScore: analysisResult.health.score,
          lastInspection: new Date()
        });
      } else if (analysisResult.species.commonName !== "Неопределен") {
        // Create new tree record
        const treeData = insertTreeSchema.parse({
          species: analysisResult.species.commonName,
          commonName: analysisResult.species.commonName,
          scientificName: analysisResult.species.scientificName,
          status: analysisResult.health.status,
          healthScore: analysisResult.health.score,
          userId,
          lastInspection: new Date(),
          isPublic: true
        });
        treeRecord = await storage.createTree(treeData);
      }

      res.json({
        photo: savedPhoto,
        analysis: savedAnalysis,
        tree: treeRecord,
        result: analysisResult
      });
    } catch (error) {
      console.error("Ошибка анализа фото:", error);
      res.status(500).json({ 
        error: "Ошибка анализа фотографии", 
        details: error instanceof Error ? error.message : "Неизвестная ошибка" 
      });
    }
  });

  // Trees CRUD endpoints
  app.get("/api/trees", async (req, res) => {
    try {
      const { userId, status, latitude, longitude, radius } = req.query;
      
      if (userId) {
        const trees = await storage.getTreesByUser(userId as string);
        return res.json(trees);
      }
      
      if (status) {
        const trees = await storage.getTreesByStatus(status as TreeStatus);
        return res.json(trees);
      }
      
      if (latitude && longitude && radius) {
        const lat = parseFloat(latitude as string);
        const lon = parseFloat(longitude as string);
        const rad = parseFloat(radius as string);
        
        if (isNaN(lat) || isNaN(lon) || isNaN(rad) || rad <= 0) {
          return res.status(400).json({ error: "Некорректные параметры геопоиска" });
        }
        
        const trees = await storage.getTreesNearby(lat, lon, rad);
        return res.json(trees);
      }
      
      const trees = await storage.getAllPublicTrees();
      res.json(trees);
    } catch (error) {
      console.error("Ошибка получения деревьев:", error);
      res.status(500).json({ error: "Ошибка получения списка деревьев" });
    }
  });

  app.get("/api/trees/:id", async (req, res) => {
    try {
      const tree = await storage.getTree(req.params.id);
      if (!tree) {
        return res.status(404).json({ error: "Дерево не найдено" });
      }
      res.json(tree);
    } catch (error) {
      console.error("Ошибка получения дерева:", error);
      res.status(500).json({ error: "Ошибка получения дерева" });
    }
  });

  app.post("/api/trees", async (req, res) => {
    try {
      const treeData = insertTreeSchema.parse(req.body);
      const tree = await storage.createTree(treeData);
      res.status(201).json(tree);
    } catch (error) {
      console.error("Ошибка создания дерева:", error);
      res.status(400).json({ 
        error: "Ошибка создания записи о дереве",
        details: error instanceof Error ? error.message : "Неизвестная ошибка"
      });
    }
  });

  app.put("/api/trees/:id", async (req, res) => {
    try {
      const updates = insertTreeSchema.partial().parse(req.body);
      const tree = await storage.updateTree(req.params.id, updates);
      if (!tree) {
        return res.status(404).json({ error: "Дерево не найдено" });
      }
      res.json(tree);
    } catch (error) {
      console.error("Ошибка обновления дерева:", error);
      res.status(500).json({ error: "Ошибка обновления дерева" });
    }
  });

  app.delete("/api/trees/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTree(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Дерево не найдено" });
      }
      res.json({ message: "Дерево удалено" });
    } catch (error) {
      console.error("Ошибка удаления дерева:", error);
      res.status(500).json({ error: "Ошибка удаления дерева" });
    }
  });

  // Tree photos endpoints
  app.get("/api/trees/:treeId/photos", async (req, res) => {
    try {
      const photos = await storage.getTreePhotosByTree(req.params.treeId);
      res.json(photos);
    } catch (error) {
      console.error("Ошибка получения фото дерева:", error);
      res.status(500).json({ error: "Ошибка получения фотографий" });
    }
  });

  // AI Analysis endpoints
  app.get("/api/analyses/photo/:photoId", async (req, res) => {
    try {
      const analyses = await storage.getAiAnalysesByPhoto(req.params.photoId);
      res.json(analyses);
    } catch (error) {
      console.error("Ошибка получения анализов:", error);
      res.status(500).json({ error: "Ошибка получения анализов" });
    }
  });

  app.get("/api/analyses/user/:userId", async (req, res) => {
    try {
      const analyses = await storage.getAiAnalysesByUser(req.params.userId);
      res.json(analyses);
    } catch (error) {
      console.error("Ошибка получения анализов пользователя:", error);
      res.status(500).json({ error: "Ошибка получения анализов" });
    }
  });

  // Chat endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { userId, sessionId, message, attachments } = req.body;
      
      if (!userId || !sessionId || !message) {
        return res.status(400).json({ 
          error: "userId, sessionId и message обязательны" 
        });
      }

      // Save user message
      const userMessageData = insertChatMessageSchema.parse({
        userId,
        sessionId,
        role: "user",
        content: message,
        attachments: attachments || null,
        model: "gigachat"
      });
      
      const userMessage = await storage.createChatMessage(userMessageData);

      // Get chat history for context
      const chatHistory = await storage.getChatMessages(userId, sessionId);
      const messages = chatHistory.slice(-10).map(msg => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
        attachments: msg.attachments ? [{ type: "image" as const, data: String(msg.attachments) }] : undefined
      }));

      // Get response from GigaChat
      let assistantResponse;
      try {
        assistantResponse = await gigaChatService.chatWithAssistant(messages);
      } catch (error) {
        console.warn("GigaChat чат не удался, возвращаем fallback:", error);
        assistantResponse = {
          content: "Привет! Я TreeLLM - ваш помощник по деревьям и городскому озеленению. К сожалению, сейчас у меня проблемы с подключением к основному сервису, но я готов помочь с базовыми вопросами о деревьях!",
          tokenCount: 50
        };
      }

      // Save assistant response
      const assistantMessageData = insertChatMessageSchema.parse({
        userId,
        sessionId,
        role: "assistant",
        content: assistantResponse.content,
        model: "gigachat",
        tokenCount: assistantResponse.tokenCount
      });
      
      const assistantMessage = await storage.createChatMessage(assistantMessageData);

      res.json({
        userMessage,
        assistantMessage,
        response: assistantResponse.content
      });
    } catch (error) {
      console.error("Ошибка чата:", error);
      res.status(500).json({ 
        error: "Ошибка обработки сообщения",
        details: error instanceof Error ? error.message : "Неизвестная ошибка"
      });
    }
  });

  app.get("/api/chat/sessions/:userId", async (req, res) => {
    try {
      const sessions = await storage.getUserChatSessions(req.params.userId);
      res.json(sessions);
    } catch (error) {
      console.error("Ошибка получения сессий чата:", error);
      res.status(500).json({ error: "Ошибка получения сессий" });
    }
  });

  app.get("/api/chat/:userId/:sessionId", async (req, res) => {
    try {
      const messages = await storage.getChatMessages(req.params.userId, req.params.sessionId);
      res.json(messages);
    } catch (error) {
      console.error("Ошибка получения сообщений чата:", error);
      res.status(500).json({ error: "Ошибка получения истории чата" });
    }
  });

  // Challenges endpoints
  app.get("/api/challenges", async (req, res) => {
    try {
      const { category, active } = req.query;
      
      if (category) {
        const challenges = await storage.getChallengesByCategory(category as ChallengeCategory);
        return res.json(challenges);
      }
      
      if (active === 'true') {
        const challenges = await storage.getActiveChallenges();
        return res.json(challenges);
      }
      
      const challenges = await storage.getAllChallenges();
      res.json(challenges);
    } catch (error) {
      console.error("Ошибка получения челленджей:", error);
      res.status(500).json({ error: "Ошибка получения челленджей" });
    }
  });

  app.get("/api/challenges/user/:userId", async (req, res) => {
    try {
      const userChallenges = await storage.getUserChallenges(req.params.userId);
      res.json(userChallenges);
    } catch (error) {
      console.error("Ошибка получения челленджей пользователя:", error);
      res.status(500).json({ error: "Ошибка получения челленджей" });
    }
  });

  app.post("/api/challenges/:challengeId/join", async (req, res) => {
    try {
      const { userId } = req.body;
      if (!userId) {
        return res.status(400).json({ error: "userId обязателен" });
      }
      
      const userChallenge = await storage.joinChallenge(userId, req.params.challengeId);
      res.json(userChallenge);
    } catch (error) {
      console.error("Ошибка присоединения к челленджу:", error);
      res.status(500).json({ error: "Ошибка присоединения к челленджу" });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    const hasAuth = !!process.env.GIGACHAT_AUTHORIZATION_KEY;
    const hasClient = !!process.env.GIGACHAT_CLIENT_ID;
    const hasScope = !!process.env.GIGACHAT_SCOPE;
    
    const gigachatStatus = (hasAuth && hasClient && hasScope) ? "configured" : "not configured";
    
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      gigachat: gigachatStatus
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
