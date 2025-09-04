import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="container grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
          Secure Your Digital Life with <span className="text-primary">Passlock</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-lg">
          The last password manager you'll ever need. Effortlessly secure,
          incredibly simple to use. Get peace of mind with state-of-the-art
          encryption.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="text-lg px-8 py-6">Get Started Free</Button>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6">Learn More</Button>
        </div>
      </div>
      <div className="flex justify-center lg:justify-end">
        <Image
          src="https://placehold.co/600x400.png"
          alt="Password security illustration"
          width={600}
          height={400}
          className="rounded-lg shadow-2xl shadow-primary/20 transition-transform duration-300 hover:scale-105"
          data-ai-hint="cyber security"
          priority
        />
      </div>
    </section>
  );
}
