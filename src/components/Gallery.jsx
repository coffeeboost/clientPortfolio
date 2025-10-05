const gallery = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-10">Gallery</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {gallery.map((img, i) => (
            <img key={i} src={img} alt={`Gallery ${i+1}`} className="rounded-2xl shadow-md object-cover"/>
          ))}
        </div>
      </div>
    </section>
  );
}
