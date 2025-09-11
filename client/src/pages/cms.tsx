import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface ContentSection {
  id: string;
  title: string;
  content: string;
  type: 'text' | 'textarea' | 'url';
  updatedAt?: Date;
}

const defaultContent: ContentSection[] = [
  {
    id: 'hero-title-1',
    title: 'Hero Slide 1 - Title',
    content: 'Fully Digital Vending',
    type: 'text'
  },
  {
    id: 'hero-subtitle-1',
    title: 'Hero Slide 1 - Subtitle',
    content: 'Modern UI and fast payments',
    type: 'text'
  },
  {
    id: 'hero-image-1',
    title: 'Hero Slide 1 - Image URL',
    content: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    type: 'url'
  },
  {
    id: 'about-title',
    title: 'About Section - Title',
    content: 'About Us',
    type: 'text'
  },
  {
    id: 'about-description',
    title: 'About Section - Description',
    content: 'Pro Vending Group designs, installs, and operates modern automated retail experiences, bringing premium, state-of-the-art vending machines, smart fridges and micro markets to your locations, stocked with data-backed products your people love.',
    type: 'textarea'
  },
  {
    id: 'contact-email',
    title: 'Contact Email',
    content: 'contact@provendinggroup.com',
    type: 'text'
  },
  {
    id: 'contact-phone',
    title: 'Contact Phone',
    content: '02071676483',
    type: 'text'
  },
  {
    id: 'company-name',
    title: 'Company Name',
    content: 'Pro Vending Group',
    type: 'text'
  }
];

export default function CMS() {
  const [authToken, setAuthToken] = useState(localStorage.getItem('adminToken') || '');
  const [showLogin, setShowLogin] = useState(!authToken);
  const [editedContent, setEditedContent] = useState<Record<string, string>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: content = [], isLoading } = useQuery({
    queryKey: ['/api/cms'],
    queryFn: async () => {
      const response = await fetch('/api/cms');
      if (!response.ok) throw new Error('Failed to fetch content');
      const data = await response.json();
      return data.content as ContentSection[];
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (contentItem: ContentSection) => {
      const response = await apiRequest('POST', '/api/cms', {
        id: contentItem.id,
        title: contentItem.title,
        content: contentItem.content,
        type: contentItem.type,
      }, {
        headers: {
          'Authorization': `Bearer ${authToken}`
        }
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cms'] });
      setEditedContent({});
      toast({
        title: "Content Updated",
        description: "Your changes have been saved successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update content.",
        variant: "destructive",
      });
    },
  });

  const handleLogin = (token: string) => {
    localStorage.setItem('adminToken', token);
    setAuthToken(token);
    setShowLogin(false);
  };

  const handleContentChange = (id: string, newContent: string) => {
    setEditedContent(prev => ({
      ...prev,
      [id]: newContent
    }));
  };
  
  const getContentValue = (item: ContentSection) => {
    return editedContent[item.id] ?? item.content;
  };
  
  const isItemDirty = (item: ContentSection) => {
    return editedContent[item.id] !== undefined && editedContent[item.id] !== item.content;
  };
  
  const isDirty = Object.keys(editedContent).length > 0;

  const saveAllChanges = () => {
    const changedItems = content.filter(item => isItemDirty(item));
    
    changedItems.forEach(item => {
      const updatedItem = {
        ...item,
        content: editedContent[item.id]
      };
      updateMutation.mutate(updatedItem);
    });
  };

  const resetChanges = () => {
    setEditedContent({});
    toast({
      title: "Changes Reset",
      description: "All unsaved changes have been discarded.",
    });
  };

  const exportContent = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'pvg-content.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast({
      title: "Content Exported",
      description: "Content has been exported to JSON file.",
    });
  };

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">CMS Login</h2>
            <p className="mt-2 text-sm text-gray-600">Access the content management system</p>
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            const token = formData.get('token') as string;
            handleLogin(token);
          }}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="token">Admin Token</Label>
                <Input
                  id="token"
                  name="token"
                  type="password"
                  placeholder="Enter admin token"
                  required
                  data-testid="input-cms-token"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-cms-login">
                Login to CMS
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900" data-testid="text-cms-title">
            Content Management System
          </h1>
          <p className="mt-2 text-gray-600">
            Update website content without code changes
          </p>
          
          <div className="mt-4 flex gap-3">
            <Button 
              onClick={saveAllChanges} 
              disabled={!isDirty || updateMutation.isPending}
              className="bg-green-600 hover:bg-green-700"
              data-testid="button-save-content"
            >
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button 
              onClick={resetChanges} 
              variant="outline"
              disabled={!isDirty}
              data-testid="button-reset-content"
            >
              Reset Changes
            </Button>
            <Button 
              onClick={exportContent} 
              variant="outline"
              data-testid="button-export-content"
            >
              Export Content
            </Button>
            <Button 
              onClick={() => {
                localStorage.removeItem('adminToken');
                setShowLogin(true);
              }} 
              variant="outline"
              data-testid="button-logout-cms"
            >
              Logout
            </Button>
          </div>
          
          {isDirty && (
            <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
              <p className="text-sm text-yellow-800">
                You have unsaved changes. Remember to save your content.
              </p>
            </div>
          )}
        </div>

        {isLoading && (
          <div className="text-center py-8">
            <p>Loading content...</p>
          </div>
        )}
        
        <div className="space-y-6">
          {content.map((section) => (
            <Card key={section.id} data-testid={`cms-section-${section.id}`}>
              <CardHeader>
                <CardTitle className="text-lg">{section.title}</CardTitle>
                <CardDescription>
                  ID: {section.id} | Type: {section.type}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor={section.id}>Content</Label>
                  {section.type === 'textarea' ? (
                    <Textarea
                      id={section.id}
                      value={getContentValue(section)}
                      onChange={(e) => handleContentChange(section.id, e.target.value)}
                      rows={4}
                      className={`w-full ${isItemDirty(section) ? 'border-orange-500' : ''}`}
                      data-testid={`textarea-${section.id}`}
                    />
                  ) : (
                    <Input
                      id={section.id}
                      value={getContentValue(section)}
                      onChange={(e) => handleContentChange(section.id, e.target.value)}
                      className={`w-full ${isItemDirty(section) ? 'border-orange-500' : ''}`}
                      placeholder={section.type === 'url' ? 'https://...' : 'Enter content'}
                      data-testid={`input-${section.id}`}
                    />
                  )}
                  {isItemDirty(section) && (
                    <p className="text-xs text-orange-600">Unsaved changes</p>
                  )}
                  {section.type === 'url' && getContentValue(section) && (
                    <div className="mt-2">
                      <img 
                        src={getContentValue(section)} 
                        alt="Preview" 
                        className="max-w-xs h-20 object-cover rounded border"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Usage Instructions</h3>
          <div className="text-sm text-blue-800 space-y-2">
            <p>• Content changes are saved locally and persist across browser sessions</p>
            <p>• Image URLs should be publicly accessible (https:// recommended)</p>
            <p>• Use "Export Content" to backup your customizations</p>
            <p>• "Reset to Defaults" will restore original content</p>
            <p>• Changes take effect immediately after saving</p>
          </div>
        </div>
      </div>
    </div>
  );
}