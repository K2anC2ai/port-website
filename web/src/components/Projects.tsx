"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/data/profile";
import { ExternalLink, Package, FileText, Star, ChevronDown, Maximize2, X } from "lucide-react";
import { GithubIcon } from "./icons";
import NpmDownloads from "./NpmDownloads";
import CodeWindow from "./CodeWindow";

function linkIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes("github")) return <GithubIcon size={14} />;
  if (l.includes("npm")) return <Package size={14} />;
  if (l.includes("doc")) return <FileText size={14} />;
  return <ExternalLink size={14} />;
}

function CypressIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="15" stroke="#69D3A7" strokeWidth="2" />
      <circle cx="16" cy="16" r="4" fill="#69D3A7" />
      <line x1="16" y1="1" x2="16" y2="7" stroke="#69D3A7" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="25" x2="16" y2="31" stroke="#69D3A7" strokeWidth="2" strokeLinecap="round" />
      <line x1="1" y1="16" x2="7" y2="16" stroke="#69D3A7" strokeWidth="2" strokeLinecap="round" />
      <line x1="25" y1="16" x2="31" y2="16" stroke="#69D3A7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ElectronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
      <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#9FEAF9" strokeWidth="1.8" />
      <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#9FEAF9" strokeWidth="1.8" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="#9FEAF9" strokeWidth="1.8" transform="rotate(120 16 16)" />
      <circle cx="16" cy="16" r="2.5" fill="#9FEAF9" />
    </svg>
  );
}

const techIcons: Record<string, React.ReactNode> = {
  Cypress: <CypressIcon />,
  Electron: <ElectronIcon />,
};

const techChipClass: Record<string, string> = {
  Cypress: "!bg-emerald-500/15 !border-emerald-500/40 !text-emerald-300",
  Electron: "!bg-sky-500/15 !border-sky-500/40 !text-sky-300",
};

// ── Case study data ──────────────────────────────────────────────

type CaseSection = { title: string; content: React.ReactNode };

function ViewPdfBtn({ file, label, onClick }: { file: string; label: string; onClick: (f: string, l: string) => void }) {
  return (
    <button onClick={() => onClick(file, label)}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-accent/40 text-accent hover:bg-accent/10 transition-colors">
      <FileText size={14} /> ดู PDF เต็ม
    </button>
  );
}

