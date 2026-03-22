import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedDishes from "@/components/FeaturedDishes";
import Footer from "@/components/Footer";
import { UtensilsCrossed, Clock, Award } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturedDishes />

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold">Why Choose Us</h2>
            <p className="text-muted">What makes Cafe Delight special</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                <UtensilsCrossed className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Fresh Ingredients</h3>
              <p className="text-sm leading-relaxed text-muted">
                We source the finest local and organic ingredients to craft every dish with care and quality.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Quick Service</h3>
              <p className="text-sm leading-relaxed text-muted">
                From order to table in minutes. We value your time without compromising on quality.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Award Winning</h3>
              <p className="text-sm leading-relaxed text-muted">
                Recognized for excellence by food critics and loved by thousands of happy customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
