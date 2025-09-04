import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Passlock has been a game-changer for my online security. I feel so much safer knowing my passwords are secure and I can access them from anywhere. Truly a must-have app!",
    name: "Jane Doe",
    title: "Lead Designer",
    avatar: "https://placehold.co/40x40.png",
    avatarHint: "portrait woman",
  },
  {
    quote: "I've tried a dozen password managers, and Passlock is by far the most intuitive. The user interface is clean, fast, and the autofill just works. Highly recommended.",
    name: "John Smith",
    title: "Software Engineer",
    avatar: "https://placehold.co/40x40.png",
    avatarHint: "portrait man",
  },
  {
    quote: "The security features are top-notch. I love the peace of mind that comes with knowing my digital life is protected by military-grade encryption. The team behind it is also fantastic.",
    name: "Sarah Lee",
    title: "Cybersecurity Analyst",
    avatar: "https://placehold.co/40x40.png",
    avatarHint: "portrait woman",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Loved by Users Worldwide</h2>
          <p className="text-lg text-muted-foreground mt-4">
            Don't just take our word for it. Here's what our users have to say about their experience with Passlock.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col justify-between transition-colors hover:border-primary/50">
              <CardHeader className="p-6">
                 <Quote className="w-8 h-8 text-primary mb-4" />
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <blockquote className="text-lg italic">"{testimonial.quote}"</blockquote>
              </CardContent>
              <div className="flex items-center gap-4 p-6 pt-0 mt-auto">
                <Avatar>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.avatarHint} />
                  <AvatarFallback>{testimonial.name.slice(0,2)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
