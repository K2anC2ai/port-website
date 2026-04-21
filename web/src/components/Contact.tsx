"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Mail, MapPin, Phone, Download, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-subtitle">08 / Contact</div>
      <h2 className="section-title">Let&apos;s Talk</h2>
      <p className="text-gray-400 mb-10 max-w-2xl">
        Looking for my first full-time role as{" "}
        <span className="text-accent">
          QA / Software Tester / Automation Tester
        </span>
        . Internship at ICONEXT completed. Also open to freelance projects and
        collaborations on testing tools — let&apos;s talk!
      </p>

      <div className="grid md:grid-cols-2 gap-4 max-w-3xl">
        <ContactCard
          icon={<Mail size={20} />}
          label="Email"
          value={profile.email}
          href={`mailto:${profile.email}`}
          copyValue={profile.email}
        />
        <ContactCard
          icon={<Phone size={20} />}
          label="Phone"
          value={profile.phone}
          href={`tel:${profile.phone}`}
          copyValue={profile.phone}
        />
        <ContactCard
          icon={<LinkedinIcon size={20} />}
          label="LinkedIn"
          value="khanchai-khamnong"
          href={profile.linkedin}
          external
        />
        <ContactCard
          icon={<GithubIcon size={20} />}
          label="GitHub"
          value="K2anC2ai"
          href={profile.github}
          external
        />
        <ContactCard
          icon={<MapPin size={20} />}
          label="Location"
          value={profile.location}
          copyValue={profile.location}
        />
        <ContactCard
          icon={<Download size={20} />}
          label="Resume / Portfolio"
          value="Download PDF"
          href={profile.resume}
          download
        />
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external,
  download,
  copyValue,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  copyValue?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!copyValue) return;
    navigator.clipboard.writeText(copyValue).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const body = (
    <>
      <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs uppercase tracking-wider text-gray-500 font-mono">
          {label}
        </div>
        <div className="text-gray-200 truncate">{value}</div>
      </div>
      {copyValue && (
        <button
          onClick={handleCopy}
          className="shrink-0 p-1.5 rounded-md text-gray-500 hover:text-accent hover:bg-accent/10 transition-colors"
          aria-label={`Copy ${label}`}
        >
          {copied ? (
            <Check size={14} className="text-green-400" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      )}
    </>
  );

  const cls =
    "card card-hover flex items-center gap-4" + (href ? " cursor-pointer" : "");

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download || undefined}
        className={cls}
      >
        {body}
      </a>
    );
  }
  return <div className={cls}>{body}</div>;
}
