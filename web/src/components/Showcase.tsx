"use client";

import { useState } from "react";
import { ExternalLink, Package, FileText, ChevronRight, Maximize2, X } from "lucide-react";
import { GithubIcon } from "./icons";

type Section = {
  title: string;
  content: React.ReactNode;
};

type ShowcaseProject = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  color: string;
  pdf: string;
  sections: Section[];
};

function PdfViewer({ file, label, onClose }: { file: string; label: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-5xl h-[90vh] bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border flex-shrink-0">
          <span className="font-semibold text-gray-100">{label}</span>
          <div className="flex items-center gap-2">
            <a
              href={file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-border text-gray-300 hover:border-accent hover:text-accent transition-colors"
            >
              <Maximize2 size={13} /> เปิดเต็มจอ
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-border text-gray-400 hover:border-accent hover:text-accent transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
        <iframe
          src={`${file}#toolbar=1&navpanes=1&scrollbar=1`}
          className="flex-1 w-full"
          title={label}
        />
      </div>
    </div>
  );
}

function ViewPdfButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-accent/40 text-accent hover:bg-accent/10 transition-colors"
    >
      <FileText size={14} /> ดู PDF เต็ม
    </button>
  );
}

const buildProjects = (openPdf: (file: string, label: string) => void): ShowcaseProject[] => [
  {
    id: "helpdesk",
    title: "HelpDesk Node.js Application",
    subtitle: "Full-stack IT support & ticket management",
    badge: "Academic Project",
    color: "from-purple-500 to-pink-600",
    pdf: "/docs/helpdesk.pdf",
    sections: [
      {
        title: "Project Overview",
        content: (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3 text-sm">
              <a href="https://github.com/K2anC2ai/HelpDeskNodeJS" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline">
                <GithubIcon size={14} /> GitHub Repo
              </a>
            </div>
            <div className="flex flex-wrap gap-2">
              {["System Analyst", "System Designer", "Full-stack Developer", "Quality Assurance"].map(r => (
                <span key={r} className="chip text-xs">{r}</span>
              ))}
            </div>
            <p className="text-gray-300 leading-relaxed">
              HelpDesk is a full-stack web application designed to streamline IT support and service request management within organizations. Enables users to report technical issues, track ticket statuses, and access a self-service knowledge base — all in one centralized platform.
            </p>
            <p className="text-sm text-gray-400">
              Built using <span className="text-gray-200">Node.js, Express, MySQL</span>, and <span className="text-gray-200">EJS</span>. Developed by a team of 4 members.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400">
              {["Role-based access control", "Ticket lifecycle and queue management", "Internal messaging between staff and users", "Knowledge base article creation", "Administrative reporting"].map(i => (
                <li key={i} className="flex gap-2"><span className="text-accent mt-0.5">▹</span>{i}</li>
              ))}
            </ul>
            <ViewPdfButton onClick={() => openPdf("/docs/helpdesk.pdf", "HelpDesk — Project Overview")} />
          </div>
        ),
      },
      {
        title: "Testing",
        content: (
          <div className="space-y-5">
            <p className="text-gray-300 leading-relaxed">
              Adopted a structured Software Testing approach — test planning, execution, and defect reporting via Jira. Led the testing process for all major system components.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400">
              {["Test case design & execution on Jira", "Defect tracking with reproduction steps", "Test folders organized by module", "Test execution summary report", "Full test cases exported to Excel"].map(i => (
                <li key={i} className="flex gap-2"><span className="text-accent mt-0.5">▹</span>{i}</li>
              ))}
            </ul>
            <ViewPdfButton onClick={() => openPdf("/docs/helpdesk.pdf", "HelpDesk — Testing")} />
          </div>
        ),
      },
      {
        title: "System Analysis & Design",
        content: (
          <div className="space-y-5">
            <p className="text-gray-300 leading-relaxed">
              Followed standard SDLC practices with comprehensive modeling to guide implementation and testing.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 text-sm">
              {["Use Case Diagram", "Sequence Diagram", "ER Diagram", "Use Case Description", "Screen Prototype"].map(d => (
                <div key={d} className="px-3 py-2.5 rounded-lg border border-border bg-white/[0.02] text-gray-300 text-center text-xs font-mono">
                  {d}
                </div>
              ))}
            </div>
            <ViewPdfButton onClick={() => openPdf("/docs/helpdesk.pdf", "HelpDesk — System Design")} />
          </div>
        ),
      },
    ],
  },
  {
    id: "chathai",
    title: "Chathai Framework",
    subtitle: "Excel-based test cases → runnable Cypress scripts",
    badge: "Senior Project / NPM Package",
    color: "from-orange-500 to-amber-600",
    pdf: "/docs/chathai.pdf",
    sections: [
      {
        title: "Project Overview",
        content: (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-3 text-sm">
              <a href="https://github.com/K2anC2ai/Chathai_OnDev" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline">
                <GithubIcon size={14} /> GitHub
              </a>
              <a href="https://www.npmjs.com/package/chathai" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline">
                <Package size={14} /> NPM
              </a>
              <a href="https://docs.chathai.site" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:underline">
                <FileText size={14} /> docs.chathai.site
              </a>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Chathai bridges the gap between manual testers and automation by transforming structured Excel files into runnable Cypress test scripts — making automation accessible to non-technical testers.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400">
              {["Command-line interface (CLI) for script generation", "Excel validation tools", "Visual test editor powered by Electron", "Published as NPM package", "Developed under XP / Pair Programming"].map(i => (
                <li key={i} className="flex gap-2"><span className="text-accent mt-0.5">▹</span>{i}</li>
              ))}
            </ul>
            <ViewPdfButton onClick={() => openPdf("/docs/chathai.pdf", "Chathai — Project Overview")} />
          </div>
        ),
      },
      {
        title: "Features & Demo",
        content: (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {[
                { label: "XLSX Template", desc: "Structured Excel format for writing test cases" },
                { label: "CLI Generator", desc: "chathai generate → runnable Cypress script" },
                { label: "Electron UI Editor", desc: "Visual editor for non-technical testers" },
                { label: "Export Report", desc: "Test result export function" },
                { label: "Docs Website", desc: "docs.chathai.site — full documentation" },
                { label: "NPM Package", desc: "npm install chathai — ready to use" },
              ].map(f => (
                <div key={f.label} className="px-4 py-3 rounded-lg border border-border bg-white/[0.02]">
                  <div className="text-sm font-medium text-gray-200 mb-0.5">{f.label}</div>
                  <div className="text-xs text-gray-400">{f.desc}</div>
                </div>
              ))}
            </div>
            <ViewPdfButton onClick={() => openPdf("/docs/chathai.pdf", "Chathai — Features & Demo")} />
          </div>
        ),
      },
    ],
  },
  {
    id: "freelance",
    title: "Freelance Software Tester",
    subtitle: "International QA for e-commerce & retail clients",
    badge: "Freelance",
    color: "from-emerald-500 to-teal-600",
    pdf: "/docs/freelance-testIO.pdf",
    sections: [
      {
        title: "Overview & Responsibilities",
        content: (
          <div className="space-y-5">
            <p className="text-gray-300 leading-relaxed">
              Worked with international clients across e-commerce, retail, and manufacturing — delivering structured testing services combining test design with exploratory strategies.
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400">
              {[
                "Functional, regression, exploratory & test case-based testing (web & mobile)",
                "Bug reporting via Jira with clear reproduction steps",
                "Cross-platform validation & reusable test case design",
                "Validated account, cart, checkout, payment, and order flows",
                "Achieved 1st place in test ranking badge",
              ].map(i => (
                <li key={i} className="flex gap-2"><span className="text-accent mt-0.5">▹</span>{i}</li>
              ))}
            </ul>
            <ViewPdfButton onClick={() => openPdf("/docs/freelance-testIO.pdf", "Freelance — Overview")} />
          </div>
        ),
      },
      {
        title: "Notable Clients",
        content: (
          <div className="space-y-4">
            {[
              { name: "Silpada", flag: "🇺🇸", industry: "Sterling Silver Jewelry", desc: "Functional and UI testing for online storefront and promotions" },
              { name: "HSE24", flag: "🇩🇪", industry: "Home Shopping Europe", desc: "Regression testing for live shopping integration and order flow" },
              { name: "BAUHAUS", flag: "🇪🇺", industry: "Home Improvement Retailer", desc: "Mobile-first testing — in-store pickup and delivery flow" },
              { name: "NEUFFER", flag: "🇩🇪", industry: "Custom Windows & Doors", desc: "Multi-step configurators, quote forms, and product detail UX" },
            ].map(c => (
              <div key={c.name} className="px-4 py-3 rounded-lg border border-border bg-white/[0.02] flex gap-3">
                <span className="text-xl flex-shrink-0">{c.flag}</span>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-gray-100">{c.name}</span>
                    <span className="text-xs text-gray-500">{c.industry}</span>
                  </div>
                  <p className="text-sm text-gray-400">{c.desc}</p>
                </div>
              </div>
            ))}
            <ViewPdfButton onClick={() => openPdf("/docs/freelance-testIO.pdf", "Freelance — Clients & Reports")} />
          </div>
        ),
      },
    ],
  },
];

