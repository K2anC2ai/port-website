import { certifications } from "@/data/profile";
import { Award, FileText } from "lucide-react";

type Cert = {
  name: string;
  issuer: string;
  date: string;
  id: string;
  note?: string;
  pdf?: string;
};

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="section-subtitle">07 / Certifications</div>
      <h2 className="section-title">Credentials</h2>

      <div className="grid md:grid-cols-2 gap-4 mt-10">
        {(certifications as Cert[]).map((c) => (
          <div key={c.name} className="card card-hover">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                <Award size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold leading-tight mb-1">{c.name}</h3>
                <div className="text-sm text-gray-400">{c.issuer}</div>
                <div className="flex flex-wrap gap-3 mt-2">
                  {c.date !== "—" && (
                    <span className="text-xs font-mono text-gray-500">
                      {c.date}
                    </span>
                  )}
                  {c.id && (
                    <span className="text-xs font-mono text-gray-500">
                      ID: {c.id}
                    </span>
                  )}
                </div>
                {c.pdf && (
                  <a
                    href={c.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-xs text-accent hover:underline"
                  >
                    <FileText size={12} /> View Certificate
                  </a>
                )}
                {c.note && (
                  <p className="text-xs text-gray-500 italic mt-2">
                    {c.note}{" "}
                    <a
                      href="#mindset"
                      className="text-accent not-italic hover:underline"
                    >
                      ↑ Go to Mindset
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
