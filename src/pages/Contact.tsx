import ContactHero from "../components/contact/ContactHero"
import ContactDetails from "../components/contact/ContactDetails"
import ContactForm from "../components/contact/ContactForm"

function Contact() {
  return (
    <main>
      <ContactHero />

      <section className="bg-[var(--color-surface)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <ContactDetails />
          <ContactForm />
        </div>
      </section>
    </main>
  )
}

export default Contact