function Newsletter() {
  return (
    <section className="py-28 bg-[#f8f7f5]">
      <div className="max-w-3xl mx-auto text-center px-6">
        <p className="uppercase tracking-[0.35em] text-sm text-[#B08D57]">
          Stay Updated
        </p>

        <h2 className="text-5xl font-light mt-4">Join Our Community</h2>

        <p className="mt-6 text-gray-600 leading-8">
          Subscribe to receive exclusive launches, styling inspiration, and
          members-only offers.
        </p>

        <form className="mt-10 flex flex-col md:flex-row gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 border border-gray-300 px-6 py-4 outline-none focus:border-black"
          />

          <button className="bg-black text-white px-10 uppercase tracking-[0.25em] hover:bg-neutral-800 transition">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
