import { ShieldCheck, Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <a href="/" className="flex items-center space-x-2">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">
                ZenithGuard VPN
              </span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Your personal fortress in the digital world.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-semibold font-headline">Product</p>
            <nav className="mt-4 flex flex-col space-y-2 text-sm">
              <a
                href="#features"
                className="text-muted-foreground hover:text-primary"
              >
                Features
              </a>
              <a
                href="#servers"
                className="text-muted-foreground hover:text-primary"
              >
                Servers
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                Pricing
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                Download
              </a>
            </nav>
          </div>

          <div>
            <p className="font-semibold font-headline">Company</p>
            <nav className="mt-4 flex flex-col space-y-2 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary">
                About Us
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                Blog
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                Careers
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                Contact
              </a>
            </nav>
          </div>

          <div>
            <p className="font-semibold font-headline">Legal</p>
            <nav className="mt-4 flex flex-col space-y-2 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                Terms of Service
              </a>
            </nav>
          </div>
        </div>

        <hr className="my-6 border-border" />

        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ZenithGuard VPN. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
