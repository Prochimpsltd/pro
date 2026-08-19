import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-container mx-auto px-4 py-24 text-center">
      <p className="text-6xl font-extrabold brand-text-gradient">404</p>
      <h1 className="text-2xl font-bold text-brand-ink mt-4">Page not found</h1>
      <p className="text-brand-muted mt-2">The page you’re looking for doesn’t exist or has moved.</p>
      <Link href="/" className="inline-block mt-6 brand-gradient text-white font-semibold px-6 py-3 rounded-full">
        Back to home
      </Link>
    </div>
  );
}
