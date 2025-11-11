import { useNavigate } from 'react-router-dom';
import { Rocket, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

const CTA = () => {
    const navigate = useNavigate();

    const features = [
        'Free Forever Access',
        'AI-Powered Learning',
        '500+ Digital Textbooks',
        'Instant Result Checking',
        'Smart Admission Portal',
        '24/7 Support'
    ];

    return (
        <section className="relative py-20 px-5 overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-400 rounded-full blur-3xl animate-pulse delay-500"></div>
                </div>
            </div>

            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
            </div>

            {/* Content */}
            <div className="max-w-5xl mx-auto text-center relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-3 rounded-full mb-8 border border-white/30">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                    <span className="text-white font-semibold">Join 50,000+ Students Today!</span>
                </div>

                {/* Heading */}
                <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                    Ready to Transform Your
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300">
                        Educational Journey?
                    </span>
                </h2>

                {/* Description */}
                <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-light">
                    Get instant access to all premium features, AI-powered tools, and comprehensive learning resources — absolutely free!
                </p>

                {/* Features Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20">
                            <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                            <span className="text-white font-medium text-sm">{feature}</span>
                        </div>
                    ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                    <button
                        onClick={() => navigate('/signup')}
                        className="group relative px-12 py-6 text-xl font-bold bg-white text-indigo-700 rounded-2xl hover:bg-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-hidden min-w-[280px]"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-3">
                            <Rocket className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                            Start Learning Free
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-100 to-orange-100 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </button>

                    <button
                        onClick={() => navigate('/signin')}
                        className="group px-12 py-6 text-xl font-bold bg-white/10 backdrop-blur-md text-white border-2 border-white/50 rounded-2xl hover:bg-white/20 hover:border-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl min-w-[280px]"
                    >
                        <span className="flex items-center justify-center gap-3">
                            Already a Member?
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </span>
                    </button>
                </div>

                {/* Trust Badge */}
                <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-white/80">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium">100% Free</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-300"></div>
                        <span className="text-sm font-medium">No Credit Card Required</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-700"></div>
                        <span className="text-sm font-medium">NCTB Verified Content</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
