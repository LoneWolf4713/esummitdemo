import Navbar from "./components/Navbar";
import HeroSection from "./sections/HeroSection";

import logo from "/iiitd.png"; 


export default function LandingPage(){
return (

    <main className="relative w-full h-screen bg-black">
      
      <div className="landing-page-bg" />

      <Navbar />
      <HeroSection />

      <div className="absolute bottom-10 w-full flex justify-center z-20">
        <img src={logo} alt="iiitd logo" className="h-12 opacity-80" />
      </div>
      
    </main>

)
}