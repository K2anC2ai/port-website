"use client";

import Image from "next/image";
import { ArrowDown, Mail, ExternalLink, Package, FileText } from "lucide-react";
import { GithubIcon } from "./icons";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-surface" />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="animate-fade-up flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">

          {/* Left — main content */}
          <div className="flex-1 min-w-0">
            <div className="font-mono text-accent text-sm mb-4 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>
                Open to QA / Software Tester / Automation Tester roles ·{" "}
                {profile.location}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-balance">
              Hi, I&apos;m <span className="text-accent glow-text">Khanchai</span>
              <span className="text-gray-500">.</span>
            </h1>

            <h2 className="text-xl md:text-3xl font-semibold text-gray-300 mb-6">
              <span className="text-gray-500">Thinking like a</span> user
              <span className="text-gray-500">,</span>{" "}
              <span className="text-gray-500">testing like an</span> engineer
              <span className="text-gray-500">.</span>
            </h2>

            <p className="text-lg text-gray-400 max-w-xl mb-8 leading-relaxed">
              Quality Assurance Engineer — I care about every edge case, every
              flow, and every release feeling{" "}
              <span className="text-gray-200">safe to ship</span>. Completed a
              4-month QA internship at ICONEXT and now ready for a full-time role
              in{" "}
              <span className="text-accent">
                QA / Software Testing / Automation Testing
              </span>
              .
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#projects" className="btn-primary">
                View Projects
                <ArrowDown size={16} />
              </a>
              <a href={`mailto:${profile.email}`} className="btn-outline">
                <Mail size={16} />
                Contact Me
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl">
              <Stat label="Certified" value="ISTQB CTFL" />
              <Stat label="Industry XP" value="4 months" />
              <Stat label="Test Cases" value="400+" />
              <Stat label="Test Types" value="Manual · Auto · API" />
            </div>
          </div>

          {/* Right — Chathai card */}
          <div className="lg:w-80 xl:w-96 flex-shrink-0">
            <a
              href="#projects"
              className="block rounded-2xl border border-orange-500/30 bg-orange-500/5 hover:bg-orange-500/8 hover:border-orange-500/50 transition-all group p-6"
            >
              <div className="text-xs font-mono text-accent uppercase tracking-widest mb-4">
                Creator of
              </div>

              <div className="flex items-center gap-4 mb-5">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex-shrink-0 flex items-center justify-center">
                  <Image
                    src="/image.png"
                    alt="Chathai logo"
                    width={80}
                    height={80}
                    className="object-contain w-full h-full"
                  />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white group-hover:text-accent transition-colors">
                    Chathai
                  </div>
                  <div className="text-sm text-gray-400 mt-0.5">
                    Automation Test Using XLSX
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed mb-5">
                Transforms Excel test cases into runnable{" "}
                <span className="text-gray-200">Cypress</span> scripts.
                Built with an <span className="text-gray-200">Electron</span> visual
                editor for non-technical testers and published as an NPM package with CLI.
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {["Cypress", "Electron", "Node.js", "NPM Package", "CLI"].map((t) => (
                  <span
                    key={t}
                    className={`chip text-xs ${
                      t === "Cypress"
                        ? "!bg-emerald-500/15 !border-emerald-500/40 !text-emerald-300"
                        : t === "Electron"
                        ? "!bg-sky-500/15 !border-sky-500/40 !text-sky-300"
                        : ""
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <GithubIcon size={13} /> GitHub
                </span>
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <Package size={13} /> NPM
                </span>
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <FileText size={13} /> Docs
                </span>
                <span className="inline-flex items-center gap-1.5 text-accent">
                  <ExternalLink size={13} /> UI Repo
                </span>
              </div>
            </a>
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <ArrowDown className="text-accent" size={24} />
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card">
      <div className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-1">
        {label}
      </div>
      <div className="text-xl font-bold text-accent">{value}</div>
    </div>
  );
}
