import Image from 'next/image';
import { personalInfo } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile-picture');

  return (
    <section id="hero" className="w-full pt-12">
      <div className="flex flex-col-reverse items-center gap-8 md:flex-row md:gap-12">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            {personalInfo.name}
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            {personalInfo.title}
          </p>
          <p className="max-w-xl mx-auto md:mx-0">
            {personalInfo.summary}
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start items-center gap-4 pt-4">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <a href={`mailto:${personalInfo.contact.email}`} className="text-sm hover:underline">{personalInfo.contact.email}</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span className="text-sm">{personalInfo.contact.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm">{personalInfo.contact.address}</span>
            </div>
          </div>
        </div>
        <div className="relative">
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={personalInfo.name}
              width={200}
              height={200}
              className="rounded-full object-cover border-4 border-primary/50 shadow-lg"
              data-ai-hint={profileImage.imageHint}
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
