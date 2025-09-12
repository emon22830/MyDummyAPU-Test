import { Card } from "@/components/ui/card";

export default function ContactSection() {
  return (
    <section className="py-16">
      <div className="w-10.5/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-contact-title">
            Get in Touch
          </h2>
          <p className="text-muted-foreground" data-testid="text-contact-description">
            Have questions or want to discuss partnerships? We'd love to hear from you.
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <p className="text-foreground">
              Contact us at{" "}
              <a 
                href="mailto:support@mydummyapi.com" 
                className="text-primary hover:underline"
                data-testid="link-contact-email"
              >
                support@mydummyapi.com
              </a>
              {" "}for support or partnerships.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}