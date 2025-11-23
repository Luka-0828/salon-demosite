export default function Home() {
  return (
    <div className="space-y-16">
      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="title text-5xl font-bold leading-tight">
            Dark Elegance,
            <br />
            Golden Beauty.
          </h1>
          <p className="text-[#8A8177] leading-relaxed text-base max-w-md">
            A premium salon experience where precision meets luxury.
            Minimalist atmosphere. Golden touches. Perfect finish.
          </p>
          <a
            href="/services"
            className="inline-block px-7 py-3 bg-[#C9A86A] text-black rounded-full title text-lg font-semibold hover:opacity-90 transition"
          >
            View Services →
          </a>
        </div>

        <img
          src="https://images.pexels.com/photos/34865582/pexels-photo-34865582.jpeg"
          alt="Luxury salon"
          className="rounded-3xl shadow-xl object-cover w-full h-80 md:h-96"
        />
      </section>

      {/* STATEMENT */}
      <section className="space-y-6">
        <h2 className="title text-3xl font-semibold">Our Philosophy</h2>
        <p className="text-[#A9A29B] max-w-2xl leading-relaxed">
          Salon Luxe embodies sophistication with a dark refined aesthetic.
          Every detail is crafted to elevate your natural beauty through timeless techniques.
        </p>
      </section>
    </div>
  );
}