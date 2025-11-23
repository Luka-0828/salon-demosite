export default function MenuPage() {
  const items = [
    { name: "Luxury Cut", price: "$80" },
    { name: "Gloss Color", price: "$150" },
    { name: "Foil Highlights", price: "$200" },
    { name: "Keratin Treatment", price: "$250" },
  ];

  return (
    <section className="space-y-10">
      <h1 className="title text-4xl font-bold text-[#C9A86A]">Pricing Menu</h1>

      <ul className="divide-y divide-[#2A2927]">
        {items.map((item, i) => (
          <li key={i} className="flex justify-between py-4 text-base">
            <span className="title">{item.name}</span>
            <span className="text-[#C9A86A]">{item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}