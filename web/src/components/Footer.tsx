import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500 font-mono">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &
          Tailwind.
        </p>
        <p className="text-xs text-gray-600 font-mono">
          Designed & developed from scratch — no templates.
        </p>
      </div>
    </footer>
  );
}
