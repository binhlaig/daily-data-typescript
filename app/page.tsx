import Experience from "@/components/home/Experience /Experience ";
import FeatureCards from "@/components/home/FeatureCards";
import Footer from "@/components/home/Footer";
import LogoShowcase from "@/components/home/LogoIcon";
import Hero from "@/components/home/navbar/Hero/hero";
import { NavbarDemo } from "@/components/home/navbar/navbar";
import ShowcaseSection from "@/components/home/ShowcaseSection";
import TechStack from "@/components/home/TechStack/TechStack";
import Testimonials from "@/components/home/Testimonials/Testimonials";


import React from "react";

const page = () => {
  return (
    <div>
      <NavbarDemo />
      <Hero />
      <ShowcaseSection />
      {/* <LogoShowcase/> */}
      <FeatureCards />
      <Experience />
      <TechStack/>
      <Testimonials/>
      <Footer/>
    </div>
  );
};

export default page;
