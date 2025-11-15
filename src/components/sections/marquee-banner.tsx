import { Lock, Zap, Globe, Shield } from "lucide-react";

const MarqueeItem = ({
  text,
  icon: Icon,
}: {
  text: string;
  icon: React.ElementType;
}) => (
  <div className="flex items-center space-x-4 mx-8 text-2xl font-headline font-semibold text-primary-foreground">
    <Icon className="w-7 h-7" />
    <span>{text}</span>
  </div>
);

export default function MarqueeBanner() {
  const items = [
    { text: "Unbreakable Encryption", icon: Lock },
    { text: "Blazing-Fast Speeds", icon: Zap },
    { text: "Global Server Network", icon: Globe },
    { text: "Dedicated IP Addresses", icon: Shield },
    { text: "Zero-Log Policy", icon: Lock },
    { text: "4K Streaming Ready", icon: Zap },
    { text: "Worldwide Access", icon: Globe },
    { text: "Ultimate Anonymity", icon: Shield },
  ];

  const duplicatedItems = [...items, ...items];

  return (
    <div className="w-full overflow-hidden">
      <section className="py-12 md:py-20 -rotate-2 bg-primary my-16 group/marquee">
        <div className="relative flex">
          <div className="flex whitespace-nowrap marquee group-hover/marquee:pause">
            {duplicatedItems.map((item, index) => (
              <MarqueeItem key={index} text={item.text} icon={item.icon} />
            ))}
          </div>
          <div className="absolute top-0 flex whitespace-nowrap marquee group-hover/marquee:pause">
            {duplicatedItems.map((item, index) => (
              <MarqueeItem key={index} text={item.text} icon={item.icon} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
