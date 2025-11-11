import Hero from '../components/common/Hero';
import Features from '../components/common/Features';
import Testimonials from '../components/common/Testimonials';
import Footer from '../components/common/Footer';

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
            <Hero />
            <Features />
            <Testimonials />
            <Footer />
        </div>
    );
};

export default Home;