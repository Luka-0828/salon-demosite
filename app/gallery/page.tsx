const gallery = [
  "https://images.pexels.com/photos/3993440/pexels-photo-3993440.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/3993441/pexels-photo-3993441.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/3993442/pexels-photo-3993442.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/3993443/pexels-photo-3993443.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/3993444/pexels-photo-3993444.jpeg?auto=compress&cs=tinysrgb&w=900",
];

export default function GalleryPage() {
  return (
    <section className="space-y-10">
      <h1 className="title text-4xl font-bold text-[#C9A86A]">Gallery</h1>

      <div className="grid md:grid-cols-3 gap-5">
        {gallery.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Salon"
            className="rounded-xl object-cover w-full h-48 shadow-lg"
          />
        ))}
      </div>
    </section>
  );
}