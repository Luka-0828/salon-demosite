export default function ContactPage() {
  return (
    <section className="space-y-10 max-w-lg mx-auto">
      <h1 className="title text-4xl font-bold text-[#C9A86A]">Contact</h1>

      <form
        action="https://formspree.io/f/mzzonakg"
        method="POST"
        className="bg-[#1A1A1A] border border-[#2A2927] p-8 rounded-2xl shadow-md space-y-5"
      >
        <div>
          <label className="block mb-1 text-sm title text-[#C9A86A]">Name</label>
          <input className="w-full bg-black border border-[#2A2927] text-white rounded-lg px-4 py-3" name="name" required />
        </div>

        <div>
          <label className="block mb-1 text-sm title text-[#C9A86A]">Email</label>
          <input className="w-full bg-black border border-[#2A2927] text-white rounded-lg px-4 py-3" type="email" name="email" required />
        </div>

        <div>
          <label className="block mb-1 text-sm title text-[#C9A86A]">Message</label>
          <textarea className="w-full bg-black border border-[#2A2927] text-white rounded-lg px-4 py-3" rows={5} name="message" required />
        </div>

        <button className="w-full bg-[#C9A86A] text-black title py-3 rounded-lg font-semibold hover:opacity-90 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}