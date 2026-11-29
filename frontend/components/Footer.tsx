"use client";

import { usePages } from "@/lib/usePages";
import { GithubLogo, LinkedinLogo, EnvelopeSimple, FacebookLogo } from "@phosphor-icons/react";

export function Footer() {
  const t = usePages().footer;
  return (
    <footer className="border-t border-border bg-surface py-12 md:py-16">
      <div className="container-max">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Branding */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              Adib Tajouri
            </h3>
            <p className="text-sm text-muted">
              {t.role}
            </p>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-3">
              {t.techStack}
            </h4>
            <p className="text-sm text-muted">
              Odoo · Python · Django · Flask · REST APIs · PostgreSQL · Docker
            </p>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-3">
              {t.location}
            </h4>
            <p className="text-sm text-muted">{t.locationText}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-sm text-muted text-center md:text-left">
            © {new Date().getFullYear()} Adib Tajouri. {t.rights}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="mailto:tadib24@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="Email"
            >
              <EnvelopeSimple size={20} />
            </a>
            <a
              href="https://github.com/adibo32"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <GithubLogo size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/adib-tajouri-ba2768261/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinLogo size={20} />
            </a>
            <a
              href="https://www.facebook.com/tajouri.adib"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="Facebook"
            >
              <FacebookLogo size={20} />
            </a>
          </div>

          {/* Tech */}
          <div className="text-xs text-muted text-center md:text-right">
            {t.tagline}
          </div>
        </div>
      </div>
    </footer>
  );
}
