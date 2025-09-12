import { Card } from "@/components/ui/card";

const supportTypes = [
  {
    title: "Financial Support",
    description: "Help cover our server costs and development time. Even small contributions make a big difference.",
    methods: [
      "One-time donations",
      "Monthly sponsorships",
      "Corporate partnerships"
    ]
  },
  {
    title: "Community Support",
    description: "Share MyDummyAPI with other developers and help grow our community.",
    methods: [
      "Star us on GitHub",
      "Share on social media",
      "Write blog posts or tutorials"
    ]
  }
];

export default function SupportMethods() {
  return (
    <section>
      <div className="w-10.5/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-normal font-sans text-foreground mb-4" data-testid="text-support-methods-title">
            Ways to Support Us
          </h2>
          <p className="text-muted-foreground" data-testid="text-support-methods-description">
            Every contribution helps us keep MyDummyAPI free and accessible to all developers
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {supportTypes.map((support, index) => (
            <Card key={index} className="p-8" data-testid={`card-support-${support.title.toLowerCase().replace(' ', '-')}`}>
              <h3 className="text-xl font-normal font-sans text-foreground mb-4">
                {support.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {support.description}
              </p>
              <ul className="space-y-3">
                {support.methods.map((method, methodIndex) => (
                  <li key={methodIndex} className="flex items-center text-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                    {method}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}