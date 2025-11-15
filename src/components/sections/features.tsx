import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Zap, Shield, Globe, Cpu, Gauge, Server } from "lucide-react";

const features = [
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Elite Performance",
    description:
      "Experience unparalleled speed with servers optimized for high-bandwidth tasks like 4K streaming and gaming.",
  },
  {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: "Fortress-Grade Security",
    description:
      "Your data is protected by military-grade AES-256 encryption, ensuring your online activities remain confidential.",
  },
  {
    icon: <Globe className="h-8 w-8 text-primary" />,
    title: "Exclusive Global Network",
    description:
      "Access a curated list of private servers in key locations worldwide, providing you with a stable and secure connection.",
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: "Dedicated Resources",
    description:
      "Unlike shared VPNs, your server's resources are yours alone, guaranteeing consistent performance and reliability.",
  },
  {
    icon: <Gauge className="h-8 w-8 text-primary" />,
    title: "Real-Time Monitoring",
    description:
      "Stay in control with a live dashboard monitoring your bandwidth usage, connection speed, and server health.",
  },
  {
    icon: <Server className="h-8 w-8 text-primary" />,
    title: "Personalized Optimization",
    description:
      "Leverage our AI-powered tool to receive custom recommendations for maximizing your VPN speed based on your needs.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-12 md:py-24">
      <div className="container mx-auto px-4 relative">
        <div className="absolute top-0 -left-16 hidden lg:block">
          <div
            style={{ writingMode: "vertical-rl" }}
            className="transform rotate-360 text-7xl font-headline font-bold text-foreground/5 uppercase tracking-widest whitespace-nowrap"
          >
            BEST OF THE BEST
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-base font-semibold leading-7 text-accent">
            Absolute Control
          </h2>
          <p className="mt-2 text-4xl font-bold font-headline tracking-tight text-foreground sm:text-5xl">
            A Class Above the Rest
          </p>
          <p className="mt-6 text-lg leading-8 text-foreground/70">
            ZenithGuard VPN isn't just a service; it's a statement. We provide a
            suite of powerful features designed for the discerning user who
            demands performance and privacy without compromise.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:bg-card transition-all duration-300 transform hover:-translate-y-1 shadow-sm hover:shadow-primary/10"
            >
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
                <CardDescription className="pt-2">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
