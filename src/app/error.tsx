"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="mx-auto max-w-[800px] px-5 text-center">
        <h1 className="text-4xl font-bold">We could not load this page.</h1>
        <p className="mt-4 text-[#a3adbe]">Please try again or return to the homepage.</p>
        <button type="button" className="button-primary mt-8" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}
