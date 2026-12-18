import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Coaches from '../components/Coaches.jsx';
import Timetable from '../components/Timetable.jsx';
import Gallery from '../components/Gallery.jsx';
import Crew from '../components/Crew.jsx';
import Enquiry from '../components/Enquiry.jsx';
import Booking from '../components/Booking.jsx';
import { scrollToId } from '../utils.js';

export default function Home() {
  const { state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) scrollToId(state.scrollTo);
  }, [state]);

  return (
    <>
      <Hero />
      <About />
      <Coaches />
      <Timetable />
      <Gallery />
      <Crew />
      <Enquiry />
      <Booking />
    </>
  );
}
