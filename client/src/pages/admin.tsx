import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface WaitlistSubmission {
  id: string;
  name: string;
  email: string;
  company: string | null;
  location: string | null;
  message: string | null;
  createdAt: Date | null;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  location: string | null;
  message: string;
  callback: boolean | null;
  createdAt: Date | null;
}

function formatDate(date: Date | string | null): string {
  if (!date) return 'Unknown';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
}

function WaitlistCard({ submission }: { submission: WaitlistSubmission }) {
  return (
    <Card className="mb-4" data-testid={`waitlist-card-${submission.id}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{submission.name}</CardTitle>
            <CardDescription>{submission.email}</CardDescription>
          </div>
          <Badge variant="outline">{formatDate(submission.createdAt)}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {submission.company && (
            <p><strong>Company:</strong> {submission.company}</p>
          )}
          {submission.location && (
            <p><strong>Location:</strong> {submission.location}</p>
          )}
          {submission.message && (
            <div>
              <strong>Message:</strong>
              <p className="mt-1 text-sm text-gray-600 bg-gray-50 p-2 rounded">{submission.message}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function ContactCard({ submission }: { submission: ContactSubmission }) {
  return (
    <Card className="mb-4" data-testid={`contact-card-${submission.id}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{submission.name}</CardTitle>
            <CardDescription>{submission.email}</CardDescription>
            {submission.callback && (
              <Badge variant="destructive" className="mt-1">Callback Requested</Badge>
            )}
          </div>
          <Badge variant="outline">{formatDate(submission.createdAt)}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {submission.phone && (
            <p><strong>Phone:</strong> {submission.phone}</p>
          )}
          {submission.company && (
            <p><strong>Company:</strong> {submission.company}</p>
          )}
          {submission.location && (
            <p><strong>Location:</strong> {submission.location}</p>
          )}
          <div>
            <strong>Message:</strong>
            <p className="mt-1 text-sm text-gray-600 bg-gray-50 p-2 rounded">{submission.message}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [authToken, setAuthToken] = useState(localStorage.getItem('adminToken') || '');
  const [showLogin, setShowLogin] = useState(!authToken);
  
  const handleLogin = (token: string) => {
    localStorage.setItem('adminToken', token);
    setAuthToken(token);
    setShowLogin(false);
  };

  // Always call hooks at the top level - never conditionally
  const waitlistQuery = useQuery({
    queryKey: ["/api/waitlist", refreshKey],
    queryFn: async () => {
      const response = await fetch("/api/waitlist", {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (!response.ok) {
        if (response.status === 401) {
          setShowLogin(true);
          localStorage.removeItem('adminToken');
        }
        throw new Error("Failed to fetch waitlist submissions");
      }
      const data = await response.json();
      return data.submissions as WaitlistSubmission[];
    },
    enabled: !showLogin && !!authToken,
  });

  const contactQuery = useQuery({
    queryKey: ["/api/contact", refreshKey],
    queryFn: async () => {
      const response = await fetch("/api/contact", {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      if (!response.ok) {
        if (response.status === 401) {
          setShowLogin(true);
          localStorage.removeItem('adminToken');
        }
        throw new Error("Failed to fetch contact submissions");
      }
      const data = await response.json();
      return data.submissions as ContactSubmission[];
    },
    enabled: !showLogin && !!authToken,
  });

  const refresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  // Show login form if not authenticated
  if (showLogin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-bold text-center">Admin Login</h2>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            const token = formData.get('token') as string;
            handleLogin(token);
          }}>
            <input
              name="token"
              type="password"
              placeholder="Admin Token"
              className="w-full px-3 py-2 border rounded"
              required
            />
            <button type="submit" className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900" data-testid="text-admin-title">
            PVG Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Manage waitlist signups and contact form submissions
          </p>
          <Button 
            onClick={refresh} 
            className="mt-4"
            data-testid="button-refresh"
          >
            Refresh Data
          </Button>
        </div>

        <Tabs defaultValue="waitlist" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="waitlist" data-testid="tab-waitlist">
              Waitlist ({waitlistQuery.data?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="contact" data-testid="tab-contact">
              Contact Forms ({contactQuery.data?.length || 0})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="waitlist" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Waitlist Submissions</CardTitle>
                <CardDescription>
                  Users who have joined the priority waitlist for vending machine installations
                </CardDescription>
              </CardHeader>
              <CardContent>
                {waitlistQuery.isLoading && (
                  <p className="text-center py-4" data-testid="text-waitlist-loading">Loading...</p>
                )}
                {waitlistQuery.error && (
                  <p className="text-center py-4 text-red-600" data-testid="text-waitlist-error">
                    Error loading waitlist submissions
                  </p>
                )}
                {waitlistQuery.data && waitlistQuery.data.length === 0 && (
                  <p className="text-center py-4 text-gray-500" data-testid="text-waitlist-empty">
                    No waitlist submissions yet
                  </p>
                )}
                {waitlistQuery.data && waitlistQuery.data.length > 0 && (
                  <div className="space-y-4">
                    {waitlistQuery.data.map((submission) => (
                      <WaitlistCard key={submission.id} submission={submission} />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Contact Form Submissions</CardTitle>
                <CardDescription>
                  Contact requests and callback requests from potential customers
                </CardDescription>
              </CardHeader>
              <CardContent>
                {contactQuery.isLoading && (
                  <p className="text-center py-4" data-testid="text-contact-loading">Loading...</p>
                )}
                {contactQuery.error && (
                  <p className="text-center py-4 text-red-600" data-testid="text-contact-error">
                    Error loading contact submissions
                  </p>
                )}
                {contactQuery.data && contactQuery.data.length === 0 && (
                  <p className="text-center py-4 text-gray-500" data-testid="text-contact-empty">
                    No contact submissions yet
                  </p>
                )}
                {contactQuery.data && contactQuery.data.length > 0 && (
                  <div className="space-y-4">
                    {contactQuery.data.map((submission) => (
                      <ContactCard key={submission.id} submission={submission} />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}