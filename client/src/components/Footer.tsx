export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="w-10.5/12 mx-auto text-center">
        <div className="mb-8">
          <h3 className="text-xl font-bold text-primary mb-2" data-testid="text-footer-brand">
            MyDummyAPI
          </h3>
          <p className="text-muted-foreground" data-testid="text-footer-tagline">
            Your reliable partner for API testing and development
          </p>
        </div>
        
        <div className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
          Copyright © 2025 DummyAPI
        </div>
      </div>
    </footer>
  );
}