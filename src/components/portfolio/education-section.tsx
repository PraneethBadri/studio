import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { education } from "@/lib/data";
import { GraduationCap } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="w-full">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter font-headline sm:text-4xl">Education</h2>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <Card key={index} className="transition-all hover:shadow-md">
            <CardHeader className="grid grid-cols-[auto_1fr_auto] items-start gap-4">
              <div className="rounded-full bg-primary/10 p-2">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-1">
                <CardTitle>{edu.degree}</CardTitle>
                <CardDescription>{edu.institution}</CardDescription>
              </div>
              <p className="text-right text-sm text-muted-foreground">{edu.years}</p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{edu.details}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
