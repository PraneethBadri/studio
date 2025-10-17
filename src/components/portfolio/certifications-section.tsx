import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { certifications } from "@/lib/data";
import { Award, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function CertificationsSection() {
  return (
    <section id="certifications" className="w-full">
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tighter font-headline sm:text-4xl">Certifications</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <Card key={index} className="flex flex-col transition-all hover:shadow-md">
            <CardHeader>
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="rounded-full bg-primary/10 p-2">
                            <Award className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <CardTitle>{cert.name}</CardTitle>
                            <CardDescription>{cert.issuer} - {cert.year}</CardDescription>
                        </div>
                    </div>
                    <Button asChild variant="ghost" size="icon">
                      <Link href={cert.verifyUrl} target="_blank" aria-label={`Verify ${cert.name}`}>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
