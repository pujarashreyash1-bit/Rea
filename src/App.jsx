import React, { useLayoutEffect, useRef, useState } from "react";
import Preloader from "./Preloader";
import Navbar from "./components/Navbar";
import gsap from "gsap";
import "./index.css";

export default function App() {
  const [loading, setLoading] = useState(true);

  const logoRef = useRef(null);
  const textRef = useRef(null);

  // Smooth Hero animation (FullLogo + Text)
  useLayoutEffect(() => {
    if (loading) return;

    const tl = gsap.timeline({ delay: 0.15 });

    gsap.set([logoRef.current, textRef.current], {
      opacity: 0,
      y: 40,
    });

    gsap.set(logoRef.current, {
      scale: 0.96,
    });

    gsap.set(textRef.current, {
      scale: 0.98,
    });

    tl.to(logoRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.1,
      ease: "power3.out",
    }).to(
      textRef.current,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.0,
        ease: "power3.out",
      },
      "-=0.65"
    );

    return () => tl.kill();
  }, [loading]);

  return (
    <div className="appLayout">
      <Navbar />

      <div className="siteWrapper">
        {/* HERO SECTION */}
        <section id="home" className="heroSection">
          <div className="heroOverlay" />

          <div className="heroContent">
            {/* Full Logo */}
            <div ref={logoRef} className="heroLogoWrap">
              <img
                src="/fullLogo.png"
                alt="Full Logo"
                className="heroFullLogo"
              />
            </div>

            {/* Text below logo */}
            <div ref={textRef} className="heroTextWrap">
              <h1 className="heroHeading">Welcome to the world of AWA</h1>

              <p className="heroPara">
                Are you an Amdawadi? Then you’re at the right place. Discover
                the vibrant culture, heritage, and innovation of Ahmedabad.
              </p>
            </div>
          </div>
        </section>

        {/* ✅ MARQUEE SECTION (Scrolling Loop) */}
        <section className="marqueeSection">
          <div className="marqueeWrap">
            <div className="marqueeTrack">
              {/* Set 1 */}
              <div className="marqueeItem">
                <span className="marqueeWord">Influencer Marketing</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Social Media</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Brand Collabs</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Content Strategy</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Events</span>
                <span className="marqueeDot"></span>
              </div>

              {/* Set 2 (duplicate for perfect loop) */}
              <div className="marqueeItem">
                <span className="marqueeWord">Influencer Marketing</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Social Media</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Brand Collabs</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Content Strategy</span>
                <span className="marqueeDot"></span>

                <span className="marqueeWord">Events</span>
                <span className="marqueeDot"></span>
              </div>
            </div>
          </div>
        </section>

        {/* OTHER SECTIONS */}
        <section id="about" className="pageSection">
          <h2>About Section</h2>
          <p>About content...</p>
        </section>

        <section id="services" className="pageSection">
          <h2>Services Section</h2>
          <p>Services content...</p>
        </section>

        <section id="contact" className="pageSection">
          <h2>Contact Section</h2>
          <p>Contact content...</p>
        </section>
      </div>

      {loading && <Preloader onComplete={() => setLoading(false)} />}
    </div>
  );
}
