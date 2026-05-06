const Hero = () => {
  return (
    <section className="bg-stone-50 px-6 py-24 text-center">
      {/* Badge */}
      <span className="inline-block bg-stone-200 text-stone-600 text-xs font-medium uppercase tracking-widest px-4 py-1.5 rounded-full mb-7">
        ✦ Making Tasks Easier
      </span>

      {/* Headline */}
      <h1 className="font-serif text-5xl font-semibold text-stone-900 leading-tight max-w-2xl mx-auto mb-5">
        Workflow Management{" "}
        <em className="italic text-amber-800">actually</em> Human Resources
      </h1>

      {/* Subtext */}
      <p className="text-stone-500 text-base leading-relaxed max-w-md mx-auto mb-9">
        A design system and component library that helps teams ship beautiful
        interfaces faster — without the usual chaos.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button className="bg-stone-900 text-stone-50 text-sm font-medium px-7 py-3 rounded-lg hover:bg-stone-800 transition-colors">
          Get started free
        </button>
        <button className="border border-stone-300 text-stone-800 text-sm font-medium px-7 py-3 rounded-lg hover:bg-stone-100 transition-colors">
          View the docs →
        </button>
      </div>

      {/* Trust line */}
      <div className="mt-12 flex flex-wrap gap-6 justify-center items-center text-xs text-stone-400">
        <span>No credit card required</span>
        <span className="w-1 h-1 rounded-full bg-stone-300" />
        <span>Free forever plan</span>
        <span className="w-1 h-1 rounded-full bg-stone-300" />
        <span>Cancel anytime</span>
      </div>
    </section>
  );
};

export default Hero;