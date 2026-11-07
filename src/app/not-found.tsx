import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-taxi">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-32 lg:px-8">
        <p className="font-display text-[clamp(6rem,22vw,16rem)] font-extrabold leading-[0.8]">404</p>
        <h1 className="mt-8 text-[clamp(2rem,5vw,3.5rem)] font-extrabold">That page isn’t here.</h1>
        <p className="mt-4 max-w-lg text-lg">The link may be old or mistyped, or the problem was removed.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/problems" className="btn btn-ink">Browse problems</Link>
          <Link href="/" className="btn btn-line">Go to home</Link>
        </div>
      </div>
    </div>
  );
}
