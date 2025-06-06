'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error("App Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-white bg-gradient-to-br from-[#8e44ad] via-[#6c5ce7] to-[#2d3436]">
      <h1 className="text-5xl font-bold mb-4">Something went wrong 😵</h1>
      <p className="text-lg mb-6 text-white/80">{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-6 py-3 rounded-lg bg-white/10 border border-white/20 backdrop-blur hover:bg-white/20 transition"
      >
        Try again
      </button>
    </div>
  );
}
