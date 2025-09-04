import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="Passlock home">
          <Lock className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Passlock</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button>Sign Up Now</Button>
        </nav>
      </div>
    </header>
  );
}
