import { education, profile } from "@/data/profile";
import { GraduationCap, Award, Sparkles } from "lucide-react";

export default function Education() {
  const [uni, ...rest] = education;

  return (
    <section id="education" className="section">
      <div className="section-subtitle">06 / Education</div>
      <h2 className="section-title">Academic Background</h2>

      <div className="card card-hover relative overflow-hidden mt-8">
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 opacity-10 blur-3xl" />

        <div className="relative grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="text-accent" size={22} />
              <span className="font-mono text-xs text-accent uppercase tracking-wider">
                {uni.period}
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{uni.school}</h3>
            <p className="text-gray-300">
              {uni.degree} · {uni.field}
            </p>
            {uni.schoolTh && (
              <p className="text-gray-500 text-sm mt-1">{uni.schoolTh}</p>
            )}

            {uni.honors && (
              <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400/10 to-yellow-500/10 border border-amber-400/40">
                <Award className="text-amber-400" size={18} />
                <div>
                  <div className="text-amber-300 font-semibold text-sm">
                    {uni.honors}
                  </div>
                  <div className="text-amber-200/60 text-xs">
                    เกียรตินิยมอันดับหนึ่ง (รอประกาศผลวิชาสุดท้าย)
                  </div>
                </div>
              </div>
            )}

            {uni.note && (
              <p className="text-xs text-gray-500 italic mt-3">
                <Sparkles size={12} className="inline mr-1" />
                {uni.note}
              </p>
            )}
          </div>

          <div className="flex md:flex-col gap-4 md:border-l md:border-border md:pl-6">
            <Metric label="Current GPA" value={uni.gpa ?? "—"} big />
            <Metric label="TOEIC" value={profile.toeic} />
          </div>
        </div>
      </div>

      {rest.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {rest.map((e) => (
            <div key={e.school} className="card">
              <div className="flex items-center gap-2 font-mono text-xs text-gray-500 mb-2">
                <GraduationCap size={14} />
                {e.period}
              </div>
              <h4 className="font-semibold text-gray-200">{e.school}</h4>
              <p className="text-sm text-gray-400">
                {e.degree} · {e.field}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function Metric({
  label,
  value,
  big,
}: {
  label: string;
  value: string;
  big?: boolean;
}) {
  return (
    <div className="flex-1">
      <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">
        {label}
      </div>
      <div
        className={`font-bold text-accent ${
          big ? "text-4xl md:text-5xl" : "text-2xl"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
