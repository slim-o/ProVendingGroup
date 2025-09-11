import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSubmissionSchema, insertContactSubmissionSchema } from "@shared/schema";
import { sendWaitlistNotification, sendContactNotification } from "./emailService";
import { z } from "zod";

// Simple admin authentication middleware
function requireAdminAuth(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization;
  const adminToken = process.env.ADMIN_TOKEN || 'admin123';
  
  if (!authHeader || authHeader !== `Bearer ${adminToken}`) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Waitlist submission endpoint
  app.post("/api/waitlist", async (req, res) => {
    try {
      const validatedData = insertWaitlistSubmissionSchema.parse(req.body);
      const submission = await storage.createWaitlistSubmission(validatedData);
      
      // Send email notification (non-blocking)
      sendWaitlistNotification(submission).catch(error => {
        console.error('Failed to send waitlist notification:', error);
      });
      
      // Generate referral code
      const referralCode = generateReferralCode(validatedData.email || validatedData.name);
      
      res.json({ 
        success: true, 
        message: "Successfully joined the waitlist!",
        referralCode,
        submission: { id: submission.id }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data",
          errors: error.errors
        });
      } else {
        console.error("Waitlist submission error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to process waitlist submission"
        });
      }
    }
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      // Send email notification (non-blocking)
      sendContactNotification(submission).catch(error => {
        console.error('Failed to send contact notification:', error);
      });
      
      // Generate referral code
      const referralCode = generateReferralCode(validatedData.email || validatedData.name);
      
      res.json({ 
        success: true, 
        message: "Message sent successfully! We'll get back to you within 24 hours.",
        referralCode,
        submission: { id: submission.id }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid form data",
          errors: error.errors
        });
      } else {
        console.error("Contact submission error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to send message"
        });
      }
    }
  });

  // Get waitlist submissions (for admin purposes)
  app.get("/api/waitlist", requireAdminAuth, async (req, res) => {
    try {
      const submissions = await storage.getWaitlistSubmissions();
      res.json({ success: true, submissions });
    } catch (error) {
      console.error("Get waitlist error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve submissions"
      });
    }
  });

  // Get contact submissions (for admin purposes)
  app.get("/api/contact", requireAdminAuth, async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json({ success: true, submissions });
    } catch (error) {
      console.error("Get contact submissions error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to retrieve submissions"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateReferralCode(seed: string): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substr(2, 6).toUpperCase();
  const prefix = (seed || '').substring(0, 3).toUpperCase().replace(/[^A-Z]/g, '') || 'PVG';
  return `${prefix}-${timestamp}-${random}`;
}
