import { Button } from "@/components/ui/button";

export default function CtaSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Take Control of Your Passwords?
          </h2>
          <p className="text-lg text-muted-foreground mt-4 mb-8">
            Join thousands of satisfied users and experience the future of password management. Get started for free today. No credit card required.
          </p>
          <Button size="lg" className="text-lg px-8 py-6">Sign Up Now</Button>
        </div>
      </div>
    </section>
  );
}
