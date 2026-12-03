import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorNotice({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#263449] bg-[#131F32] p-5 sm:flex-row sm:items-center"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
        <div>
          <p className="text-sm font-medium text-[#F8FAFC]">
            Unable to load dynamic data
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">{message}</p>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#263449] bg-[#101827] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#4F8CFF]/60"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}
