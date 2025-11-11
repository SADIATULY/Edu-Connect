import Footer from '../components/common/Footer';
import Textbooks from '../components/user/Textbooks';

const TextbooksPage = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Textbooks />
            <Footer />
        </div>
    );
};

export default TextbooksPage;
