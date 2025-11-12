import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Satellite } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-all" data-testid="link-home">
              <Satellite className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">SARVAI</span>
            </a>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link href="/#about">
              <a className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-about">
                About
              </a>
            </Link>
            <Link href="/#features">
              <a className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-features">
                Features
              </a>
            </Link>
            <Link href="/#impact">
              <a className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-impact">
                Impact
              </a>
            </Link>
            <Link href="/dashboard">
              <a className="text-sm font-medium hover:text-primary transition-colors" data-testid="link-dashboard">
                Dashboard
              </a>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="default" size="default" data-testid="button-get-started">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
