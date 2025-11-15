import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ">
      <div className="flex h-14 items-center justify-between px-6">
        <a href="/" className="flex items-center space-x-2">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline">ZenithGuard</span>
        </a>
        <div className="flex items-center space-x-2">
          <Button>Get ZenithGuard</Button>
        </div>
      </div>
    </header>
  );
}
