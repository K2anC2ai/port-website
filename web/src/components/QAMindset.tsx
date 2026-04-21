import {
  Search,
  Clock,
  Target,
  RefreshCw,
  Layers,
  MessageSquare,
} from "lucide-react";

type Principle = {
  icon: React.ReactNode;
  istqb: string;
  title: string;
  application: string;
};

const principles: Principle[] = [
  {
    icon: <Search size={22} />,
    istqb: "Principle 1",
    title: "Testing shows the presence of defects, not their absence",
    application:
      "I don’t test to prove software works. I test to surface hidden risks — and I keep asking “what if…?” until I’ve covered the realistic unhappy paths.",
  },
  {
    icon: <Clock size={22} />,
    istqb: "Principle 3",
    title: "Early testing saves time and money",
    application:
      "I review requirements, flows, and designs before coding starts. The cheapest bug is the one prevented at the requirement stage, not caught in UAT.",
  },
  {
    icon: <Target size={22} />,
    istqb: "Principle 4",
    title: "Defects cluster together",
    application:
      "When I find one bug, I widen the scope. Related flows, shared components, and boundary conditions usually hide siblings of that defect.",
  },
  {
    icon: <RefreshCw size={22} />,
    istqb: "Principle 5",
    title: "Tests wear out — the pesticide paradox",
    application:
      "I refresh test cases when they stop catching new issues, and pair them with exploratory testing so regressions don’t become a blind spot.",
  },
  {
    icon: <Layers size={22} />,
    istqb: "Principle 6",
    title: "Testing is context dependent",
    application:
      "E-commerce, enterprise, and internal tools each carry different risks. I scale depth, tooling, and documentation to fit the product and its users.",
  },
  {
    icon: <MessageSquare size={22} />,
    istqb: "Principle 7",
    title: "Absence-of-errors is a fallacy",
    application:
      "A bug-free build can still be the wrong product. I validate business value and user experience alongside verification — not just function-pass.",
  },
];

export default function QAMindset() {
  return (
    <section id="mindset" className="section">
      <div className="section-subtitle">02 / QA Mindset</div>
      <h2 className="section-title">How I Think About Quality</h2>
      <p className="text-gray-400 mb-10 max-w-2xl">
        My testing approach is grounded in the{" "}
        <span className="text-accent">ISTQB CTFL v4.0</span> principles — not
        as theory on a certificate, but as the daily lens I use to plan tests,
        report bugs, and push for shippable quality.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {principles.map((p) => (
          <div key={p.title} className="card card-hover">
            <div className="flex items-center gap-3 mb-3">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                {p.icon}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-accent/80">
                ISTQB · {p.istqb}
              </span>
            </div>
            <h3 className="font-semibold text-gray-100 leading-snug mb-2">
              {p.title}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {p.application}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-5 rounded-xl border border-accent/30 bg-accent/5 flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          Beyond principles
        </span>
        <span className="text-gray-300 text-sm">
          I also carry the{" "}
          <span className="text-gray-100">tester’s mindset</span> from CTFL —
          curiosity, critical thinking, attention to detail, and clear
          communication — into every test case I design and every bug I report.
        </span>
      </div>
    </section>
  );
}
