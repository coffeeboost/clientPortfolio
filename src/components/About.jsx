export default function About() {
  return (
    <section id="about" className="py-20 max-w-6xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <img src="/images/about.jpg" alt="About physiotherapist" className="rounded-2xl shadow-lg"/>
        <div>
          <h2 className="text-3xl font-bold mb-4 text-blue-600">About Me</h2>
          <p className="text-lg mb-4">
            Hi, I’m <strong>[Your Name]</strong>, a licensed physiotherapist with expertise in injury recovery, sports rehabilitation, and chronic pain management.
          </p>
          <p>
            My mission is to provide evidence-based, personalized care to help my patients live active, pain-free lives.
          </p>
        </div>
      </div>
    </section>
  );
}
