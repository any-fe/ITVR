import { useEffect } from 'react';
import Header from '../../components/header'
import Hero from '../Home/sections/hero'
import SecondSection from '../Home/sections/SecondSection'
import ThirdSection from '../Home/sections/ThirdSection'
import FiveSection from '../Home/sections/FiveSection'
import Footer from '../../components/Footer'
const index = () => {

  useEffect(() => {
    document.title = 'IT - VR Texnologiya'
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <SecondSection />
      <ThirdSection />
      <FiveSection />
      <Footer />
    </>
  );
};

export default index;