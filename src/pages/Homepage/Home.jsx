import React from "react";
import Header from "../components/Header";
import Hero from "./Hero";
import HomeSecOne from "./HomeSecOne";
import image from "../../images/silver-it.png";
import HomeSecTwo from "./HomeSecTwo";
import image2 from "../../images/silver-it3.png";
import HomeSecThree from "./HomeSecThree";
import HomeSecFour from "./HomeSecFour";
import HomeSecFive from "./HomeSecFive";
import HomeSecSix from "./HomeSecSix";
import HomeSecSeven from "./HomeSecSeven";
import HomeSecEight from "./HomeSecEight";
import LastSec from "./LastSec";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <HomeSecOne
        head="IT Consulting"
        text="At Silvershell Integrated Consulting, we provide expert IT consulting to help businesses optimise operations, drive digital transformation, and embrace emerging technologies. Our solutions are tailored to meet your unique needs, enabling sustainable growth and operational excellence."
        image={image}
      />
      <HomeSecTwo />
      <HomeSecOne
        head="Engineering Operations"
        text="Our Engineering Operations team is dedicated to delivering innovative solutions that drive efficiency, sustainability, and technological advancement. We help organisations tackle today’s challenges while preparing for tomorrow’s opportunities, ensuring long-term success and growth."
        image={image2}
      />
      <HomeSecThree />
      <HomeSecFour />
      <HomeSecFive />
      <HomeSecSix />
      <HomeSecSeven />
      <HomeSecEight />
      <LastSec />
      <Footer />
    </>
  );
};

export default Home;
