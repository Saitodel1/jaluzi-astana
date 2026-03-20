import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import DiscountBanner from "@/components/DiscountBanner";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Advantages from "@/components/Advantages";
import Payment from "@/components/Payment";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import FloatButtons from "@/components/FloatButtons";

export default function Home() {
  return (
    <main>
      <TopBar />
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <DiscountBanner />
      <Gallery />
      <Reviews />
      <Advantages />
      <Payment />
      <Contacts />
      <Footer />
      <FloatButtons />
    </main>
  );
}
