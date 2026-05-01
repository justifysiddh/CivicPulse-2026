import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="relative">
        <div className="absolute inset-0 bg-election/30 blur-2xl rounded-full animate-pulse"></div>
        <Loader2 className="h-12 w-12 text-election animate-spin relative z-10" />
      </div>
      <p className="mt-6 text-sm font-mono tracking-widest text-blue-400 animate-pulse">INITIALIZING SYSTEMS...</p>
    </div>
  );
}
