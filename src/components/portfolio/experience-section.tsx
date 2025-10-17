import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { workExperience } from "@/lib/data";
import { Briefcase } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full">
      <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter font-headline sm:text-4xl">Experience</h2>
      <div className="relative pl-6 before:absolute before:inset-y-0 before:w-0.5 before:bg-border before:left-0">
        {workExperience.map((exp, index) => (
          <div key={index} className="relative mb-8 pl-8">
            <div className="absolute -left-1.5 top-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-card">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
            </div>
             <Card className="transition-all hover:shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{exp.role}</CardTitle>
                        <CardDescription>{exp.company}</CardDescription>
                    </div>
                    <p className="text-sm text-muted-foreground whitespace-nowrap">{exp.years}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{exp.description}</p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
