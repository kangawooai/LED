import GlobalSchema from "@/components/GlobalSchema";
import BookACall from "@/sections/book-a-call";
import Cta from "@/sections/cta";
import Features from "@/sections/features";
import Hero from "@/sections/hero";
import Process from "@/sections/industries";
import Resources from "@/sections/resources";
import Reviews from "@/sections/reviews";
import Stats from "@/sections/stats";

const HomePage = () => {
  return (
    <div>
      <GlobalSchema />
      <Hero />
      <Stats />
      <BookACall />
      <Features />
      <Process />
      <Reviews />
      <Resources />
      <Cta />
    </div>
  );
};

export default HomePage;
