import Header from '@/app/components/Header';
import ProductCard from '@/app/components/ProductCard';
import ContactForm from '@/app/components/ContactForm';

export default function Home() {
  const products = [
    { name: "iPhone 15 Pro", price: "$1199", image: "/ip.jpeg" },
    { name: "iPhone 15", price: "$999", image: "/15.jpg" },
    { name: "iPhone 14", price: "$799", image: "/14.jpg" },
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      <Header />

      {/* Products Section */}
      <section className="p-6">
        <h2 className="text-3xl font-bold mb-6 text-center">Our Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="p-6 bg-white mt-10">
        <ContactForm />
      </section>
    </main>
  );
}
