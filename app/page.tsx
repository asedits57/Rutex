import { BookingPanel } from "@/components/booking-panel";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">R</span>
            </div>
            <span className="text-xl font-bold text-foreground">Rutex</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Ride
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Drive
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Business
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
              Log in
            </button>
            <button className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Sign up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8 md:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left - Content */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Your Ride,{" "}
              <span className="text-primary">Your Way</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
              From affordable bikes to luxury sedans, get where you need to go with just a few taps. 
              Fast, reliable, and always at your fingertips.
            </p>
            
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">10M+</p>
                <p className="text-sm text-muted-foreground">Happy riders</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground">Active drivers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">100+</p>
                <p className="text-sm text-muted-foreground">Cities</p>
              </div>
            </div>
          </div>

          {/* Right - Booking Panel */}
          <div className="lg:pl-8">
            <BookingPanel />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-border bg-secondary/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground text-center mb-10">
            Why Choose Rutex?
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl">
                ⚡
              </div>
              <h3 className="font-semibold text-foreground mb-2">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">
                Get matched with nearby drivers in seconds. No more waiting.
              </p>
            </div>
            <div className="rounded-xl bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl">
                💰
              </div>
              <h3 className="font-semibold text-foreground mb-2">Fair Pricing</h3>
              <p className="text-sm text-muted-foreground">
                Transparent fares with no hidden charges. Pay what you see.
              </p>
            </div>
            <div className="rounded-xl bg-card p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-luxury/20 text-2xl">
                👑
              </div>
              <h3 className="font-semibold text-foreground mb-2">Luxury Options</h3>
              <p className="text-sm text-muted-foreground">
                Premium vehicles for those special occasions and VIP travel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Rutex. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
