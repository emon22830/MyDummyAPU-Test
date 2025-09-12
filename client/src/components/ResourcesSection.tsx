import { Card } from "@/components/ui/card";
import { Users, FileText, MessageCircle, CheckSquare } from "lucide-react";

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
        
        <div className="mb-12">
          <h3 className="text-xl font-normal font-sans text-foreground mb-6 text-center">
            Resources
          </h3>
          <p className="text-muted-foreground text-center mb-8">
            MyDummyAPI comes with a set of 4 common resources:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource) => {
              const IconComponent = resource.icon;
              return (
                <Card key={resource.path} className="p-8 text-center hover-elevate" data-testid={`card-resource-${resource.path.slice(1)}`}>
                  <div className="mb-6">
                    <IconComponent className={`h-12 w-12 mx-auto ${resource.color}`} />
                  </div>
                  <h4 className="font-mono text-xl font-normal text-foreground mb-3">
                    {resource.path}
                  </h4>
                  <p className="text-sm font-semibold text-primary mb-3">
                    {resource.count}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {resource.description}
                  </p>
                </Card>
              );
            })}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              <strong>Note:</strong> These resources have relations. For example: posts have many comments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}