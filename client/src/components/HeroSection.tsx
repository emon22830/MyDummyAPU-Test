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
            <div className="bg-black rounded-2xl border-4 border-gray-800 shadow-2xl max-w-md w-full relative">
              {/* iPad-style frame */}
              <div className="bg-black rounded-2xl p-4">
                <div className="bg-white rounded-xl overflow-hidden">
                  <img 
                    src={apiIllustration} 
                    alt="API connectivity illustration showing connected devices and data flow"
                    className="w-full h-auto"
                  />
                </div>
              </div>
              {/* Home button */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-700 rounded-full"></div>
            </div>
          </div>
        </div>
        
        {/* Standard Leaderboard Banner 728x90 */}
        <div className="mt-20">
          <div className="bg-muted/30 rounded-lg mx-auto text-center" style={{width: '728px', height: '90px', maxWidth: '100%'}}>
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground text-sm">Advertisement 728x90</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}