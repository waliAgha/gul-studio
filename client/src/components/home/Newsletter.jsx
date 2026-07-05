function Newsletter() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[#f8f7f5]">
      <div className="max-w-3xl mx-auto text-center px-4 sm:px-6">
        <p className="uppercase tracking-[0.25em] sm:tracking-[0.35em] text-xs sm:text-sm text-[#B08D57]">
          Stay Updated
        </p>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mt-3 sm:mt-4">
          Join Our Community
        </h2>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-600 leading-6 sm:leading-8">
          Subscribe to receive exclusive launches, styling inspiration, and
          members-only offers.
        </p>

        <form className="mt-6 sm:mt-10 flex flex-col md:flex-row gap-3 sm:gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 border border-gray-300 px-5 py-3 sm:px-6 sm:py-4 text-sm sm:text-base outline-none focus:border-black"
          />

          <button className="bg-black text-white px-8 sm:px-10 py-3 sm:py-0 uppercase tracking-[0.2em] sm:tracking-[0.25em] text-sm hover:bg-neutral-800 transition">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
