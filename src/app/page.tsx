import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Courts from "@/components/Courts";
import Programs from "@/components/Programs";
import Coaches from "@/components/Coaches";
import Membership from "@/components/Membership";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Courts />
        <Programs />
        <Coaches />
        <Membership />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
