import { experiences } from "@/data/profile";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-subtitle">05 / Experience</div>
      <h2 className="section-title">Where I&apos;ve Worked</h2>

      <div className="relative mt-12 ml-4">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

        {experiences.map((exp, i) => (
          <div key={i} className="relative pl-10 pb-10 last:pb-0">
            <div className="absolute -left-[9px] top-1 w-[18px] h-[18px] rounded-full bg-surface border-2 border-accent flex items-center justify-center">
              <Briefcase size={8} className="text-accent" />
            </div>

            <div className="card card-hover">
              <div className="font-mono text-xs text-accent mb-2">
                {exp.period}
              </div>
              <h3 className="text-lg font-semibold">{exp.title}</h3>
              <div className="text-sm text-gray-400 mb-4">{exp.org}</div>
              <ul className="space-y-1.5 text-sm text-gray-300">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-accent mt-1">▹</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
