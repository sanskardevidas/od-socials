import { Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20">
      <div className="container max-w-6xl text-center text-[var(--navy)]/70 text-sm py-10 space-y-4">
        <div className="flex justify-center gap-6">
          <a
            href="https://www.instagram.com/od.socials?igsh=MXJiaXp1cjFnbDhoNA=="
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--indigo)] transition"
          >
            <Instagram className="inline-block w-5 h-5 mr-1" /> Instagram
          </a>
          <a
            href="https://www.linkedin.com/company/od-socials/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--indigo)] transition"
          >
            <Linkedin className="inline-block w-5 h-5 mr-1" /> LinkedIn
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} OD Socials LTD — Content that works. Social
          media that sells.
        </p>
      </div>
    </footer>
  );
}
