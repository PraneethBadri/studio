import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/lib/data";
import { Code, Users } from "lucide-react";

export function SkillsSection() {
  return (
    <section id="skills" className="w-full">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter font-headline sm:text-4xl">Skills</h2>
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-6 w-6 text-primary" />
              Technical Skills
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {skills.technical.map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-sm">{skill}</Badge>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              Soft Skills
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {skills.soft.map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-sm">{skill}</Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
