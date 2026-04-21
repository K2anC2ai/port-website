const kw = (s: string) => <span className="text-[#c792ea]">{s}</span>;
const str = (s: string) => <span className="text-[#c3e88d]">{s}</span>;
const fn = (s: string) => <span className="text-[#82aaff]">{s}</span>;
const cm = (s: string) => <span className="text-[#546e7a] italic">{s}</span>;
const sel = (s: string) => <span className="text-[#ffcb6b]">{s}</span>;
const op = (s: string) => <span className="text-[#89ddff]">{s}</span>;

export default function CodeWindow() {
  return (
    <div className="rounded-xl bg-[#0d1117] border border-[#1f2a44] overflow-hidden font-mono text-[13px] leading-relaxed">
      {/* window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#1f2a44] bg-[#161b22]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-[#546e7a]">login.cy.js — Chathai generated</span>
      </div>

      <pre className="p-5 overflow-x-auto text-xs sm:text-[13px]">
        <code>
          {cm("// Auto-generated from Excel test case sheet\n")}
          {kw("describe")}({str("'Login Flow'")}
          {op(", () => {")}
          {"\n"}
          {"  "}{kw("beforeEach")}({op("() => {")}
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("visit")}({str("'/login'")})
          {"\n"}
          {"  "}{op("}")})
          {"\n\n"}
          {"  "}{fn("it")}({str("'TC-001 · valid credentials should redirect'")}
          {op(", () => {")}
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("get")}({sel("'[data-cy=\"email\"]'")})
          {"\n"}
          {"      "}{op(".")}{fn("type")}({str("'user@example.com'")})
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("get")}({sel("'[data-cy=\"password\"]'")})
          {"\n"}
          {"      "}{op(".")}{fn("type")}({str("'SecurePass@123'")})
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("get")}({sel("'[data-cy=\"btn-submit\"]'")})
          {op(".")}{fn("click")}()
          {"\n\n"}
          {"    "}{fn("cy")}{op(".")}{fn("url")}(){op(".")}{fn("should")}({str("'include'")}
          {", "}{str("'/dashboard'")})
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("get")}({sel("'[data-cy=\"welcome\"]'")})
          {"\n"}
          {"      "}{op(".")}{fn("should")}({str("'be.visible'")})
          {"\n"}
          {"  "}{op("})")}{"\n"}
          {"\n"}
          {"  "}{fn("it")}({str("'TC-002 · wrong password shows error'")}
          {op(", () => {")}
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("get")}({sel("'[data-cy=\"password\"]'")})
          {"\n"}
          {"      "}{op(".")}{fn("type")}({str("'wrongpass'")})
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("get")}({sel("'[data-cy=\"btn-submit\"]'")})
          {op(".")}{fn("click")}()
          {"\n"}
          {"    "}{fn("cy")}{op(".")}{fn("get")}({sel("'[data-cy=\"error-msg\"]'")})
          {"\n"}
          {"      "}{op(".")}{fn("should")}({str("'be.visible'")})
          {"\n"}
          {"      "}{op(".")}{fn("and")}({str("'contain'")}
          {", "}{str("'Invalid credentials'")})
          {"\n"}
          {"  "}{op("})")}{"\n"}
          {op("}")})
        </code>
      </pre>
    </div>
  );
}
