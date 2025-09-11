import { type WaitlistSubmission, type ContactSubmission, type InsertWaitlistSubmission, type InsertContactSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createWaitlistSubmission(submission: InsertWaitlistSubmission): Promise<WaitlistSubmission>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getWaitlistSubmissions(): Promise<WaitlistSubmission[]>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private waitlistSubmissions: Map<string, WaitlistSubmission>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.waitlistSubmissions = new Map();
    this.contactSubmissions = new Map();
  }

  async createWaitlistSubmission(submission: InsertWaitlistSubmission): Promise<WaitlistSubmission> {
    const id = randomUUID();
    const newSubmission: WaitlistSubmission = {
      ...submission,
      id,
      createdAt: new Date(),
      location: submission.location || null,
      company: submission.company || null,
      message: submission.message || null,
    };
    this.waitlistSubmissions.set(id, newSubmission);
    return newSubmission;
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const newSubmission: ContactSubmission = {
      ...submission,
      id,
      createdAt: new Date(),
      location: submission.location || null,
      company: submission.company || null,
      phone: submission.phone || null,
      callback: submission.callback || false,
    };
    this.contactSubmissions.set(id, newSubmission);
    return newSubmission;
  }

  async getWaitlistSubmissions(): Promise<WaitlistSubmission[]> {
    return Array.from(this.waitlistSubmissions.values());
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