function buildCaseSections(projectId: string, openPdf: (f: string, l: string) => void): CaseSection[] | null {
  if (projectId === "helpdesk") return [
    {
      title: "Overview",
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 leading-relaxed text-sm">
            Full-stack web app สำหรับ IT support management ภายในองค์กร ผู้ใช้ report ปัญหา, track ticket, และเข้าถึง knowledge base ในที่เดียว
          </p>
          <div className="flex flex-wrap gap-2">
            {["System Analyst", "System Designer", "Full-stack Dev", "QA"].map(r => (
              <span key={r} className="chip text-xs">{r}</span>
            ))}
          </div>
          <ul className="space-y-1 text-sm text-gray-400">
            {["Role-based access control", "Ticket lifecycle & queue management", "Internal messaging (staff ↔ user)", "Knowledge base & admin reporting"].map(i => (
              <li key={i} className="flex gap-2"><span className="text-accent">▹</span>{i}</li>
            ))}
          </ul>
          <ViewPdfBtn file="/docs/helpdesk.pdf" label="HelpDesk — Overview" onClick={openPdf} />
        </div>
      ),
    },
    {
      title: "Testing",
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 text-sm leading-relaxed">
            นำ structured QA process — test planning, execution, defect reporting ผ่าน Jira ครอบคลุมทุก module หลักของระบบ
          </p>
          <ul className="space-y-1 text-sm text-gray-400">
            {["Test case design & execution บน Jira", "Defect tracking พร้อม reproduction steps", "Test folders แยกตาม module", "Export test summary report", "All test cases บน Excel"].map(i => (
              <li key={i} className="flex gap-2"><span className="text-accent">▹</span>{i}</li>
            ))}
          </ul>
          <ViewPdfBtn file="/docs/helpdesk.pdf" label="HelpDesk — Testing" onClick={openPdf} />
        </div>
      ),
    },
    {
      title: "System Design",
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 text-sm leading-relaxed">
            ออกแบบระบบตาม SDLC มาตรฐาน ครบ Use Case, Sequence, ER Diagram และ Screen Prototype
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {["Use Case Diagram", "Sequence Diagram", "ER Diagram", "Use Case Description", "Screen Prototype"].map(d => (
              <div key={d} className="px-3 py-2 rounded-lg border border-border bg-white/[0.02] text-xs font-mono text-gray-300 text-center">{d}</div>
            ))}
          </div>
          <ViewPdfBtn file="/docs/helpdesk.pdf" label="HelpDesk — System Design" onClick={openPdf} />
        </div>
      ),
    },
  ];

  if (projectId === "chathai") return [
    {
      title: "Overview",
      content: (
        <div className="space-y-4">
          <p className="text-gray-300 text-sm leading-relaxed">
            Chathai แปลง Excel test cases เป็น Cypress scripts อัตโนมัติ พัฒนาภายใต้ XP methodology / Pair Programming
          </p>
          <ul className="space-y-1 text-sm text-gray-400">
            {["CLI สำหรับ generate scripts", "Excel validation tools", "Electron visual editor สำหรับ non-technical testers", "Published บน NPM"].map(i => (
              <li key={i} className="flex gap-2"><span className="text-accent">▹</span>{i}</li>
            ))}
          </ul>
          <ViewPdfBtn file="/docs/chathai.pdf" label="Chathai — Overview" onClick={openPdf} />
        </div>
      ),
    },
    {
      title: "Features & Demo",
      content: (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-2">
            {[
              { label: "XLSX Template", desc: "รูปแบบ Excel สำหรับเขียน test cases" },
              { label: "CLI Generator", desc: "chathai generate → Cypress script" },
              { label: "Electron UI Editor", desc: "Visual editor สำหรับ non-technical testers" },
              { label: "Export Report", desc: "ส่งออกผลการทดสอบ" },
              { label: "Docs Website", desc: "docs.chathai.site" },
              { label: "NPM Package", desc: "npm install chathai" },
            ].map(f => (
              <div key={f.label} className="px-3 py-2.5 rounded-lg border border-border bg-white/[0.02]">
                <div className="text-xs font-medium text-gray-200">{f.label}</div>
                <div className="text-xs text-gray-500 mt-0.5">{f.desc}</div>
              </div>
            ))}
          </div>
          <ViewPdfBtn file="/docs/chathai.pdf" label="Chathai — Features & Demo" onClick={openPdf} />
        </div>
      ),
    },
  ];

  if (projectId === "freelance") return [
    {
      title: "Overview",
      content: (
        <div className="space-y-4">
          <ul className="space-y-1 text-sm text-gray-400">
            {["Functional, regression, exploratory testing (web & mobile)", "Bug reporting ผ่าน Jira พร้อม reproduction steps", "Cross-platform validation", "ผ่าน e-commerce flows: cart, checkout, payment, order", "1st place — test ranking badge"].map(i => (
              <li key={i} className="flex gap-2"><span className="text-accent">▹</span>{i}</li>
            ))}
          </ul>
          <ViewPdfBtn file="/docs/freelance-testIO.pdf" label="Freelance — Overview" onClick={openPdf} />
        </div>
      ),
    },
    {
      title: "Clients",
      content: (
        <div className="space-y-3">
          {[
            { name: "Silpada", flag: "🇺🇸", desc: "UI & functional testing — online storefront & promotions" },
            { name: "HSE24", flag: "🇩🇪", desc: "Regression testing — live shopping & order flow" },
            { name: "BAUHAUS", flag: "🇪🇺", desc: "Mobile-first testing — in-store pickup & delivery" },
            { name: "NEUFFER", flag: "🇩🇪", desc: "Multi-step configurators, quote forms, product UX" },
          ].map(c => (
            <div key={c.name} className="flex gap-3 px-3 py-2.5 rounded-lg border border-border bg-white/[0.02]">
              <span className="text-lg">{c.flag}</span>
              <div>
                <div className="text-sm font-medium text-gray-200">{c.name}</div>
                <div className="text-xs text-gray-400">{c.desc}</div>
              </div>
            </div>
          ))}
          <ViewPdfBtn file="/docs/freelance-testIO.pdf" label="Freelance — Clients" onClick={openPdf} />
        </div>
      ),
    },
  ];

  return null;
}

// ── PDF modal ────────────────────────────────────────────────────

