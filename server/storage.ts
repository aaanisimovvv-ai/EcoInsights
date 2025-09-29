import { 
  type User, type InsertUser,
  type Tree, type InsertTree,
  type TreePhoto, type InsertTreePhoto,
  type AiAnalysis, type InsertAiAnalysis,
  type Challenge, type InsertChallenge,
  type UserChallenge, type InsertUserChallenge,
  type ChatMessage, type InsertChatMessage,
  type TreeStatus, type ChallengeCategory, type ChallengeDifficulty
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  
  // Tree operations  
  getTree(id: string): Promise<Tree | undefined>;
  getTreesByUser(userId: string): Promise<Tree[]>;
  getTreesByStatus(status: TreeStatus): Promise<Tree[]>;
  getTreesNearby(latitude: number, longitude: number, radiusKm: number): Promise<Tree[]>;
  getAllPublicTrees(): Promise<Tree[]>;
  createTree(tree: InsertTree): Promise<Tree>;
  updateTree(id: string, updates: Partial<InsertTree>): Promise<Tree | undefined>;
  deleteTree(id: string): Promise<boolean>;
  
  // TreePhoto operations
  getTreePhoto(id: string): Promise<TreePhoto | undefined>;
  getTreePhotosByTree(treeId: string): Promise<TreePhoto[]>;
  getTreePhotosByUser(userId: string): Promise<TreePhoto[]>;
  createTreePhoto(photo: InsertTreePhoto): Promise<TreePhoto>;
  updateTreePhoto(id: string, updates: Partial<InsertTreePhoto>): Promise<TreePhoto | undefined>;
  deleteTreePhoto(id: string): Promise<boolean>;
  
  // AI Analysis operations
  getAiAnalysis(id: string): Promise<AiAnalysis | undefined>;
  getAiAnalysesByPhoto(photoId: string): Promise<AiAnalysis[]>;
  getAiAnalysesByUser(userId: string): Promise<AiAnalysis[]>;
  getAiAnalysesByTree(treeId: string): Promise<AiAnalysis[]>;
  createAiAnalysis(analysis: InsertAiAnalysis): Promise<AiAnalysis>;
  updateAiAnalysis(id: string, updates: Partial<InsertAiAnalysis>): Promise<AiAnalysis | undefined>;
  deleteAiAnalysis(id: string): Promise<boolean>;
  
  // Challenge operations
  getChallenge(id: string): Promise<Challenge | undefined>;
  getChallengesByCategory(category: ChallengeCategory): Promise<Challenge[]>;
  getActiveChallenges(): Promise<Challenge[]>;
  getAllChallenges(): Promise<Challenge[]>;
  createChallenge(challenge: InsertChallenge): Promise<Challenge>;
  updateChallenge(id: string, updates: Partial<InsertChallenge>): Promise<Challenge | undefined>;
  deleteChallenge(id: string): Promise<boolean>;
  
  // UserChallenge operations
  getUserChallenge(id: string): Promise<UserChallenge | undefined>;
  getUserChallenges(userId: string): Promise<UserChallenge[]>;
  getChallengeParticipants(challengeId: string): Promise<UserChallenge[]>;
  joinChallenge(userId: string, challengeId: string): Promise<UserChallenge>;
  updateChallengeProgress(id: string, progress: number): Promise<UserChallenge | undefined>;
  completeChallenge(id: string): Promise<UserChallenge | undefined>;
  leaveChallengeChallenge(id: string): Promise<boolean>;
  
  // ChatMessage operations
  getChatMessage(id: string): Promise<ChatMessage | undefined>;
  getChatMessages(userId: string, sessionId: string): Promise<ChatMessage[]>;
  getUserChatSessions(userId: string): Promise<string[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  deleteChatMessage(id: string): Promise<boolean>;
  deleteChatSession(userId: string, sessionId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private trees: Map<string, Tree>;
  private treePhotos: Map<string, TreePhoto>;
  private aiAnalyses: Map<string, AiAnalysis>;
  private challenges: Map<string, Challenge>;
  private userChallenges: Map<string, UserChallenge>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.trees = new Map();
    this.treePhotos = new Map();
    this.aiAnalyses = new Map();
    this.challenges = new Map();
    this.userChallenges = new Map();
    this.chatMessages = new Map();
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const now = new Date();
    const user: User = { 
      ...insertUser, 
      id, 
      role: insertUser.role || "user",
      level: insertUser.level || 1,
      xp: insertUser.xp || 0,
      fullName: insertUser.fullName || null,
      avatarUrl: insertUser.avatarUrl || null,
      createdAt: now, 
      updatedAt: now 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser: User = { 
      ...user, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  // Tree operations
  async getTree(id: string): Promise<Tree | undefined> {
    return this.trees.get(id);
  }

  async getTreesByUser(userId: string): Promise<Tree[]> {
    return Array.from(this.trees.values()).filter(tree => tree.userId === userId);
  }

  async getTreesByStatus(status: TreeStatus): Promise<Tree[]> {
    return Array.from(this.trees.values()).filter(tree => tree.status === status);
  }

  async getTreesNearby(latitude: number, longitude: number, radiusKm: number): Promise<Tree[]> {
    // Simple distance calculation - in real implementation use proper geospatial queries
    return Array.from(this.trees.values()).filter(tree => {
      if (!tree.latitude || !tree.longitude) return false;
      const distance = this.calculateDistance(
        Number(tree.latitude), Number(tree.longitude), 
        latitude, longitude
      );
      return distance <= radiusKm;
    });
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  async getAllPublicTrees(): Promise<Tree[]> {
    return Array.from(this.trees.values()).filter(tree => tree.isPublic);
  }

  async createTree(insertTree: InsertTree): Promise<Tree> {
    const id = randomUUID();
    const now = new Date();
    const tree: Tree = { 
      ...insertTree, 
      id, 
      status: insertTree.status || "unknown",
      isPublic: insertTree.isPublic !== false,
      species: insertTree.species || null,
      commonName: insertTree.commonName || null,
      scientificName: insertTree.scientificName || null,
      healthScore: insertTree.healthScore || null,
      latitude: insertTree.latitude || null,
      longitude: insertTree.longitude || null,
      address: insertTree.address || null,
      description: insertTree.description || null,
      plantedDate: insertTree.plantedDate || null,
      lastInspection: insertTree.lastInspection || null,
      userId: insertTree.userId || null,
      createdAt: now, 
      updatedAt: now 
    };
    this.trees.set(id, tree);
    return tree;
  }

  async updateTree(id: string, updates: Partial<InsertTree>): Promise<Tree | undefined> {
    const tree = this.trees.get(id);
    if (!tree) return undefined;
    
    const updatedTree: Tree = { 
      ...tree, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.trees.set(id, updatedTree);
    return updatedTree;
  }

  async deleteTree(id: string): Promise<boolean> {
    return this.trees.delete(id);
  }

  // TreePhoto operations
  async getTreePhoto(id: string): Promise<TreePhoto | undefined> {
    return this.treePhotos.get(id);
  }

  async getTreePhotosByTree(treeId: string): Promise<TreePhoto[]> {
    return Array.from(this.treePhotos.values()).filter(photo => photo.treeId === treeId);
  }

  async getTreePhotosByUser(userId: string): Promise<TreePhoto[]> {
    return Array.from(this.treePhotos.values()).filter(photo => photo.userId === userId);
  }

  async createTreePhoto(insertPhoto: InsertTreePhoto): Promise<TreePhoto> {
    const id = randomUUID();
    const photo: TreePhoto = { 
      ...insertPhoto, 
      id, 
      treeId: insertPhoto.treeId || null,
      description: insertPhoto.description || null,
      tags: insertPhoto.tags || null,
      createdAt: new Date() 
    };
    this.treePhotos.set(id, photo);
    return photo;
  }

  async updateTreePhoto(id: string, updates: Partial<InsertTreePhoto>): Promise<TreePhoto | undefined> {
    const photo = this.treePhotos.get(id);
    if (!photo) return undefined;
    
    const updatedPhoto: TreePhoto = { ...photo, ...updates };
    this.treePhotos.set(id, updatedPhoto);
    return updatedPhoto;
  }

  async deleteTreePhoto(id: string): Promise<boolean> {
    return this.treePhotos.delete(id);
  }

  // AI Analysis operations
  async getAiAnalysis(id: string): Promise<AiAnalysis | undefined> {
    return this.aiAnalyses.get(id);
  }

  async getAiAnalysesByPhoto(photoId: string): Promise<AiAnalysis[]> {
    return Array.from(this.aiAnalyses.values()).filter(analysis => analysis.photoId === photoId);
  }

  async getAiAnalysesByUser(userId: string): Promise<AiAnalysis[]> {
    return Array.from(this.aiAnalyses.values()).filter(analysis => analysis.userId === userId);
  }

  async getAiAnalysesByTree(treeId: string): Promise<AiAnalysis[]> {
    return Array.from(this.aiAnalyses.values()).filter(analysis => analysis.treeId === treeId);
  }

  async createAiAnalysis(insertAnalysis: InsertAiAnalysis): Promise<AiAnalysis> {
    const id = randomUUID();
    const analysis: AiAnalysis = { 
      ...insertAnalysis, 
      id, 
      model: insertAnalysis.model || "gigachat",
      treeId: insertAnalysis.treeId || null,
      confidence: insertAnalysis.confidence || null,
      recommendations: insertAnalysis.recommendations || null,
      processingTime: insertAnalysis.processingTime || null,
      createdAt: new Date() 
    };
    this.aiAnalyses.set(id, analysis);
    return analysis;
  }

  async updateAiAnalysis(id: string, updates: Partial<InsertAiAnalysis>): Promise<AiAnalysis | undefined> {
    const analysis = this.aiAnalyses.get(id);
    if (!analysis) return undefined;
    
    const updatedAnalysis: AiAnalysis = { ...analysis, ...updates };
    this.aiAnalyses.set(id, updatedAnalysis);
    return updatedAnalysis;
  }

  async deleteAiAnalysis(id: string): Promise<boolean> {
    return this.aiAnalyses.delete(id);
  }

  // Challenge operations
  async getChallenge(id: string): Promise<Challenge | undefined> {
    return this.challenges.get(id);
  }

  async getChallengesByCategory(category: ChallengeCategory): Promise<Challenge[]> {
    return Array.from(this.challenges.values()).filter(challenge => challenge.category === category);
  }

  async getActiveChallenges(): Promise<Challenge[]> {
    const now = new Date();
    return Array.from(this.challenges.values()).filter(challenge => 
      challenge.isActive && 
      (!challenge.endDate || challenge.endDate > now)
    );
  }

  async getAllChallenges(): Promise<Challenge[]> {
    return Array.from(this.challenges.values());
  }

  async createChallenge(insertChallenge: InsertChallenge): Promise<Challenge> {
    const id = randomUUID();
    const challenge: Challenge = { 
      ...insertChallenge, 
      id, 
      points: insertChallenge.points || 0,
      maxProgress: insertChallenge.maxProgress || 1,
      startDate: insertChallenge.startDate || new Date(),
      endDate: insertChallenge.endDate || null,
      isActive: insertChallenge.isActive !== false,
      requirements: insertChallenge.requirements || null,
      createdBy: insertChallenge.createdBy || null,
      createdAt: new Date() 
    };
    this.challenges.set(id, challenge);
    return challenge;
  }

  async updateChallenge(id: string, updates: Partial<InsertChallenge>): Promise<Challenge | undefined> {
    const challenge = this.challenges.get(id);
    if (!challenge) return undefined;
    
    const updatedChallenge: Challenge = { ...challenge, ...updates };
    this.challenges.set(id, updatedChallenge);
    return updatedChallenge;
  }

  async deleteChallenge(id: string): Promise<boolean> {
    return this.challenges.delete(id);
  }

  // UserChallenge operations
  async getUserChallenge(id: string): Promise<UserChallenge | undefined> {
    return this.userChallenges.get(id);
  }

  async getUserChallenges(userId: string): Promise<UserChallenge[]> {
    return Array.from(this.userChallenges.values()).filter(uc => uc.userId === userId);
  }

  async getChallengeParticipants(challengeId: string): Promise<UserChallenge[]> {
    return Array.from(this.userChallenges.values()).filter(uc => uc.challengeId === challengeId);
  }

  async joinChallenge(userId: string, challengeId: string): Promise<UserChallenge> {
    // Check if user already joined this challenge
    const existing = Array.from(this.userChallenges.values()).find(
      uc => uc.userId === userId && uc.challengeId === challengeId
    );
    if (existing) return existing;

    const id = randomUUID();
    const userChallenge: UserChallenge = {
      id,
      userId,
      challengeId,
      progress: 0,
      isCompleted: false,
      completedAt: null,
      joinedAt: new Date()
    };
    this.userChallenges.set(id, userChallenge);
    return userChallenge;
  }

  async updateChallengeProgress(id: string, progress: number): Promise<UserChallenge | undefined> {
    const userChallenge = this.userChallenges.get(id);
    if (!userChallenge) return undefined;

    const challenge = await this.getChallenge(userChallenge.challengeId);
    const isCompleted = challenge ? progress >= challenge.maxProgress : false;
    
    const updated: UserChallenge = { 
      ...userChallenge, 
      progress,
      isCompleted,
      completedAt: isCompleted ? new Date() : userChallenge.completedAt
    };
    this.userChallenges.set(id, updated);
    return updated;
  }

  async completeChallenge(id: string): Promise<UserChallenge | undefined> {
    const userChallenge = this.userChallenges.get(id);
    if (!userChallenge) return undefined;

    const updated: UserChallenge = { 
      ...userChallenge, 
      isCompleted: true,
      completedAt: new Date()
    };
    this.userChallenges.set(id, updated);
    return updated;
  }

  async leaveChallengeChallenge(id: string): Promise<boolean> {
    return this.userChallenges.delete(id);
  }

  // ChatMessage operations
  async getChatMessage(id: string): Promise<ChatMessage | undefined> {
    return this.chatMessages.get(id);
  }

  async getChatMessages(userId: string, sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(msg => msg.userId === userId && msg.sessionId === sessionId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  async getUserChatSessions(userId: string): Promise<string[]> {
    const sessions = new Set<string>();
    Array.from(this.chatMessages.values())
      .filter(msg => msg.userId === userId)
      .forEach(msg => sessions.add(msg.sessionId));
    return Array.from(sessions);
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = { 
      ...insertMessage, 
      id,
      model: insertMessage.model || "gigachat", 
      attachments: insertMessage.attachments || null,
      tokenCount: insertMessage.tokenCount || null,
      createdAt: new Date() 
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async deleteChatMessage(id: string): Promise<boolean> {
    return this.chatMessages.delete(id);
  }

  async deleteChatSession(userId: string, sessionId: string): Promise<boolean> {
    const messagesToDelete = Array.from(this.chatMessages.entries())
      .filter(([_, msg]) => msg.userId === userId && msg.sessionId === sessionId);
    
    messagesToDelete.forEach(([id, _]) => {
      this.chatMessages.delete(id);
    });
    
    return messagesToDelete.length > 0;
  }
}

export const storage = new MemStorage();
