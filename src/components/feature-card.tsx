
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="bg-secondary/30 border-0 shadow-none">
      <CardContent className="p-6 flex items-start gap-4">
        <div className="p-3 rounded-full bg-primary/20 text-primary">
          {icon}
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
