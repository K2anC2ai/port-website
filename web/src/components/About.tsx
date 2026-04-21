import { Languages, Trophy, Target } from "lucide-react";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-subtitle">01 / About</div>
      <h2 className="section-title">Who I Am</h2>

      <div className="grid md:grid-cols-3 gap-8 mt-10">
        <div className="md:col-span-2 space-y-4 text-gray-300 leading-relaxed">
          <p>
            I&apos;m a 4th-year IT student at{" "}
            <span className="text-accent">Burapha University</span>, majoring in{" "}
            Information Technology for Digital Industry. My focus is{" "}
            <span className="text-accent">Quality Assurance</span> — but
            I don&apos;t just test software, I build the tools that make
            testing better.
          </p>
          <p>
            I recently completed a 4-month cooperative internship as a{" "}
            <span className="text-accent">Junior QA Officer at ICONEXT</span>,
            testing a vehicle data management and detail-viewing platform for
            customers, along with a customer support system for staff —
            across Staging Re-Test, Change Request, and UAT phases. Now I&apos;m
            looking for my{" "}
            <span className="text-accent">
              first full-time role in QA, Software Testing, or Automation
              Testing
            </span>
            .
          </p>
          <p>
            I&apos;m also the creator of{" "}
            <span className="text-accent">Chathai</span>, a testing framework
            that converts Excel-based test cases into runnable Cypress scripts.
            It&apos;s published on NPM and helps non-technical testers bridge
            the gap between manual and automation testing.
          </p>
          <p>
            As a freelance QA tester, I&apos;ve worked with international
            clients including{" "}
            <span className="text-gray-200">Silpada, HSE24, BAUHAUS,</span> and{" "}
            <span className="text-gray-200">NEUFFER</span> — testing e-commerce
            flows across desktop and mobile.
          </p>
          <p className="text-gray-400 italic">
            I believe good testing starts with a mindset of curiosity, and good
            tools should empower every tester — not just the technical ones.
          </p>
        </div>

        <div className="space-y-4">
          <InfoCard
            icon={<Target size={20} />}
            title="Looking for"
            lines={[
              { primary: "QA Engineer" },
              { primary: "Software Tester" },
              { primary: "Automation Tester" },
              { primary: "First full-time role · Fresh graduate" },
            ]}
          />
          <InfoCard
            icon={<Languages size={20} />}
            title="Languages"
            lines={[
              { primary: "Thai", secondary: "Native" },
              { primary: "English", secondary: `Business — TOEIC ${profile.toeic}` },
            ]}
          />
          <InfoCard
            icon={<Trophy size={20} />}
            title="Highlights"
            lines={[
              { primary: "First-Class Honors candidate" },
              { primary: "4-month QA intern at ICONEXT" },
              { primary: "1st place tester ranking (Freelance)" },
              { primary: "ISTQB CTFL v4.0 certified" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  lines,
}: {
  icon: React.ReactNode;
  title: string;
  lines: { primary: string; secondary?: string; meta?: string }[];
}) {
  return (
    <div className="card">
      <div className="flex items-center gap-2 text-accent mb-3">
        {icon}
        <h3 className="font-semibold text-sm uppercase tracking-wider">
          {title}
        </h3>
      </div>
      <div className="space-y-3">
        {lines.map((l, i) => (
          <div key={i} className="text-sm">
            <div className="text-gray-200 font-medium">{l.primary}</div>
            {l.secondary && (
              <div className="text-gray-400 text-xs">{l.secondary}</div>
            )}
            {l.meta && (
              <div className="text-gray-500 text-xs font-mono mt-0.5">
                {l.meta}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
