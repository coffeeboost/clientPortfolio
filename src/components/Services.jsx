const services = [
  { title: "Sports Physiotherapy", img: "/images/sports.jpg", desc: "Helping athletes recover & perform at their best." },
  { title: "Post-Surgery Rehab", img: "/images/surgery.jpg", desc: "Guided recovery plans to regain strength and mobility." },
  { title: "Chronic Pain Relief", img: "/images/pain.jpg", desc: "Long-term strategies to manage pain effectively." },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md overflow-hidden">
              <img src={s.img} alt={s.title} className="h-48 w-full object-cover"/>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
