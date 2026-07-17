import AnnouncementBar from "../components/AnnouncementBar/AnnouncementBar";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import FeaturedCourses from "../components/FeaturedCourses/FeaturedCourses";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../components/Testimonials/Testimonials";
import HiringPartners from "../components/HiringPartners/HiringPartners";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <Stats />
      <FeaturedCourses />
      <WhyChooseUs />
      <Testimonials />
      <HiringPartners />
      <Newsletter />
      <Footer />
    </>
  );
}

export default Home;