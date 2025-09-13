import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, FileText, MessageCircle, CheckSquare, X } from "lucide-react";
import { useState } from "react";

const resources = [
  {
    path: "/users",
    count: "50 users",
    description: "User profiles with personal information",
    icon: Users,
    color: "text-blue-500"
  },
  {
    path: "/posts",
    count: "100 posts",
    description: "Blog posts and articles",
    icon: FileText,
    color: "text-green-500"
  },
  {
    path: "/comments",
    count: "200 comments",
    description: "Comments on posts",
    icon: MessageCircle,
    color: "text-orange-500"
  },
  {
    path: "/todos",
    count: "100 todos",
    description: "Task and todo items",
    icon: CheckSquare,
    color: "text-purple-500"
  }
];

export default function ResourcesSection() {
  const [selectedResource, setSelectedResource] = useState<string | null>(null);
  const [jsonData, setJsonData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCardClick = async (e: React.MouseEvent, resource: any) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (selectedResource === resource.path) {
      setSelectedResource(null);
      setJsonData(null);
      return;
    }

    setLoading(true);
    setSelectedResource(resource.path);
    
    try {
      const response = await fetch(`/api${resource.path}`);
      const data = await response.json();
      // Show first 3 items for better display
      const displayData = Array.isArray(data) ? data.slice(0, 3) : data;
      setJsonData(displayData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setJsonData({ error: 'Failed to fetch data' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 border-t border-border">
      <div className="w-10.5/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-normal font-sans text-foreground mb-4" data-testid="text-resources-title">
            When to use resources
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto" data-testid="text-resources-description">
            MyDummyAPI is perfect for testing purposes when you need reliable fake data for your applications. Use it for prototyping new features, creating demos for clients, or running automated tests without worrying about real data dependencies. Our consistent API responses help you focus on building great user experiences.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h3 className="text-xl font-normal font-sans text-foreground mb-6">Available Resources</h3>
              <p className="text-muted-foreground mb-8">
                MyDummyAPI comes with a set of 4 common resources:
              </p>
              
              <div className="space-y-4">
                {resources.map((resource) => {
                  const IconComponent = resource.icon;
                  return (
                    <div 
                      key={resource.path} 
                      className="flex items-center gap-6 p-6 border border-card-border rounded-lg hover-elevate cursor-pointer transition-colors" 
                      data-testid={`card-resource-${resource.path.slice(1)}`}
                      onClick={(e) => handleCardClick(e, resource)}
                    >
                      <div className="flex-shrink-0">
                        <IconComponent className={`h-8 w-8 ${resource.color}`} />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-mono text-lg font-normal text-foreground mb-2">
                          {resource.path}
                        </h4>
                        <p className="text-sm font-semibold text-primary mb-1">
                          {resource.count}
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {resource.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* JSON Data Display */}
              {selectedResource && (
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-normal font-sans text-foreground">
                      JSON Response for {selectedResource}
                    </h4>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setSelectedResource(null);
                        setJsonData(null);
                      }}
                      data-testid="button-close-json"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {loading ? (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Loading...</p>
                    </div>
                  ) : (
                    <pre className="bg-muted/30 p-4 rounded-lg text-sm overflow-x-auto border border-card-border">
                      <code>{JSON.stringify(jsonData, null, 2)}</code>
                    </pre>
                  )}
                </div>
              )}
              
              <div className="mt-8 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> These resources have relations. For example: posts have many comments.
                </p>
              </div>
            </Card>
          </div>
          
          {/* Advertisement banners */}
          <div className="flex flex-col min-h-full">
            {/* Top advertisement banner */}
            <div className="bg-muted/30 rounded-lg text-center border border-card-border mx-auto" style={{width: '300px', height: '250px'}}>
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground text-sm">Advertisement 300x250</p>
              </div>
            </div>
            
            {/* Spacer to push second banner to middle of remaining space */}
            <div className="flex-1"></div>
            
            {/* Bottom advertisement banner - positioned in middle of lower half */}
            <div className="bg-muted/30 rounded-lg text-center border border-card-border mx-auto" style={{width: '300px', height: '250px'}}>
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground text-sm">Advertisement 300x250</p>
              </div>
            </div>
            
            {/* Spacer to center the banner in the lower half */}
            <div className="flex-1"></div>
          </div>
        </div>
      </div>
    </section>
  );
}