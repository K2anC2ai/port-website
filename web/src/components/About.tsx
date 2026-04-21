import Image from "next/image";
import { Languages, Trophy, Target, MapPin, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-subtitle">01 / About</div>
      <h2 className="section-title">Who I Am</h2>

      {/* Top: photo left + bio right */}
      <div className="grid md:grid-cols-5 gap-10 mt-10 items-start">

        {/* Photo column */}
        <div className="md:col-span-2 flex flex-col items-center md:items-start gap-4">
          <div className="relative w-56 md:w-full rounded-2xl overflow-hidden ring-2 ring-accent/30 shadow-xl shadow-accent/10" style={{ aspectRatio: "3/4" }}>
            <Image
              src="/profile.png"
              alt={profile.name}
              fill
              className="object-cover object-center"
              priority
            />
            {/* Name overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/80 to-transparent">
              <div className="text-white font-bold text-lg leading-tight">{profile.name}</div>
              <div className="text-accent text-xs font-mono mt-0.5">{profile.role}</div>
            </div>
          </div>

          {/* Quick facts chips */}
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-card border border-border text-gray-300">
              <GraduationCap size={12} className="text-accent" /> GPA {profile.gpa}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-card border border-border text-gray-300">
              <MapPin size={12} className="text-accent" /> {profile.location}
            </span>
          </div>
        </div>

        {/* Bio text column */}
        <div className="md:col-span-3 space-y-4 text-gray-300 leading-relaxed">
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
              first full-time role in QA, Software Testing, or Automation Testing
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
          <p className="text-gray-400 italic border-l-2 border-accent/40 pl-4">
            I believe good testing starts with a mindset of curiosity, and good
            tools should empower every tester — not just the technical ones.
          </p>
        </div>
      </div>

      {/* Bottom: 3 info cards full-width */}
      <div className="grid sm:grid-cols-3 gap-4 mt-8">
        <InfoCard
          icon={<Target size={18} />}
          title="Looking for"
          lines={[
            { primary: "QA Engineer" },
            { primary: "Software Tester" },
            { primary: "Automation Tester" },
            { primary: "First full-time role · Fresh graduate" },
          ]}
        />
        <InfoCard
          icon={<Languages size={18} />}
          title="Languages"
          lines={[
            { primary: "Thai", secondary: "Native" },
            { primary: "English", secondary: `Business — TOEIC ${profile.toeic}` },
          ]}
        />
        <InfoCard
          icon={<Trophy size={18} />}
          title="Highlights"
          lines={[
            { primary: "First-Class Honors candidate" },
            { primary: "4-month QA intern at ICONEXT" },
            { primary: "1st place tester ranking (Freelance)" },
            { primary: "ISTQB CTFL v4.0 certified" },
          ]}
        />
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
  lines: { primary: string; secondary?: string }[];
}) {
  return (
    <div className="card">
      <div className="flex items-center gap-2 text-accent mb-3">
        {icon}
        <h3 className="font-semibold text-xs uppercase tracking-wider">{title}</h3>
      </div>
      <div className="space-y-2.5">
        {lines.map((l, i) => (
          <div key={i} className="text-sm">
            <div className="text-gray-200 font-medium">{l.primary}</div>
            {l.secondary && <div className="text-gray-400 text-xs mt-0.5">{l.secondary}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
