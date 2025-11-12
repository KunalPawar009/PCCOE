import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span>© 2025 SARVAI</span>
          <span className="hidden sm:inline">|</span>
          <Link href="/#about">
            <a className="hover:text-primary transition-colors" data-testid="link-footer-about">
              About
            </a>
          </Link>
          <span>|</span>
          <a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-contact">
            Contact
          </a>
          <span>|</span>
          <a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-privacy">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
