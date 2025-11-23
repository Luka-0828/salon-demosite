export default function ServicesPage() {
  return (
    <section className="space-y-12">
      <h1 className="title text-4xl font-bold text-[#C9A86A]">Services</h1>

      <div className="grid md:grid-cols-3 gap-10">
        {[
          { title: "Cut & Styling", desc: "Precision cuts with modern shaping." },
          { title: "Color & Highlights", desc: "Luxury pigments with seamless blending." },
          { title: "Treatment", desc: "Deep repair rituals & hair spa care." },
        ].map((s, i) => (
          <div
            key={i}
            className="bg-[#1A1A1A] p-8 rounded-2xl border border-[#2A2927] shadow-md"
          >
            <h3 className="title text-xl text-[#C9A86A] mb-2">{s.title}</h3>
            <p className="text-sm text-[#B8B3A9]">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}