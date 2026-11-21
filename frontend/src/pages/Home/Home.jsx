import Navbar from "../../components/common/Navbar/Navbar";

import HeroSection from "../../components/home/HeroSection/HeroSection";
import FeaturesSection from "../../components/home/FeaturesSection/FeaturesSection";
import HowItWorksSection from "../../components/home/HowItWorksSection/HowItWorksSection";
import AboutSection from "../../components/home/AboutSection/AboutSection";
import ContactSection from "../../components/home/ContactSection/ContactSection";
import Footer from "../../components/home/Footer/Footer";

import "./Home.css";

const Home = () => {
  return (
    <main className="home-page">
      <Navbar />

      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <AboutSection />
      <ContactSection />

      <Footer />
    </main>
  );
};

export default Home;
