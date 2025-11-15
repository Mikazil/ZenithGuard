import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import MarqueeBanner from "@/components/sections/marquee-banner";
import Features from "@/components/sections/features";
import Subscription from "@/components/sections/subscription";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-1">
        <Hero />
        <MarqueeBanner />
        <Features />
        <Subscription />
      </main>
      <Footer />
    </div>
  );
}
