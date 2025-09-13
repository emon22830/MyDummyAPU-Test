import { Card } from "@/components/Base";
import { Users, FileText, MessageCircle, CheckSquare } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { type ResourceMeta } from "@shared/schema";

// Map icon names to React components
const iconMap = {
  Users,
  FileText,
  MessageCircle,
  CheckSquare,
} as const;

type IconName = keyof typeof iconMap;

export default function ResourcesSection() {
  const { data: resources, isLoading, error } = useQuery<ResourceMeta[]>({
    queryKey: ['/api/meta/resources'],
  });

  const handleCardClick = (resource: ResourceMeta) => {
    // Open API endpoint in new tab like JSONPlaceholder
    window.open(`/api${resource.path}`, '_blank');
  };

  if (isLoading) {
    return (
      <section className="py-20 border-t border-border">
        <div className="w-10.5/12 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-normal font-sans text-foreground mb-4" data-testid="text-resources-title">
              When to use resources
            </h2>
            <p className="text-muted-foreground max-w-4xl mx-auto" data-testid="text-resources-description">
              Loading resources...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (error || !resources) {
    return (
      <section className="py-20 border-t border-border">
        <div className="w-10.5/12 mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-normal font-sans text-foreground mb-4" data-testid="text-resources-title">
              When to use resources
            </h2>
            <p className="text-muted-foreground max-w-4xl mx-auto" data-testid="text-resources-description">
              Failed to load resources. Please try again later.
            </p>
          </div>
        </div>
      </section>
    );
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
                  const IconComponent = iconMap[resource.icon as IconName];
                  return (
                    <div 
                      key={resource.path} 
                      className="flex items-center gap-6 p-6 border border-card-border rounded-lg hover-elevate cursor-pointer transition-colors" 
                      data-testid={`card-resource-${resource.path.slice(1)}`}
                      onClick={() => handleCardClick(resource)}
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
              
              
              <div className="mt-8 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> These resources have relations. For example: posts have many comments.
                </p>
              </div>
            </Card>
          </div>
          
          {/* Advertisement banners */}
          <div className="flex flex-col md:flex-row lg:flex-col md:gap-4 lg:gap-0 min-h-full">
            {/* First advertisement banner */}
            <div className="bg-muted/30 rounded-lg text-center border border-card-border mx-auto" style={{width: '300px', height: '250px'}}>
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground text-sm">Advertisement 300x250</p>
              </div>
            </div>
            
            {/* Spacer for large screens - hidden on mobile and medium, visible on large+ */}
            <div className="hidden lg:block flex-1"></div>
            
            {/* Second advertisement banner - hidden on mobile, visible on medium+ */}
            <div className="hidden md:block bg-muted/30 rounded-lg text-center border border-card-border mx-auto" style={{width: '300px', height: '250px'}}>
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground text-sm">Advertisement 300x250</p>
              </div>
            </div>
            
            {/* Spacer to position banner above end point for large screens - hidden on mobile and medium, visible on large+ */}
            <div className="hidden lg:block flex-1"></div>
          </div>
        </div>
      </div>
    </section>
  );
}