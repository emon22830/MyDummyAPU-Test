import apiIllustration from "@assets/generated_images/API_connectivity_illustration_32308646.png";

export default function HeroSection() {
  return (
    <section className="py-16">
      <div className="w-10.5/12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-hero-title">
              Your Free Dummy REST API for Testing
            </h1>
            <p className="text-lg text-muted-foreground mb-8" data-testid="text-hero-subtitle">
              Fast, reliable and developer-friendly fake API — a modern alternative to existing free API providers
            </p>
          </div>
          
          <div className="flex justify-center" data-testid="img-api-illustration">
            <div className="bg-card rounded-lg p-8 border border-card-border">
              <img 
                src={apiIllustration} 
                alt="API connectivity illustration showing connected devices and data flow"
                className="w-full h-auto max-w-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}