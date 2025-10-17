import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { achievements } from "@/lib/data";
import { Trophy } from "lucide-react";

export function AchievementsSection() {
  return (
    <section id="achievements" className="w-full">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter font-headline sm:text-4xl">Achievements</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((ach, index) => (
          <Card key={index} className="flex flex-col transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="rounded-full bg-primary/10 p-2">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <CardTitle>{ach.title}</CardTitle>
                <CardDescription>{ach.year}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{ach.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
