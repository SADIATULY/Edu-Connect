import {
    GraduationCap,
    Mail,
    Phone,
    MapPin,
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Send
} from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        // Handle newsletter subscription
        alert('Thank you for subscribing to our newsletter!');
    };

    return (
        <footer className="bg-gray-900 text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
                    {/* About EduConnect */}
                    <div className="lg:col-span-2">
                        <a href="/" className="flex items-center gap-2 text-2xl font-bold text-primary mb-4 hover:text-primary-dark transition-colors">
                            <GraduationCap className="w-8 h-8" />
                            <span>EduConnect</span>
                        </a>
                        <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                            Bangladesh&apos;s most comprehensive smart education platform, connecting
                            students from Class 1 to University level with essential educational resources,
                            online admissions, AI learning assistance, and real-time exam results.
                        </p>
                        <div className="flex gap-3 mb-6">
                            <a
                                href="https://facebook.com/educonnect"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a
                                href="https://twitter.com/educonnect"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-sky-500 transition-colors"
                                aria-label="Twitter"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a
                                href="https://instagram.com/educonnect"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href="https://youtube.com/educonnect"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-red-600 transition-colors"
                                aria-label="YouTube"
                            >
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-gray-400 text-sm">
                                <MapPin className="w-4 h-4 text-primary" />
                                <span>Dhaka, Bangladesh</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-400 text-sm">
                                <Mail className="w-4 h-4 text-primary" />
                                <a href="mailto:support@educonnect.bd" className="hover:text-primary transition-colors">
                                    support@educonnect.bd
                                </a>
                            </div>
                            <div className="flex items-center gap-3 text-gray-400 text-sm">
                                <Phone className="w-4 h-4 text-primary" />
                                <a href="tel:+8801712345678" className="hover:text-primary transition-colors">
                                    +880 1712-345678
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="/textbooks" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                                    Digital Textbooks
                                </a>
                            </li>
                            <li>
                                <a href="/results" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                                    Results Checking
                                </a>
                            </li>
                            <li>
                                <a href="/admission-hub" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                                    Online Admissions
                                </a>
                            </li>
                            <li>
                                <a href="/news" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                                    News & Deadlines
                                </a>
                            </li>
                            <li>
                                <a href="/user/dashboard" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                                    Student Dashboard
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/help" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                    Help Center
                                </a>
                            </li>
                            <li>
                                <a href="/faqs" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                    FAQs
                                </a>
                            </li>
                            <li>
                                <a href="/contact" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="/about" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a href="/careers" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                    Careers
                                </a>
                            </li>
                            <li>
                                <a href="/blog" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                    Blog
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">Newsletter</h3>
                        <p className="text-gray-400 mb-4 text-sm">
                            Subscribe to get updates on educational news, admission deadlines, and scholarships.
                        </p>
                        <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                required
                                className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-primary transition-colors text-sm"
                            />
                            <button
                                type="submit"
                                className="w-full px-4 py-2 bg-primary rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 font-semibold text-sm"
                            >
                                <Send className="w-4 h-4" />
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-gray-400 text-sm text-center md:text-left">
                            © {currentYear} EduConnect. All rights reserved. Made with ❤️ in Bangladesh.
                        </div>
                        <div className="flex flex-wrap justify-center gap-6">
                            <a href="/privacy" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                Privacy Policy
                            </a>
                            <a href="/terms" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                Terms of Service
                            </a>
                            <a href="/cookies" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                Cookie Policy
                            </a>
                            <a href="/sitemap" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                Sitemap
                            </a>
                            <a href="/accessibility" className="text-gray-400 hover:text-primary transition-colors text-sm">
                                Accessibility
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;