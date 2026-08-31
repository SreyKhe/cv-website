import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { PrintButton } from "@/components/ui/PrintButton";
import { AutoPrint } from "@/components/ui/AutoPrint";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Cover Letter",
  description: `Cover letter of ${profile.name}.`,
};

export default function CoverLetterPage() {
  const { coverLetter } = profile;

  return (
    <Container className="max-w-4xl py-10 sm:py-16">
      <Suspense fallback={null}>
        <AutoPrint />
      </Suspense>

      <div className="print:hidden mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-500">
          This page is formatted for A4 printing — use the button to save it as a PDF.
        </p>
        <PrintButton label="Print / Save as PDF" />
      </div>

      <div className="a4-page font-serif leading-relaxed text-ink-800">
        <div className="mb-10 flex flex-wrap items-start justify-between gap-4 text-sm">
          <div>
            <p className="font-semibold text-ink-950">{profile.name}</p>
            <p>{profile.location}</p>
            <p>{profile.email}</p>
          </div>
          <p>{coverLetter.date}</p>
        </div>

        <div className="mb-8 text-sm">
          {coverLetter.recipientLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        <p className="mb-6">{coverLetter.salutation}</p>

        <div className="space-y-5 text-[15px]">
          {coverLetter.paragraphs.map((paragraph, i) => (
            <p key={i} className="a4-section text-justify">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-10">
          <p>{coverLetter.closing}</p>
          <p className="mt-10 font-semibold text-ink-950">{profile.name}</p>
        </div>
      </div>
    </Container>
  );
}
