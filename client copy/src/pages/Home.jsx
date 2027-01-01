
import HeroSection from './../components/Home/HeroSection.jsx';
import CTASection from './../components/Home/CTASection.jsx';
import FeatureSection from './../components/Home/FeatureSection.jsx';
import BenefitSection from './../components/Home/BenefitSection.jsx';



const Home = () => {
    return(
        <div className='min-h-screen bg-white'>
                 <HeroSection/>
                 <FeatureSection/>
                 <BenefitSection/>
                 <CTASection/>
        </div>
    )

}


export default Home;