import { Header } from '@/components/portfolio/header';
import { HeroSection } from '@/components/portfolio/hero-section';
import { EducationSection } from '@/components/portfolio/education-section';
import { SkillsSection } from '@/components/portfolio/skills-section';
import { ExperienceSection } from '@/components/portfolio/experience-section';
import { AchievementsSection } from '@/components/portfolio/achievements-section';
import { CertificationsSection } from '@/components/portfolio/certifications-section';
import { personalInfo, skills, workExperience } from '@/lib/data';

export default function Home() {
  const allSkills = [...skills.technical, ...skills.soft].join(', ');
  const experienceSummary = workExperience.map(exp => `${exp.role} at ${exp.company}: ${exp.description}`).join('\n\n');

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header 
        initialSummary={personalInfo.summary}
        initialSkills={allSkills}
        experienceSummary={experienceSummary}
      />
      <main className="container mx-auto max-w-5xl px-4 py-8 md:py-16">
        <div className="space-y-16 md:space-y-24">
          <HeroSection />
          <EducationSection />
          <SkillsSection />
          <ExperienceSection />
          <AchievementsSection />
          <CertificationsSection />
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
