export const metadata = {
  title: "Contact | Source Archive",
};

export default function ContactPage() {
  return (
    <div className="py-10 sm:py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Contact
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          Have a question about a listing, shipping, or sourcing? Send a note
          and I’ll get back to you soon.
        </p>
      </header>

      <section className="mt-10 max-w-xl">
        <form
          action="https://formspree.io/f/YOUR_FORMSPREE_ID"
          method="POST"
          className="rounded-3xl border border-line bg-white/40 p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-5">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-ink">Name</span>
              <input
                name="name"
                required
                className="h-11 rounded-2xl border border-line bg-white/60 px-4 text-sm text-ink placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
                placeholder="Your name"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-ink">Email</span>
              <input
                type="email"
                name="email"
                required
                className="h-11 rounded-2xl border border-line bg-white/60 px-4 text-sm text-ink placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
                placeholder="you@example.com"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-ink">Message</span>
              <textarea
                name="message"
                required
                rows={6}
                className="rounded-2xl border border-line bg-white/60 px-4 py-3 text-sm text-ink placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
                placeholder="What can I help with?"
              />
            </label>

            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-cream shadow-sm transition hover:bg-ink-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
            >
              Send Inquiry
            </button>

            <p className="text-xs leading-5 text-muted">
              Form submissions are handled via Formspree. Replace{" "}
              <span className="font-mono">YOUR_FORMSPREE_ID</span> with your
              endpoint.
            </p>
          </div>
        </form>
      </section>
    </div>
  );
}

