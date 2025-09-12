import apiIllustration from "@assets/generated_images/API_connectivity_illustration_32308646.png";

export default function HeroSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="w-10.5/12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-8 leading-tight" data-testid="text-hero-title">
              Your Free Dummy
              <br />REST API for
              <br />Testing
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-hero-subtitle">
              Fast, reliable and developer-friendly fake API — a modern alternative to existing free API providers
            </p>
          </div>
          
          <div className="flex justify-center lg:justify-end" data-testid="img-api-illustration">
            <div className="bg-card rounded-lg p-8 border border-card-border max-w-md w-full">
              <img 
                src={apiIllustration} 
                alt="API connectivity illustration showing connected devices and data flow"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
        
        <div className="mt-20">
          <div className="bg-muted/30 rounded-lg p-8 text-center">
            <p className="text-muted-foreground">Advertisement Space</p>
          </div>
        </div>
      </div>
    </section>
  );
}