export default function Showcase() {
  const [activeProject, setActiveProject] = useState("helpdesk");
  const [activeSection, setActiveSection] = useState(0);
  const [pdfViewer, setPdfViewer] = useState<{ file: string; label: string } | null>(null);

  const openPdf = (file: string, label: string) => setPdfViewer({ file, label });
  const closePdf = () => setPdfViewer(null);

  const projects = buildProjects(openPdf);
  const project = projects.find(p => p.id === activeProject)!;

  return (
    <>
      <section id="showcase" className="section">
        <div className="section-subtitle">08 / Showcase</div>
        <h2 className="section-title">Project Deep-Dive</h2>
        <p className="text-gray-400 mb-10 max-w-2xl">
          รายละเอียดเชิงลึกของแต่ละโปรเจค — กด &ldquo;ดู PDF เต็ม&rdquo; เพื่อดูรูปภาพและเอกสารจริง
        </p>

        {/* Project tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {projects.map(p => (
            <button
              key={p.id}
              onClick={() => { setActiveProject(p.id); setActiveSection(0); }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                activeProject === p.id
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-gray-400 hover:border-accent/50 hover:text-gray-200"
              }`}
            >
              {p.id === "helpdesk" ? "HelpDesk" : p.id === "chathai" ? "Chathai" : "Freelance QA"}
            </button>
          ))}
        </div>

        <div className="card overflow-hidden p-0">
          {/* Project header */}
          <div className="relative overflow-hidden px-6 py-5 border-b border-border">
            <div className={`absolute -top-10 -right-10 w-48 h-48 rounded-full bg-gradient-to-br ${project.color} opacity-10 blur-2xl`} />
            <div className="relative flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-accent uppercase tracking-widest mb-1">{project.badge}</div>
                <h3 className="text-xl font-bold text-gray-100">{project.title}</h3>
                <p className="text-sm text-gray-400 mt-0.5">{project.subtitle}</p>
              </div>
              <a
                href={project.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-border text-gray-400 hover:border-accent hover:text-accent transition-colors"
              >
                <ExternalLink size={13} /> เปิด PDF ใหม่
              </a>
            </div>
          </div>

          {/* Section tabs */}
          <div className="flex border-b border-border overflow-x-auto">
            {project.sections.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveSection(i)}
                className={`px-5 py-3 text-sm whitespace-nowrap transition-colors border-b-2 -mb-px ${
                  activeSection === i
                    ? "border-accent text-accent"
                    : "border-transparent text-gray-500 hover:text-gray-300"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <ChevronRight size={12} className={activeSection === i ? "text-accent" : "text-transparent"} />
                  {s.title}
                </span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6">
            {project.sections[activeSection].content}
          </div>
        </div>
      </section>

      {pdfViewer && (
        <PdfViewer file={pdfViewer.file} label={pdfViewer.label} onClose={closePdf} />
      )}
    </>
  );
}
