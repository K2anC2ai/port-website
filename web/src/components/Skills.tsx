import { skills } from "@/data/profile";
import { Beaker, Code2, Database, Wrench, Sparkles } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "Testing & QA": <Beaker size={20} />,
  "Tools & Frameworks": <Wrench size={20} />,
  Programming: <Code2 size={20} />,
  Databases: <Database size={20} />,
  Other: <Sparkles size={20} />,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-subtitle">03 / Skills</div>
      <h2 className="section-title">What I Work With</h2>
      <p className="text-gray-400 mb-10 max-w-2xl">
        Tools and technologies I&apos;ve used across academic projects,
        freelance work, and personal builds.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="card card-hover">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-accent">{iconMap[category]}</div>
              <h3 className="font-semibold text-lg">{category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
