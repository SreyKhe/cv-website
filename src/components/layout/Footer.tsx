import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="print:hidden border-t border-ink-100 py-8">
      <div className="container flex flex-col items-center justify-between gap-2 text-xs text-ink-400 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p>Built with Next.js &amp; Tailwind CSS.</p>
      </div>
    </footer>
  );
}
