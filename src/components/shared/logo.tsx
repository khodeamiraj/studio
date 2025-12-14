import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-lg font-bold text-primary-foreground", className)}>
      <svg
        className="h-8 w-8 text-accent"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
        <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        <path d="M12 2v2" />
        <path d="M12 22v-2" />
        <path d="m17 20.66-1-1.73" />
        <path d="m11 4.08-1 1.73" />
        <path d="m7 20.66 1-1.73" />
        <path d="m13 4.08 1 1.73" />
        <path d="M4 12H2" />
        <path d="M22 12h-2" />
        <path d="m6.34 17-1.73 1" />
        <path d="m19.39 8.08-1.73-1" />
        <path d="m6.34 7 1.73 1" />
        <path d="m19.39 15.92 1.73 1" />
      </svg>
      <span className="font-headline">AutoPartHub</span>
    </div>
  );
}
