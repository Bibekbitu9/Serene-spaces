import { type User, type InsertUser, type CallbackRequest, type InsertCallbackRequest, type QuizResult, type InsertQuizResult } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createCallbackRequest(request: InsertCallbackRequest): Promise<CallbackRequest>;
  getCallbackRequests(): Promise<CallbackRequest[]>;
  getCallbackRequest(id: string): Promise<CallbackRequest | undefined>;
  
  createQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  getQuizResults(): Promise<QuizResult[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private callbackRequests: Map<string, CallbackRequest>;
  private quizResults: Map<string, QuizResult>;

  constructor() {
    this.users = new Map();
    this.callbackRequests = new Map();
    this.quizResults = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createCallbackRequest(insertRequest: InsertCallbackRequest): Promise<CallbackRequest> {
    const id = randomUUID();
    const request: CallbackRequest = { 
      ...insertRequest, 
      id, 
      createdAt: new Date(),
      category: insertRequest.category || null
    };
    this.callbackRequests.set(id, request);
    return request;
  }

  async getCallbackRequests(): Promise<CallbackRequest[]> {
    return Array.from(this.callbackRequests.values());
  }

  async getCallbackRequest(id: string): Promise<CallbackRequest | undefined> {
    return this.callbackRequests.get(id);
  }

  async createQuizResult(insertResult: InsertQuizResult): Promise<QuizResult> {
    const id = randomUUID();
    const result: QuizResult = { 
      ...insertResult, 
      id, 
      createdAt: new Date() 
    };
    this.quizResults.set(id, result);
    return result;
  }

  async getQuizResults(): Promise<QuizResult[]> {
    return Array.from(this.quizResults.values());
  }
}

export const storage = new MemStorage();
