export function ContactHeroSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black-secondary to-black-primary" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
          Contact Us
        </div>

        <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
          Get In Touch
        </h1>

        <p className="text-lg text-gray-400">
          Have questions? We're here to help. Reach out and start your journey
          today.
        </p>
      </div>
    </section>
  );
}