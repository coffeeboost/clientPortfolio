const testimonials = [
  { text: "After 6 weeks, I regained full mobility in my knee!", name: "Patient A" },
  { text: "Professional, caring, and very knowledgeable.", name: "Patient B" },
];

export default function Testimonials() {
  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">Success Stories</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-lg p-6">
            <p className="italic mb-4">“{t.text}”</p>
            <h4 className="font-bold">- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
