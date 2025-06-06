'use client';

import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function NotFound() {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#8e44ad] via-[#6c5ce7] to-[#2d3436] px-4 py-12">
      <div className="max-w-3xl w-full bg-white/10 backdrop-blur-md border border-white/20 shadow-[inset_6px_6px_14px_rgba(255,255,255,0.08),_8px_8px_16px_rgba(0,0,0,0.3)] rounded-[2.5rem] p-10 text-white text-center space-y-8 transition-all">
        
        {/* ✅ ภาพใหญ่ขึ้น */}
        <div className="flex justify-center">
          <Image
            src="/page-not-found.svg"
            alt="Not Found"
            width={360} // 🔺 เพิ่มขนาด
            height={360}
            className="rounded-2xl drop-shadow-lg"
            priority
          />
        </div>

        <h1 className="text-6xl font-extrabold tracking-tight">404</h1>
        <p className="text-lg text-white/80">Oops! Page not found.</p>

        <p className="text-sm text-white/60">
          The path <code className="text-pink-300">{pathname}</code> does not exist.
        </p>

        <div className="pt-6">
          <a
            href="/dashboard"
            className="inline-block px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition text-sm font-semibold shadow backdrop-blur"
          >
            ⬅ Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}
