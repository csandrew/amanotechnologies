import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="mx-auto max-w-[800px] px-5 text-center">
        <span className="number">404</span>
        <h1 className="mt-5 text-5xl font-bold">Page not found.</h1>
        <p className="mt-4 text-[#a3adbe]">The requested page does not exist or has moved.</p>
        <Link href="/" className="button-primary mt-8">Return home</Link>
      </div>
    </section>
  );
}
