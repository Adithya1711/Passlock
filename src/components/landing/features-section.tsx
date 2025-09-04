import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, KeyRound, Laptop } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "Unbreakable Encryption",
    description: "State-of-the-art, end-to-end encryption keeps your data impenetrable from unauthorized access.",
  },
  {
    icon: <KeyRound className="w-10 h-10 text-primary" />,
    title: "Seamless Autofill",
    description: "Log in to your accounts with a single click or tap. No more typing passwords, just pure convenience.",
  },
  {
    icon: <Laptop className="w-10 h-10 text-primary" />,
    title: "Cross-Device Sync",
    description: "Access your passwords and secure notes anywhere, with seamless, real-time syncing across all your devices.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Why Passlock is Different</h2>
          <p className="text-lg text-muted-foreground mt-4">
            We've built Passlock from the ground up to be both the most secure and the most user-friendly password manager on the market.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 border-transparent hover:border-primary/30">
              <CardHeader className="p-0">
                {feature.icon}
                <CardTitle className="mt-6 text-2xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-4 text-base">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
