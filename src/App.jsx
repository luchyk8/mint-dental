import { useCallback, useState } from "react";

import Preloader from "./sections/Preloader.jsx";
import CursorGlow from "./sections/CursorGlow.jsx";
import ProgressBar from "./sections/ProgressBar.jsx";
import Navbar from "./sections/Navbar.jsx";
import Hero from "./sections/Hero.jsx";
import Ticker from "./sections/Ticker.jsx";
import Manifesto from "./sections/Manifesto.jsx";
import StudioGallery from "./sections/StudioGallery.jsx";
import DoctorSpotlight from "./sections/DoctorSpotlight.jsx";
import Treatments from "./sections/Treatments.jsx";
import SmileSlider from "./sections/SmileSlider.jsx";
import Technology from "./sections/Technology.jsx";
import Journey from "./sections/Journey.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import Pricing from "./sections/Pricing.jsx";
import FAQ from "./sections/FAQ.jsx";
import BookingWidget from "./sections/BookingWidget.jsx";
import Footer from "./sections/Footer.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  return (
    <>
      {loading && <Preloader onDone={finishLoading} />}
      <CursorGlow />
      <ProgressBar />
      <Navbar />
      <a href="#top" className="skip-link">Skip to content</a>
      <main>
        <Hero />
        <Ticker />
        <Manifesto />
        <StudioGallery />
        <DoctorSpotlight />
        <Treatments />
        <SmileSlider />
        <Technology />
        <Journey />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <BookingWidget />
    </>
  );
}
