import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import analytics from "@/lib/analytics";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  location: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  callback: z.boolean().default(false),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      location: "",
      message: "",
      callback: false,
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      analytics.trackFormSubmission('contact', true, {
        hasPhone: !!form.getValues('phone'),
        hasCompany: !!form.getValues('company'),
        hasLocation: !!form.getValues('location'),
        callbackRequested: !!form.getValues('callback'),
      });
      
      if (data.referralCode) {
        localStorage.setItem("pvgReferralCode", data.referralCode);
        setLocation(`/thank-you?code=${encodeURIComponent(data.referralCode)}`);
      } else {
        toast({
          title: "Message Sent!",
          description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
        });
        form.reset();
      }
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error: any) => {
      analytics.trackFormSubmission('contact', false, {
        error: error.message
      });
      
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-950" data-testid="text-contact-title">
            Contact Us
          </h2>
          <p className="mt-4 text-blue-900/80" data-testid="text-contact-description">
            Prefer email or phone? We're here.
          </p>
          <div className="mt-6 space-y-2 text-blue-900/90">
            <p data-testid="text-contact-email">
              <b>Email:</b> contact@provendinggroup.com
            </p>
            <p data-testid="text-contact-phone">
              <b>Phone:</b> 02071676483
            </p>
          </div>
        </div>
        
        <div className="md:col-span-2 rounded-3xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="text-xl font-semibold text-blue-950" data-testid="text-contact-form-title">
            Request a Callback
          </h3>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 grid sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        placeholder="Your name" 
                        className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        data-testid="input-contact-name"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input 
                        type="tel"
                        placeholder="Phone" 
                        className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        data-testid="input-contact-phone"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormControl>
                      <Input 
                        type="email"
                        placeholder="Email (optional)" 
                        className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        data-testid="input-contact-email"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormControl>
                      <Textarea 
                        rows={3}
                        placeholder="Briefly describe your site (office, gym, etc.)" 
                        className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        data-testid="textarea-contact-message"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="callback"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2 flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-contact-callback"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-sm text-blue-900/70">
                        Request a callback within 24 hours
                      </FormLabel>
                    </div>
                  </FormItem>
                )}
              />
              
              <div className="sm:col-span-2 flex items-center gap-3">
                <Button 
                  type="submit" 
                  disabled={contactMutation.isPending}
                  className="px-6 py-3 rounded-2xl text-white font-semibold shadow hover:opacity-90 transition"
                  style={{ backgroundColor: "#F05A25" }}
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? "Sending..." : "Request a Callback"}
                </Button>
              </div>
              
              <p className="sm:col-span-2 text-xs text-blue-900/60">
                By submitting, you agree we may contact you about your enquiry.
              </p>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
