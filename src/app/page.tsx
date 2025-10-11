import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Repeat, ShoppingCart, Share2 } from 'lucide-react';
import { Logo } from '@/components/logo';
import placeholderImages from '@/lib/placeholder-images.json';

export default function LandingPage() {
  const heroImage = placeholderImages.placeholderImages.find(p => p.id === "hero-image-1");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-foreground">BookBridge</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/browse">Explore Books</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-secondary/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
              Share the Magic of Reading
            </h2>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              BookBridge is a community for book lovers to lend, borrow, and sell books, making reading more accessible and sustainable for everyone.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/browse">Start Exploring</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/signup">Join the Community</Link>
              </Button>
            </div>
          </div>
          {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="absolute inset-0 w-full h-full object-cover -z-10 opacity-10"
                data-ai-hint={heroImage.imageHint}
             />
          )}
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-foreground font-headline">How It Works</h3>
              <p className="mt-4 text-lg text-muted-foreground">
                A simple, secure, and smart way to share your library.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <FeatureCard
                icon={<Repeat className="h-8 w-8" />}
                title="Borrow & Lend"
                description="Easily lend your books to others or borrow from a vast community library. Our system tracks everything for you."
              />
              <FeatureCard
                icon={<ShoppingCart className="h-8 w-8" />}
                title="Buy & Sell"
                description="Find great deals on pre-loved books or sell your own to give them a new life. It's a marketplace for bookworms."
              />
              <FeatureCard
                icon={<BookOpen className="h-8 w-8" />}
                title="Share eBooks"
                description="Securely share and borrow digital editions. Our platform protects authors and lenders with DRM."
              />
              <FeatureCard
                icon={<Share2 className="h-8 w-8" />}
                title="AI-Powered Deposits"
                description="Our smart system calculates a fair security deposit for borrowed books, ensuring peace of mind for everyone."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BookBridge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="text-center bg-card hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          {icon}
        </div>
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
