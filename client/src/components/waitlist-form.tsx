import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import analytics from "@/lib/analytics";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const waitlistSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  location: z.string().optional(),
  message: z.string().optional(),
});

type WaitlistFormData = z.infer<typeof waitlistSchema>;

export default function WaitlistForm() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      location: "",
      message: "",
    },
  });

  const waitlistMutation = useMutation({
    mutationFn: async (data: WaitlistFormData) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: (data) => {
      analytics.trackFormSubmission('waitlist', true, {
        hasCompany: !!form.getValues('company'),
        hasLocation: !!form.getValues('location'),
        hasMessage: !!form.getValues('message'),
      });
      
      if (data.referralCode) {
        localStorage.setItem("pvgReferralCode", data.referralCode);
        setLocation(`/thank-you?code=${encodeURIComponent(data.referralCode)}`);
      } else {
        toast({
          title: "Success!",
          description: "You've been added to the priority waitlist.",
        });
      }
      queryClient.invalidateQueries({ queryKey: ["/api/waitlist"] });
    },
    onError: (error: any) => {
      analytics.trackFormSubmission('waitlist', false, {
        error: error.message
      });
      
      toast({
        title: "Error",
        description: error.message || "Failed to join waitlist. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: WaitlistFormData) => {
    waitlistMutation.mutate(data);
  };

  return (
    <section id="waitlist" className="py-16 md:py-24 bg-blue-50 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-sm text-blue-900/70">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-white">
            <span className="h-2 w-2 rounded-full bg-green-600"></span> 
            Waitlist now open
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-white">
            <span className="h-2 w-2 rounded-full" style={{backgroundColor: "#F05A25"}}></span> 
            Limited availability
          </span>
        </div>
        
        <div className="mt-6 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-950" data-testid="text-waitlist-title">
              Join the Priority Waitlist
            </h2>
            <p className="mt-4 text-blue-900/80" data-testid="text-waitlist-description">
              Due to high demand, our next round of complimentary installations is available by waitlist only. 
              Be among the select few to receive a free machine at your location. Spots are limited and invitations 
              are issued in waitlist order.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-blue-900/80">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-200">
                Join 50+ companies already on the list
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-200">
                <span className="h-2 w-2 rounded-full bg-green-600"></span> 
                Next release: invites go out monthly
              </div>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-blue-100 bg-white p-4">
                <div className="text-sm text-blue-900/70">Typical competitor</div>
                <ul className="mt-1 list-disc list-inside text-xs text-blue-900/80">
                  <li>Monthly rental fees.</li>
                  <li>Maintenance add-ons.</li>
                  <li>Locked-in contracts.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-4">
                <div className="text-sm text-blue-900/70">PVG advantage</div>
                <ul className="mt-1 list-disc list-inside text-xs text-blue-900/80">
                  <li>No upfront costs.</li>
                  <li>Service included.</li>
                  <li>Modern cashless experience.</li>
                  <li>Interactive, energy-efficient retail units.</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm scroll-mt-24">
            <h3 className="text-xl font-semibold text-blue-950" data-testid="text-waitlist-form-title">
              Fast sign-up
            </h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 grid grid-cols-1 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          placeholder="Your name" 
                          className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          data-testid="input-waitlist-name"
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
                    <FormItem>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="Work email" 
                          className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          data-testid="input-waitlist-email"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          placeholder="Company / Site name" 
                          className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          data-testid="input-waitlist-company"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          placeholder="Location / City" 
                          className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          data-testid="input-waitlist-location"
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
                    <FormItem>
                      <FormControl>
                        <Textarea 
                          rows={3}
                          placeholder="Tell us about your footfall and opening hours (optional)" 
                          className="w-full px-4 py-3 rounded-2xl border border-blue-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                          data-testid="textarea-waitlist-message"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex items-center gap-3">
                  <Button 
                    type="submit" 
                    disabled={waitlistMutation.isPending}
                    className="px-6 py-3 rounded-2xl text-white font-semibold shadow hover:opacity-90 transition"
                    style={{ backgroundColor: "#F05A25" }}
                    data-testid="button-submit-waitlist"
                  >
                    {waitlistMutation.isPending ? "Joining..." : "Join the waitlist"}
                  </Button>
                </div>
                
                <p className="text-xs text-blue-900/60">
                  We prioritise based on waitlist order and site suitability.
                </p>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
