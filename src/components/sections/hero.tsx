import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/50" />
      <div className="relative container mx-auto px-4 py-24 sm:py-32 md:py-48 text-center">
        <div className="flex justify-center mb-4">
          <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-foreground/80 ring-1 ring-primary/20 hover:ring-primary/30">
            Uncompromising Privacy. Unparalleled Performance.
          </div>
        </div>
        <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Your Personal Digital Sanctuary
        </h1>
        <p className="mt-6 text-lg max-w-3xl mx-auto leading-8 text-foreground/70">
          Experience the internet on your own terms. ZenithGuard provides
          exclusive, high-performance VPN servers for those who refuse to
          compromise on security, speed, and privacy.
        </p>
        <div className="mt-10 flex items-center flex-col sm:flex-row justify-center gap-x-6">
          <Button size="lg" className="my-2">
            Secure Your Connection
            <ArrowRight className="ml-2" />
          </Button>
          <Button size="lg" variant="outline">
            Explore Features
          </Button>
        </div>
      </div>
    </section>
  );
}
