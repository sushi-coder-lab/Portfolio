import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[calc(100vh-140px)] items-center justify-center bg-[#080D18] px-5 py-20">
      <div className="max-w-md rounded-2xl border border-[#263449] bg-[#131F32] p-8 text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#38BDF8]">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#F8FAFC]">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-[#94A3B8]">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#4F8CFF] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:bg-[#3b7bf5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
