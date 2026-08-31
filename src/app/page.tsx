import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <Container className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-10 py-20 text-center sm:flex-row sm:gap-16 sm:text-left">
      <div className="animate-fade-up shrink-0">
        <div className="relative h-40 w-40 overflow-hidden rounded-full border border-ink-200 shadow-sm sm:h-52 sm:w-52">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fill
            unoptimized
            priority
            className="object-cover"
          />
        </div>
      </div>

      <div className="animate-fade-up max-w-xl [animation-delay:0.1s]">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
          {profile.title}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink-950 sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-balance text-lg leading-relaxed text-ink-600">
          {profile.tagline}
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3 sm:justify-start">
          <ButtonLink href="/cv">View CV</ButtonLink>
          <ButtonLink href="/cover-letter" variant="outline">
            View Cover Letter
          </ButtonLink>
          <ButtonLink href="/cv?print=1" variant="outline">
            Download CV
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Contact Me
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
