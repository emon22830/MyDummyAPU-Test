import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useState } from "react";

interface RouteInfo {
  method: string;
  path: string;
  description: string;
  color: string;
}

const routes: RouteInfo[] = [
  { method: "GET", path: "/posts", description: "Fetch all posts", color: "bg-green-500" },
  { method: "GET", path: "/posts/1", description: "Fetch specific post", color: "bg-green-500" },
  { method: "GET", path: "/posts/1/comments", description: "Fetch post comments", color: "bg-green-500" },
  { method: "GET", path: "/comments?postId=1", description: "Filter comments by post", color: "bg-green-500" },
  { method: "POST", path: "/posts", description: "Create new post", color: "bg-blue-500" },
  { method: "PUT", path: "/posts/1", description: "Update entire post", color: "bg-orange-500" },
  { method: "PATCH", path: "/posts/1", description: "Partial post update", color: "bg-purple-500" },
  { method: "DELETE", path: "/posts/1", description: "Delete post", color: "bg-red-500" }
];

export default function RoutesSection() {
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [jsonData, setJsonData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const getExampleData = (method: string, path: string) => {
    const examples: Record<string, any> = {
      'POST /posts': {
        request: {
          title: "New Blog Post",
          body: "This is the content of my new blog post",
          userId: 1
        },
        response: {
          id: 101,
          title: "New Blog Post",
          body: "This is the content of my new blog post",
          userId: 1
        }
      },
      'PUT /posts/1': {
        request: {
          id: 1,
          title: "Updated Post Title",
          body: "Updated post content",
          userId: 1
        },
        response: {
          id: 1,
          title: "Updated Post Title",
          body: "Updated post content",
          userId: 1
        }
      },
      'PATCH /posts/1': {
        request: {
          title: "Partially Updated Title"
        },
        response: {
          id: 1,
          title: "Partially Updated Title",
          body: "Original body content",
          userId: 1
        }
      },
      'DELETE /posts/1': {
        response: "Resource deleted successfully",
        status: 204
      }
    };
    
    return examples[`${method} ${path}`] || null;
  };

  const handleCardClick = async (e: React.MouseEvent, route: RouteInfo, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    const routeKey = `${route.method} ${route.path}`;
    
    if (selectedRoute === routeKey) {
      setSelectedRoute(null);
      setJsonData(null);
      return;
    }

    setLoading(true);
    setSelectedRoute(routeKey);
    
    try {
      if (route.method === 'GET') {
        // For GET requests, fetch actual data
        let apiPath = route.path;
        if (apiPath.includes('?')) {
          apiPath = apiPath.split('?')[0] + '?' + apiPath.split('?')[1];
        }
        
        const response = await fetch(`/api${apiPath}`);
        const data = await response.json();
        // Show first 2 items for better display
        const displayData = Array.isArray(data) ? data.slice(0, 2) : data;
        setJsonData({ response: displayData });
      } else {
        // For other methods, show example data
        const exampleData = getExampleData(route.method, route.path);
        if (exampleData) {
          setJsonData(exampleData);
        } else {
          setJsonData({ 
            message: `Example ${route.method} request to ${route.path}`,
            note: "This would require a request body for actual implementation"
          });
        }
      }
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
          <h2 className="text-3xl font-normal font-sans text-foreground mb-4" data-testid="text-routes-title">
            Routes
          </h2>
          <p className="text-muted-foreground" data-testid="text-routes-description">
            All HTTP methods are supported. You can use http or https for your request
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h3 className="text-lg font-normal font-sans text-foreground mb-6">Available Endpoints</h3>
              <div className="space-y-3">
                {routes.map((route, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-4 p-4 border border-card-border rounded-lg hover-elevate cursor-pointer transition-colors" 
                    data-testid={`row-route-${route.method.toLowerCase()}-${index}`}
                    onClick={(e) => handleCardClick(e, route, index)}
                  >
                    <Badge className={`${route.color} text-white min-w-[4rem] justify-center font-medium`}>
                      {route.method}
                    </Badge>
                    <code className="font-mono text-sm text-foreground flex-shrink-0 font-medium">
                      {route.path}
                    </code>
                    <span className="text-muted-foreground text-sm ml-auto hidden sm:block">
                      {route.description}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* JSON Data Display */}
              {selectedRoute && (
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-normal font-sans text-foreground">
                      Example: {selectedRoute}
                    </h4>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setSelectedRoute(null);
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
              
              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Note:</strong> Click any endpoint above to see example JSON data
                </p>
                <Button variant="outline" data-testid="button-view-guide">
                  View Usage Guide
                </Button>
              </div>
            </Card>
          </div>
          
          {/* Standard Medium Rectangle 300x250 */}
          <div>
            <div className="bg-muted/30 rounded-lg text-center border border-card-border mx-auto" style={{width: '300px', height: '250px'}}>
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground text-sm">Advertisement 300x250</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}