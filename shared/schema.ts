import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  patientId: text("patient_id"), // Optional identifier
  gcsScore: integer("gcs_score"),
  riskLevel: text("risk_level").notNull(), // "High", "Medium", "Low"
  criteriaMet: jsonb("criteria_met").$type<string[]>().notNull(), // List of met criteria
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({ 
  id: true, 
  createdAt: true 
});

export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
