export function BranchesHeroSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black-secondary to-black-primary" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="text-sm text-gold font-medium mb-3 uppercase tracking-wider">
          Branches
        </div>

        <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
          Our Academy Locations
        </h1>

        <p className="text-lg text-gray-400">
          Three convenient branches across Chennai. Find the one nearest to you.
        </p>
      </div>
    </section>
  );
}