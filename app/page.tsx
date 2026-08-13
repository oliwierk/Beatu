import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import BookingForm from "@/components/BookingForm";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Marquee />
      <Services />
      <About />
      <Gallery />
      <Reviews />
      <BookingForm />
      <Contact />
    </>
  );
}
