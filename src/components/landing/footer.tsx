import { Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-primary" />
          <span className="font-semibold">Passlock</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Passlock. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
