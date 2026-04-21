"use client";

import { useState } from "react";
import { X, FileText, Award, Briefcase, BookOpen, Maximize2 } from "lucide-react";

type Doc = {
  id: string;
  label: string;
  description: string;
  file: string;
  icon: React.ReactNode;
  tags: string[];
  color: string;
};

const docs: Doc[] = [
  {
    id: "cv",
    label: "Resume / CV",
    description: "ประวัติการศึกษา, ทักษะ, และประสบการณ์ทำงาน",
    file: "/docs/portfolio-package.pdf",
    icon: <FileText size={22} />,
    tags: ["CV", "Resume"],
    color: "from-orange-500 to-amber-600",
  },
  {
    id: "transcript",
    label: "Transcript",
    description: "ใบแสดงผลการเรียน มหาวิทยาลัยบูรพา · GPA 3.71",
    file: "/docs/portfolio-package.pdf",
    icon: <BookOpen size={22} />,
    tags: ["Academic", "GPA 3.71"],
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "projects",
    label: "โครงงานระหว่างเรียน",
    description: "รายงานโครงงานที่ทำระหว่างศึกษาในมหาวิทยาลัย",
    file: "/docs/portfolio-package.pdf",
    icon: <Briefcase size={22} />,
    tags: ["Projects", "Academic"],
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: "istqb",
    label: "ISTQB CTFL Certificate",
    description: "ISTQB Certified Tester Foundation Level v4.0 · July 2025",
    file: "/docs/istqb-certificate.pdf",
    icon: <Award size={22} />,
    tags: ["Certificate", "ISTQB"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    id: "iconext",
    label: "ICONEXT Internship",
    description: "เอกสารการฝึกสหกิจศึกษา 4 เดือน ที่ ICONEXT Co., Ltd.",
    file: "/docs/iconext.pdf",
    icon: <Briefcase size={22} />,
    tags: ["Internship", "ICONEXT"],
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "bms",
    label: "BMS Senior Project",
    description: "DCM Distributed Server Development — โครงงานอาวุโส",
    file: "/docs/bms-project.pdf",
    icon: <FileText size={22} />,
    tags: ["Senior Project", "BMS"],
    color: "from-cyan-500 to-blue-600",
  },
];

export default function Documents() {
  const [active, setActive] = useState<Doc | null>(null);

  return (
    <>
      <section id="documents" className="section">
        <div className="section-subtitle">08 / Documents</div>
        <h2 className="section-title">Showcase & Docs</h2>
        <p className="text-gray-400 mb-10 max-w-2xl">
          เอกสารและผลงานที่สามารถดูได้โดยตรง — คลิกเพื่อเปิดอ่าน
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {docs.map((doc) => (
            <button
              key={doc.id}
              onClick={() => setActive(doc)}
              className="card card-hover text-left group relative overflow-hidden"
            >
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${doc.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}
              />
              <div className="relative">
                <div className={`inline-flex p-2.5 rounded-lg bg-gradient-to-br ${doc.color} bg-opacity-10 text-white mb-4`}>
                  {doc.icon}
                </div>
                <h3 className="font-semibold text-gray-100 mb-1.5 group-hover:text-accent transition-colors">
                  {doc.label}
                </h3>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                  {doc.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {doc.tags.map((t) => (
                    <span key={t} className="chip text-[10px] py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-5xl h-[90vh] bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border flex-shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-accent">{active.icon}</span>
                <span className="font-semibold text-gray-100">{active.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={active.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-border text-gray-300 hover:border-accent hover:text-accent transition-colors"
                >
                  <Maximize2 size={13} />
                  เปิดเต็มจอ
                </a>
                <button
                  onClick={() => setActive(null)}
                  className="p-1.5 rounded-lg border border-border text-gray-400 hover:border-accent hover:text-accent transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* PDF iframe */}
            <iframe
              src={`${active.file}#toolbar=1&navpanes=1&scrollbar=1`}
              className="flex-1 w-full"
              title={active.label}
            />
          </div>
        </div>
      )}
    </>
  );
}
