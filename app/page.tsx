import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import FeatureSection from "@/components/FeatureSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBar />
      <FeatureSection />

      {/* Call to action stripe (often seen on such sites) */}
      <section className="bg-rose-700 py-12 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to start your Career in Cybersecurity?</h2>
          <p className="mb-8 text-rose-100 max-w-2xl mx-auto">
            Join the thousands of students who have transformed their careers with M Cyber Academy.
          </p>
          <button className="bg-white text-rose-700 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
            Get Started Now
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
