import React from 'react'
import HeroSection from '../components/Home/HeroSection.jsx'
import FeatureSection from '../components/Home/FeatureSection.jsx'
import BenefitsSection from '../components/Home/BenefitSection.jsx'
import CTASection from '../components/Home/CTASection.jsx'

const Home = () => {
  return (
    <div className='min-h-screen bg-white'>
        <HeroSection/>
        <FeatureSection/>
        <BenefitsSection/>
        <CTASection/>
    </div>
  )
}

export default Home