import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface RouteInfo {
  method: string;
  path: string;
  description: string;
  color: string;
}

const routes: RouteInfo[] = [
  { method: "GET", path: "/posts", description: "Fetch all posts", color: "bg-green-600" },
  { method: "GET", path: "/posts/1", description: "Fetch specific post", color: "bg-green-600" },
  { method: "GET", path: "/posts/1/comments", description: "Fetch post comments", color: "bg-green-600" },
  { method: "GET", path: "/comments?postId=1", description: "Filter comments by post", color: "bg-green-600" },
  { method: "POST", path: "/posts", description: "Create new post", color: "bg-blue-600" },
  { method: "PUT", path: "/posts/1", description: "Update entire post", color: "bg-orange-600" },
  { method: "PATCH", path: "/posts/1", description: "Partial post update", color: "bg-purple-600" },
  { method: "DELETE", path: "/posts/1", description: "Delete post", color: "bg-red-600" }
];

export default function RoutesSection() {
  return (
    <section className="py-16">
      <div className="w-10.5/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-routes-title">
            Routes
          </h2>
          <p className="text-muted-foreground" data-testid="text-routes-description">
            All HTTP methods are supported. You can use http or https for your request
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Available Endpoints</h3>
              <div className="space-y-3">
                {routes.map((route, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-4 p-3 rounded hover-elevate" 
                    data-testid={`row-route-${route.method.toLowerCase()}-${index}`}
                  >
                    <Badge className={`${route.color} text-white min-w-16 justify-center`}>
                      {route.method}
                    </Badge>
                    <code className="font-mono text-sm text-foreground flex-shrink-0">
                      {route.path}
                    </code>
                    <span className="text-muted-foreground text-sm">
                      {route.description}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Note:</strong> See guide for usage examples
                </p>
                <Button variant="outline" data-testid="button-view-guide">
                  View Usage Guide
                </Button>
              </div>
            </Card>
          </div>
          
          <div>
            <Card className="p-6 bg-muted/50">
              <div className="text-center text-muted-foreground">
                Advertisement Space
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}