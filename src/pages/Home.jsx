import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import Announcements from "../components/Announcements";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Announcements />
        <CallToAction />
      </main>

      <Footer />
    </>
  );
}

export default Home;