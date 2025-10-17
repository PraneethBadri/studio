'use client'
import { AITailorDialog } from './ai-tailor-dialog';
import { Code2 } from 'lucide-react';
import Link from 'next/link';

interface HeaderProps {
  initialSummary: string;
  initialSkills: string;
  experienceSummary: string;
}

export function Header({ initialSummary, initialSkills, experienceSummary }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-5xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Code2 className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">Fresher Folio</span>
        </Link>
        <nav className="flex items-center gap-4">
          <AITailorDialog initialSummary={initialSummary} initialSkills={initialSkills} experienceSummary={experienceSummary} />
        </nav>
      </div>
    </header>
  );
}
