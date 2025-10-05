export default function Hero() {
  return (
    <section
      className="h-screen flex flex-col justify-center items-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      <div className="bg-black/50 p-6 rounded-lg text-white">
        <h2 className="text-4xl font-bold mb-4">Helping You Move Better</h2>
        <p className="text-lg mb-6">Personalized physiotherapy to restore strength, mobility & confidence.</p>
        <a href="#contact" className="bg-blue-600 px-6 py-3 rounded-xl shadow-lg hover:bg-blue-700">
          Book a Consultation
        </a>
      </div>
    </section>
  );
}
