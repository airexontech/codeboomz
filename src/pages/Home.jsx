import React from 'react';
import Seo from '../components/Seo';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import Features from '../components/Features';
import Steps from '../components/Steps';
import QuickQuery from '../components/QuickQuery';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <>
    <Seo
      title="Code Boomz | Tech & AI Training Institute in Hyderabad"
      description="Learn Full Stack Development, AI, Data Science, Cloud and Cybersecurity at Code Boomz in Kondapur, Hyderabad. Mentor-led training with real-world projects."
      path="/"
    />
    <main>
      <Hero />
      <Partners />
      <Features />
      <Steps />
      <QuickQuery />
      <Testimonials />
    </main>
    </>
  );
}
