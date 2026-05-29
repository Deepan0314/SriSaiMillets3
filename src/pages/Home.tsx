import React from 'react';
import { Hero } from '../components/Hero';
import { Categories } from '../components/Categories';
import { Products } from '../components/Products';
import { DiscountBanner } from '../components/DiscountBanner';
import { About } from '../components/About';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';
export function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Products />
      <DiscountBanner />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </>);

}