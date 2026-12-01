import type { FormEvent } from "react"

function ContactForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    alert("Enquiry submitted successfully!")
  }

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 sm:p-10">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-gold)]">
          Enquiry Form
        </span>

        <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Send Us A Message
        </h2>

        <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
          Fill in your details and tell us how we can help.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-white"
          >
            Full Name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Enter your name"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-gold)]"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-white"
          >
            Phone Number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="Enter your phone number"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-gold)]"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-white"
          >
            Email Address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-gold)]"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-white"
          >
            Message
          </label>

          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="How can we help?"
            className="w-full resize-none rounded-lg border border-[var(--color-border)] bg-[var(--color-black)] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-gold)]"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[var(--color-gold)] px-6 py-3.5 text-sm font-semibold text-[var(--color-black)] transition-all duration-300 hover:opacity-90"
        >
          Send Enquiry
        </button>
      </form>
    </div>
  )
}

export default ContactForm