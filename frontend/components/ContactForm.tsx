"use client";

import { useState, useEffect } from "react";
import { usePages } from "@/lib/usePages";
import { CheckCircle, Warning, XCircle } from "@phosphor-icons/react";

type FormState = "idle" | "loading" | "success" | "error";

type FormText = ReturnType<typeof usePages>["form"];

// Übersetzt Fehlerantworten des Backends (DRF) in eine lesbare Meldung
async function readError(response: Response, t: FormText): Promise<string> {
  if (response.status === 429) {
    return t.tooMany;
  }
  try {
    const data = await response.json();
    if (typeof data?.detail === "string") return data.detail;
    if (data && typeof data === "object") {
      const lines = Object.entries(data).map(([field, msgs]) => {
        const text = Array.isArray(msgs) ? msgs.join(" ") : String(msgs);
        return `${t.fields[field] ?? field}: ${text}`;
      });
      if (lines.length) return lines.join(" | ");
    }
  } catch {
    // keine JSON-Antwort
  }
  return t.server.replace("{status}", String(response.status));
}

export function ContactForm() {
  const t = usePages().form;
  const [isClient, setIsClient] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successKind, setSuccessKind] = useState<"ok" | "degraded">("ok");
  const [successDegraded, setSuccessDegraded] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    project_type: "Odoo",
    budget: "",
    timeframe: "",
    description: "",
  });

  // Hydration fix: only render form on client
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("loading");
    setErrorMessage("");

    try {
      const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api").replace(/\/$/, "");

      const response = await fetch(`${apiUrl}/submissions/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(await readError(response, t));
      }

      // Backend meldet email_sent=false, wenn die Anfrage gespeichert,
      // die Benachrichtigungs-Mail aber nicht rausgegangen ist.
      let kind: "ok" | "degraded" = "ok";
      try {
        const data = await response.json();
        if (data?.email_sent === false) kind = "degraded";
      } catch {
        // keine JSON-Antwort
      }
      setSuccessDegraded(kind === "degraded");
      setSuccessKind(kind);

      setFormState("success");
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        project_type: "Odoo",
        budget: "",
        timeframe: "",
        description: "",
      });

      setTimeout(() => setFormState("idle"), 5000);
    } catch (error) {
      setFormState("error");
      if (error instanceof TypeError) {
        setErrorMessage(t.unreachable);
      } else if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(t.generic);
      }
    }
  };

  // Only render on client to prevent hydration mismatch
  if (!isClient) {
    return <div className="h-96" />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.name}</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          minLength={2}
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={t.namePh}
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.email}</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={t.emailPh}
        />
      </div>

      {/* Company */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.company}</label>
        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={t.companyPh}
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.phone}</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={t.phonePh}
        />
      </div>

      {/* Project Type */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.projectType}</label>
        <select
          name="project_type"
          value={formData.project_type}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
        >
          {t.types.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Budget */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.budget}</label>
        <input
          type="text"
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={t.budgetPh}
        />
      </div>

      {/* Timeframe */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.timeframe}</label>
        <input
          type="text"
          name="timeframe"
          value={formData.timeframe}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent"
          placeholder={t.timeframePh}
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium mb-2">{t.description}</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          minLength={20}
          rows={5}
          className="w-full px-4 py-2 rounded-lg border border-border bg-surface text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          placeholder={t.descriptionPh}
        />
      </div>

      {/* Status Messages */}
      {formState === "success" && (
        <div
          className={
            successDegraded
              ? "p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-500"
              : "p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-500"
          }
        >
          <span className="inline-flex items-center gap-2">
            {successDegraded ? <Warning size={20} weight="fill" /> : <CheckCircle size={20} weight="fill" />}
            <span>{successKind === "degraded" ? t.degraded : t.success}</span>
          </span>
        </div>
      )}

      {formState === "error" && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500">
          <span className="inline-flex items-center gap-2">
            <XCircle size={20} weight="fill" />
            <span>{errorMessage}</span>
          </span>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={formState === "loading"}
        className="w-full px-6 py-3 rounded-lg bg-accent text-accent-ink font-medium hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
      >
        {formState === "loading" ? t.sending : t.submit}
      </button>
    </form>
  );
}
