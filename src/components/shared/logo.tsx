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
        <path d="M12 20v-4" />
        <path d="M12 8V4" />
        <path d="m20 12-4 0" />
        <path d="M8 12H4" />
        <path d="m18.36 18.36-2.83-2.83" />
        <path d="m8.49 8.49-2.83-2.83" />
        <path d="m18.36 5.64-2.83 2.83" />
        <path d="m8.49 15.51-2.83 2.83" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <span className="font-headline">AutoPartHub</span>
    </div>
  );
}
