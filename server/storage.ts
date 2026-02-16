import { db } from "./db";
import { assessments, type Assessment, type InsertAssessment } from "@shared/schema";

export interface IStorage {
  getAssessments(): Promise<Assessment[]>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
}

export class DatabaseStorage implements IStorage {
  async getAssessments(): Promise<Assessment[]> {
    if (!db) {
      throw new Error("Database not configured");
    }
    return await db.select().from(assessments);
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    if (!db) {
      throw new Error("Database not configured");
    }
    const [assessment] = await db.insert(assessments).values(insertAssessment).returning();
    return assessment;
  }
}

export class InMemoryStorage implements IStorage {
  private assessments: Assessment[] = [];
  private nextId = 1;

  async getAssessments(): Promise<Assessment[]> {
    return [...this.assessments];
  }

  async createAssessment(insertAssessment: InsertAssessment): Promise<Assessment> {
    const assessment: Assessment = {
      id: this.nextId++,
      patientId: insertAssessment.patientId || null,
      gcsScore: insertAssessment.gcsScore || null,
      riskLevel: insertAssessment.riskLevel,
      criteriaMet: insertAssessment.criteriaMet,
      createdAt: new Date(),
    };
    this.assessments.push(assessment);
    return assessment;
  }
}

// Use database storage if DATABASE_URL is set, otherwise use in-memory storage
export const storage = db ? new DatabaseStorage() : new InMemoryStorage();
