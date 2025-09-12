export default function Footer() {
  return (
    <footer className="bg-background py-3 border-t border-border mt-12">
      <div className="w-10.5/12 mx-auto text-center">
        <h3 className="text-2xl font-bold text-primary mb-2 tracking-tight" data-testid="text-footer-brand">
          MyDummyAPI
        </h3>
        <p className="text-muted-foreground mb-4 tracking-tight" data-testid="text-footer-tagline">
          Your reliable partner for API testing and development
        </p>
        
        <hr className="border-border mb-4" />
        
        <div className="text-sm text-muted-foreground tracking-tight" data-testid="text-footer-copyright">
          Copyright © 2025 DummyAPI
        </div>
      </div>
    </footer>
  );
}