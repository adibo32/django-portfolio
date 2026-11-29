"use client";

import { usePages } from "@/lib/usePages";
import { ContactForm } from "@/components/ContactForm";

export function ContactInfo() {
  const t = usePages().contact;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div>
        <h1 className="heading-lg text-balance mb-4">{t.title}</h1>
        <p className="text-muted mb-8">{t.text}</p>
        <ContactForm />
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="heading-md mb-2">{t.emailTitle}</h3>
          <p className="text-muted">
            <a
              href="mailto:tadib24@gmail.com"
              className="text-accent hover:text-accent-hover underline"
            >
              tadib24@gmail.com
            </a>
          </p>
        </div>

        <div>
          <h3 className="heading-md mb-2">{t.fastTitle}</h3>
          <p className="text-muted">{t.fastText}</p>
        </div>

        <div>
          <h3 className="heading-md mb-2">{t.availTitle}</h3>
          <p className="text-muted">{t.availText}</p>
        </div>
      </div>
    </div>
  );
}
