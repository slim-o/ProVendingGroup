import { type WaitlistSubmission, type ContactSubmission, type InsertWaitlistSubmission, type InsertContactSubmission } from "@shared/schema";
import { type CmsContent, type InsertCmsContent } from "@shared/cms-schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createWaitlistSubmission(submission: InsertWaitlistSubmission): Promise<WaitlistSubmission>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getWaitlistSubmissions(): Promise<WaitlistSubmission[]>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  getCmsContent(): Promise<CmsContent[]>;
  updateCmsContent(content: InsertCmsContent): Promise<CmsContent>;
  deleteCmsContent(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private waitlistSubmissions: Map<string, WaitlistSubmission>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private cmsContent: Map<string, CmsContent>;

  constructor() {
    this.waitlistSubmissions = new Map();
    this.contactSubmissions = new Map();
    this.cmsContent = new Map();
    
    // Initialize with default CMS content
    this.initializeDefaultContent();
  }
  
  private initializeDefaultContent() {
    const defaultContent: CmsContent[] = [
      {
        id: 'hero-title-1',
        title: 'Hero Slide 1 - Title',
        content: 'Fully Digital Vending',
        type: 'text',
        updatedAt: new Date(),
      },
      {
        id: 'hero-subtitle-1',
        title: 'Hero Slide 1 - Subtitle',
        content: 'Modern UI and fast payments',
        type: 'text',
        updatedAt: new Date(),
      },
      {
        id: 'about-title',
        title: 'About Section - Title',
        content: 'About Us',
        type: 'text',
        updatedAt: new Date(),
      },
      {
        id: 'company-name',
        title: 'Company Name',
        content: 'Pro Vending Group',
        type: 'text',
        updatedAt: new Date(),
      }
    ];
    
    defaultContent.forEach(item => {
      this.cmsContent.set(item.id, item);
    });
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

  async getCmsContent(): Promise<CmsContent[]> {
    return Array.from(this.cmsContent.values());
  }

  async updateCmsContent(content: InsertCmsContent): Promise<CmsContent> {
    const updatedContent: CmsContent = {
      ...content,
      updatedAt: new Date(),
    };
    this.cmsContent.set(content.id, updatedContent);
    return updatedContent;
  }

  async deleteCmsContent(id: string): Promise<boolean> {
    return this.cmsContent.delete(id);
  }
}

export const storage = new MemStorage();
