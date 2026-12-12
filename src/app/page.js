import CategorySection from '@/components/home/CategorySection'
import Contact from '@/components/home/Contact'
import Faq from '@/components/home/Faq'
import FeatureSection from '@/components/home/FeatureSection'
import FootwearTypeSection from '@/components/home/FootwearTypeSection'
import HeroSection from '@/components/home/HeroSection'
import NewArrivals from '@/components/home/NewArrivals'
import Offer from '@/components/home/Offer'
import Testimonials from '@/components/home/Testimonials'
import React from 'react'

function page() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FootwearTypeSection />
      <FeatureSection />
      <NewArrivals />
      <Faq />
      <Testimonials />
      <Contact />
      <Offer />
    </>
  )
}

export default page
