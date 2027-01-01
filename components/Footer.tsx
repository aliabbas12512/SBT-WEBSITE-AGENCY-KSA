import { Instagram, Facebook, Linkedin, Twitter, MessageCircle, Mail, LifeBuoy } from "lucide-react";
import Container from "./ui/Container";
import { SITE, FOOTER_LINKS } from "@/lib/constants";

const SOCIALS = [
  { icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
  { icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
  { icon: Linkedin, href: SITE.social.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: SITE.social.x, label: "X" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 pb-28 pt-16 md:pb-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 font-display text-base font-bold text-white">
                S
              </span>
              <span className="font-display text-lg font-semibold text-white">
                SBT SERVICES LTD
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Build. Brand. Market. Grow. Your complete digital business
              partner — for businesses in Saudi Arabia and worldwide.
            </p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-brand-500/40 hover:text-brand-300"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.services.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Company
            </h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.company.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="https://sbt-cabins.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 transition-colors hover:text-white">
                  SBT Cabins
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Support
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <LifeBuoy className="h-3.5 w-3.5" />
                Fast Response Support
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-xs leading-relaxed text-white/45">
            SBT SERVICES LTD, registered in England and Wales, company number 17621598.
            Chief Executive Officer: Ali Abbas. Operations in the United Kingdom and
            Dammam, Eastern Province, Saudi Arabia.
          </p>
          <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-white/40">
              © 2027 SBT SERVICES LTD. All Rights Reserved.
            </p>
            <nav className="flex gap-5 text-xs text-white/50">
              <a href="/terms" className="hover:text-white">Terms of Service</a>
              <a href="/privacy" className="hover:text-white">Privacy Policy</a>
              <a href="/refund" className="hover:text-white">Refund Policy</a>
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  );
}
