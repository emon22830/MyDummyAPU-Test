import { Card, Badge, Button } from "@/components/Base";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { type RouteMeta } from "@shared/schema";


export default function RoutesSection() {
  const { toast } = useToast();
  const { data: routes, isLoading, error } = useQuery<RouteMeta[]>({
    queryKey: ['/api/meta/routes'],
  });

  const handleCardClick = (route: RouteMeta) => {
    if (route.method === 'GET') {
      // For GET requests, open the actual API endpoint in new tab
      let apiPath = route.path;
      if (apiPath.includes('?')) {
        apiPath = apiPath.split('?')[0] + '?' + apiPath.split('?')[1];
      }
      window.open(`/api${apiPath}`, '_blank');
    } else {
      // For non-GET methods, show a toast message with documentation guidance
      toast({
        title: `${route.method} ${route.path}`,
        description: "This endpoint requires a request body. Check the API documentation for usage examples.",
      });
    }
  };

  if (isLoading) {
    return (
      <section className="py-20 border-t border-border">
        <div className="w-10.5/12 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-normal font-sans text-foreground mb-4" data-testid="text-routes-title">
              Routes
            </h2>
            <p className="text-muted-foreground" data-testid="text-routes-description">
              Loading routes...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (error || !routes) {
    return (
      <section className="py-20 border-t border-border">
        <div className="w-10.5/12 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-normal font-sans text-foreground mb-4" data-testid="text-routes-title">
              Routes
            </h2>
            <p className="text-muted-foreground" data-testid="text-routes-description">
              Failed to load routes. Please try again later.
            </p>
          </div>
        </div>
      </section>
    );
  }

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
                    onClick={() => handleCardClick(route)}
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
              
              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  <strong>Note:</strong> Click any GET endpoint above to see live JSON data in a new tab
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