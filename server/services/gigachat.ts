// GigaChat API integration service
interface GigaChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  attachments?: Array<{
    type: "image";
    data: string; // base64 encoded image
  }>;
}

interface GigaChatResponse {
  choices: Array<{
    message: {
      role: "assistant";
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

interface TreeAnalysisResult {
  species: {
    commonName: string;
    scientificName: string;
    confidence: number;
  };
  health: {
    status: "healthy" | "warning" | "danger";
    score: number;
    issues: string[];
  };
  recommendations: string[];
  description: string;
}

class GigaChatService {
  private authKey: string;
  private clientId: string;
  private scope: string;
  private accessToken: string | null = null;
  private tokenExpiry: number | null = null;
  private baseUrl = "https://gigachat.devices.sberbank.ru/api/v1";
  private authUrl = "https://ngw.devices.sberbank.ru:9443/api/v2/oauth";

  constructor(authKey?: string, clientId?: string, scope?: string) {
    this.authKey = authKey || process.env.GIGACHAT_AUTHORIZATION_KEY || "";
    this.clientId = clientId || process.env.GIGACHAT_CLIENT_ID || "";
    this.scope = scope || process.env.GIGACHAT_SCOPE || "GIGACHAT_API_PERS";
  }

  private async getAccessToken(): Promise<string> {
    // Check if we have a valid token
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    if (!this.authKey || !this.clientId) {
      throw new Error("GigaChat credentials не найдены. Проверьте GIGACHAT_AUTHORIZATION_KEY и GIGACHAT_CLIENT_ID.");
    }

    try {
      const response = await fetch(this.authUrl, {
        method: "POST",
        headers: {
          "Authorization": `Basic ${this.authKey}`,
          "RqUID": this.clientId,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `scope=${this.scope}`,
      });

      if (!response.ok) {
        throw new Error(`Ошибка аутентификации GigaChat: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      this.accessToken = data.access_token;
      this.tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // Subtract 1 minute for safety
      
      return this.accessToken!;
    } catch (error) {
      console.error("Ошибка получения токена GigaChat:", error);
      throw error;
    }
  }

  private async makeRequest(endpoint: string, payload: any, signal?: AbortSignal): Promise<any> {
    const token = await this.getAccessToken();

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal,
    });

    if (!response.ok) {
      throw new Error(`GigaChat API ошибка: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async analyzeTreePhoto(imageBase64: string, additionalContext?: string): Promise<TreeAnalysisResult> {
    const systemPrompt = `Ты эксперт по деревьям и городскому лесоводству. Проанализируй фотографию дерева и предоставь подробную информацию:

1. ИДЕНТИФИКАЦИЯ ВИДА:
- Определи вид дерева (русское и латинское названия)
- Укажи уровень уверенности (0-1)

2. ОЦЕНКА ЗДОРОВЬЯ:
- Общий статус: здоровое/требует внимания/критическое состояние
- Балл здоровья (1-100)
- Выявленные проблемы (болезни, повреждения, паразиты)

3. РЕКОМЕНДАЦИИ:
- Конкретные действия по уходу
- Сроки выполнения
- Меры профилактики

Отвечай на русском языке, будь конкретным и практичным.`;

    const userPrompt = `Проанализируй это дерево. ${additionalContext ? `Дополнительная информация: ${additionalContext}` : ""}`;

    const messages: GigaChatMessage[] = [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: userPrompt,
        attachments: [{
          type: "image",
          data: imageBase64
        }]
      }
    ];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000); // 30 секунд таймаут

    try {
      const response: GigaChatResponse = await this.makeRequest("/chat/completions", {
        model: "GigaChat",
        messages,
        max_tokens: 2000,
        temperature: 0.3,
      }, controller.signal);

      clearTimeout(timeout);
      
      const content = response.choices[0]?.message?.content || "";
      
      if (!content) {
        throw new Error("Пустой ответ от GigaChat");
      }
      
      // Parse the response to structured format
      const analysisResult = this.parseAnalysisResponse(content);
      
      return analysisResult;
    } catch (error) {
      clearTimeout(timeout);
      console.error("Ошибка анализа фото дерева:", error);
      throw error;
    }
  }

  async chatWithAssistant(messages: GigaChatMessage[]): Promise<{ content: string; tokenCount: number }> {
    const systemPrompt = `Ты TreeLLM - экспертный помощник по городскому лесоводству и экологии. 

Твоя экспертиза:
- Идентификация видов деревьев
- Диагностика болезней и вредителей
- Рекомендации по посадке и уходу
- Городская экология и зеленые зоны
- Законодательство в сфере озеленения

Принципы работы:
- Отвечай на русском языке
- Будь конкретным и практичным
- Давай научно обоснованные советы
- При неуверенности рекомендуй консультацию с местными специалистами
- Поощряй экологически ответственное поведение`;

    const chatMessages: GigaChatMessage[] = [
      { role: "system", content: systemPrompt },
      ...messages
    ];

    try {
      const response: GigaChatResponse = await this.makeRequest("/chat/completions", {
        model: "GigaChat",
        messages: chatMessages,
        max_tokens: 1500,
        temperature: 0.7,
      });

      const content = response.choices[0]?.message?.content || "";
      const tokenCount = response.usage?.total_tokens || 0;
      
      return { content, tokenCount };
    } catch (error) {
      console.error("Ошибка чата с ассистентом:", error);
      throw error;
    }
  }

  private parseAnalysisResponse(content: string): TreeAnalysisResult {
    // Simple parsing logic - in production use more sophisticated NLP
    const lines = content.split('\n').filter(line => line.trim());
    
    // Extract species information
    const speciesMatch = content.match(/(?:вид|дерево)[:\s]*([^(]+)\(([^)]+)\)/i);
    const species = {
      commonName: speciesMatch?.[1]?.trim() || "Неопределен",
      scientificName: speciesMatch?.[2]?.trim() || "Неопределен",
      confidence: 0.7 // Default confidence
    };

    // Extract confidence if mentioned
    const confidenceMatch = content.match(/уверенност[ьи][:\s]*(\d+(?:[.,]\d+)?)/i);
    if (confidenceMatch) {
      species.confidence = parseFloat(confidenceMatch[1].replace(',', '.'));
    }

    // Determine health status
    let status: "healthy" | "warning" | "danger" = "healthy";
    let score = 80;

    if (content.match(/критическ|опасн|серьезн|плох/i)) {
      status = "danger";
      score = 30;
    } else if (content.match(/внимани|проблем|болен|поврежд/i)) {
      status = "warning";
      score = 60;
    }

    // Extract health score if mentioned
    const scoreMatch = content.match(/(?:балл|оценка|состояние)[:\s]*(\d+)/i);
    if (scoreMatch) {
      score = parseInt(scoreMatch[1]);
    }

    // Extract issues
    const issues: string[] = [];
    const problemKeywords = ['болезн', 'вредител', 'поврежд', 'сухи', 'гнил', 'трещин'];
    problemKeywords.forEach(keyword => {
      const regex = new RegExp(`[^.]*${keyword}[^.]*`, 'gi');
      const matches = content.match(regex);
      if (matches) {
        issues.push(...matches.map(m => m.trim()));
      }
    });

    // Extract recommendations
    const recommendations: string[] = [];
    const recSection = content.match(/рекоменд[^:]*:?\s*(.*?)(?=\n\n|\n[А-ЯЁ]|$)/i);
    if (recSection) {
      const recText = recSection[1];
      const recLines = recText.split(/[.;]/).filter(line => line.trim() && line.length > 10);
      recommendations.push(...recLines.map(line => line.trim()));
    }

    return {
      species,
      health: {
        status,
        score,
        issues: issues.slice(0, 5) // Limit to 5 main issues
      },
      recommendations: recommendations.slice(0, 5), // Limit to 5 main recommendations
      description: content.substring(0, 500) // First 500 chars as description
    };
  }
}

export { GigaChatService, type TreeAnalysisResult, type GigaChatMessage };