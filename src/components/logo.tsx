import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-primary-foreground"
        >
          <path d="M2 7v10" />
          <path d="M6 7v10" />
          <path d="M12 7v10" />
          <path d="M18 7v10" />
          <path d="M22 7v10" />
          <path d="M2 12h20" />
        </svg>
      </div>
      <span className="text-xl font-bold text-foreground">UMKM Track</span>
    </Link>
  );
}