function PdfModal({ file, label, onClose }: { file: string; label: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div className="relative w-full max-w-5xl h-[90vh] bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border flex-shrink-0">
          <span className="font-semibold text-gray-100 text-sm">{label}</span>
          <div className="flex items-center gap-2">
            <a href={file} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-border text-gray-300 hover:border-accent hover:text-accent transition-colors">
              <Maximize2 size={13} /> เปิดเต็มจอ
            </a>
            <button onClick={onClose}
              className="p-1.5 rounded-lg border border-border text-gray-400 hover:border-accent hover:text-accent transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>
        <iframe src={`${file}#toolbar=1`} className="flex-1 w-full" title={label} />
      </div>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────

export default function Projects() {
  const featured = projects.filter(p => p.featured);
  const others = projects.filter(p => !p.featured);

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeSections, setActiveSections] = useState<Record<string, number>>({});
  const [pdf, setPdf] = useState<{ file: string; label: string } | null>(null);

  const openPdf = (file: string, label: string) => setPdf({ file, label });

  const toggleExpand = (id: string) => setExpandedId(prev => prev === id ? null : id);
  const getSection = (id: string) => activeSections[id] ?? 0;
  const setSection = (id: string, i: number) => setActiveSections(prev => ({ ...prev, [id]: i }));

  const projectId = (title: string) => {
    if (title.includes("HelpDesk")) return "helpdesk";
    if (title.includes("Chathai")) return "chathai";
    if (title.includes("Freelance")) return "freelance";
    return null;
  };

  return (
    <>
      <section id="projects" className="section">
        <div className="section-subtitle">04 / Projects</div>
        <h2 className="section-title">Featured Work</h2>
        <p className="text-gray-400 mb-10 max-w-2xl">
          Projects I&apos;ve built, tested, and shipped — from academic senior projects to freelance QA engagements.
        </p>

        <div className="space-y-8 mb-12">
          {featured.map(p => {
            const pid = projectId(p.title);
            const caseSections = pid ? buildCaseSections(pid, openPdf) : null;
            const isExpanded = expandedId === p.title;
            const activeIdx = getSection(p.title);

            return (
              <div key={p.title} className="card card-hover relative overflow-hidden group">
                <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${p.accent} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />

                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Star size={14} className="text-accent fill-accent" />
                        <span className="font-mono text-xs text-accent uppercase tracking-wider">Featured</span>
                      </div>
                      <h3 className="text-2xl font-bold">{p.title}</h3>
                      <div className="text-sm text-gray-400 mt-1">{p.role} · {p.period}</div>
                    </div>
                    {p.logo && (
                      <div className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-1.5">
                        <Image src={p.logo} alt={`${p.title} logo`} width={72} height={72} className="object-contain w-full h-full" />
                      </div>
                    )}
                  </div>

                  <p className="text-gray-300 mb-5 leading-relaxed">{p.description}</p>

                  <ul className="space-y-1.5 mb-5 text-sm text-gray-400">
                    {p.highlights.map(h => (
                      <li key={h} className="flex gap-2">
                        <span className="text-accent mt-1">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tech.map(t => (
                      <span key={t} className={`chip inline-flex items-center gap-1.5 ${techChipClass[t] ?? ""}`}>
                        {techIcons[t] ?? null}{t}
                      </span>
                    ))}
                    {p.title.includes("Chathai") && (
                      <NpmDownloads pkg="chathai" />
                    )}
                  </div>

                  {p.title.includes("Chathai") && (
                    <div className="mb-5">
                      <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">
                        Automation Sample — Generated Cypress Test
                      </div>
                      <CodeWindow />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    {p.links.length > 0 && p.links.map(l => (
                      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                        {linkIcon(l.label)}{l.label}
                      </a>
                    ))}
                    {caseSections && (
                      <button onClick={() => toggleExpand(p.title)}
                        className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-border text-gray-400 hover:border-accent hover:text-accent transition-colors ml-auto">
                        Case Study
                        <ChevronDown size={14} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>

                  {/* Inline case study */}
                  {caseSections && isExpanded && (
                    <div className="mt-6 border-t border-border pt-5">
                      {/* Sub-tabs */}
                      <div className="flex gap-1 mb-5 overflow-x-auto">
                        {caseSections.map((s, i) => (
                          <button key={i} onClick={() => setSection(p.title, i)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                              activeIdx === i
                                ? "bg-accent/15 text-accent border border-accent/40"
                                : "text-gray-500 border border-transparent hover:text-gray-300"
                            }`}>
                            {s.title}
                          </button>
                        ))}
                      </div>
                      {caseSections[activeIdx].content}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {others.length > 0 && (
          <>
            <h3 className="text-xl font-semibold mb-6 text-gray-200">Other Projects</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {others.map(p => (
                <div key={p.title} className="card card-hover">
                  <h4 className="font-semibold text-lg mb-1">{p.title}</h4>
                  <div className="text-xs text-gray-500 font-mono mb-3">{p.period}</div>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.map(t => (
                      <span key={t} className={`chip text-[10px] py-0.5 inline-flex items-center gap-1 ${techChipClass[t] ?? ""}`}>
                        {techIcons[t] ?? null}{t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {p.links.map(l => (
                      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-accent hover:underline">
                        {linkIcon(l.label)}{l.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {pdf && <PdfModal file={pdf.file} label={pdf.label} onClose={() => setPdf(null)} />}
    </>
  );
}
