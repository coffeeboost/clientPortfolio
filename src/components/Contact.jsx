export default function Contact() {
  return (
    <section id="contact" className="py-20 max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Get In Touch</h2>
      <p className="mb-6">Ready to start your recovery journey? Contact me today.</p>
      <div className="space-y-4">
        <p>📧 yourname@email.com</p>
        <p>📞 (123) 456-7890</p>
        <p>📍 Toronto, ON</p>
        <a href="mailto:yourname@email.com" className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-blue-700">
          Book an Appointment
        </a>
      </div>
    </section>
  );
}
