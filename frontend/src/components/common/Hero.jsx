import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Hero = () => {
    const navigate = useNavigate();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section className="relative py-20 px-5 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 dark:from-blue-900 dark:via-indigo-900 dark:to-purple-900 text-white min-h-[700px] flex items-center overflow-hidden transition-colors">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Gradient Orbs */}
                <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-500"></div>

                {/* Floating Educational Elements */}
                <div className="absolute top-32 left-[12%] animate-float opacity-30">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                        <i className="fas fa-graduation-cap text-5xl text-yellow-300"></i>
                    </div>
                </div>
                <div className="absolute top-48 right-[18%] animate-float delay-300 opacity-30">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                        <i className="fas fa-book-open text-4xl text-blue-300"></i>
                    </div>
                </div>
                <div className="absolute bottom-40 left-[15%] animate-float delay-700 opacity-30">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                        <i className="fas fa-flask text-4xl text-pink-300"></i>
                    </div>
                </div>
                <div className="absolute bottom-32 right-[20%] animate-float delay-1000 opacity-30">
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                        <i className="fas fa-calculator text-5xl text-purple-300"></i>
                    </div>
                </div>

                {/* Animated Dots Pattern */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <div className="absolute top-20 left-40 w-2 h-2 bg-white rounded-full animate-pulse delay-300"></div>
                    <div className="absolute top-40 left-20 w-2 h-2 bg-white rounded-full animate-pulse delay-700"></div>
                    <div className="absolute bottom-20 right-40 w-2 h-2 bg-white rounded-full animate-pulse delay-500"></div>
                    <div className="absolute bottom-40 right-20 w-2 h-2 bg-white rounded-full animate-pulse delay-1000"></div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Left Content */}
                <div className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'} max-w-4xl mx-auto text-center`}>
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-md px-5 py-3 rounded-full mb-6 border border-green-400/30 shadow-lg">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-lg"></span>
                        </span>
                        <span className="text-sm font-semibold flex items-center gap-2">
                            <i className="fas fa-fire text-orange-400"></i>
                            50,000+ Students Learning Daily
                        </span>
                    </div>

                    <h1 className="text-6xl lg:text-7xl font-black mb-6 leading-tight">
                        Welcome to{' '}
                        <span className="relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 drop-shadow-2xl animate-gradient-x">
                                EduConnect
                            </span>
                            <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 4C50 4 50 0 100 0C150 0 150 4 200 4C150 4 150 8 100 8C50 8 50 4 0 4Z" fill="url(#gradient)" />
                                <defs>
                                    <linearGradient id="gradient" x1="0" y1="0" x2="200" y2="0">
                                        <stop offset="0%" stopColor="#FCD34D" />
                                        <stop offset="100%" stopColor="#F59E0B" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </span>
                    </h1>

                    <h2 className="text-3xl lg:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                        Your Smart Education Service Platform
                    </h2>

                    <p className="text-xl leading-relaxed mb-10 text-white/90 font-light">
                        Empowering <span className="font-bold text-yellow-300">Bangladeshi students</span> from Class 1 to University level with
                        <span className="font-semibold text-cyan-300"> AI-powered tools</span>, digital textbooks, and seamless admission processes.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex gap-4 mb-12 flex-wrap justify-center">
                        <button
                            className="group relative px-10 py-5 text-lg font-bold bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-gray-900 rounded-2xl hover:from-yellow-300 hover:via-amber-300 hover:to-orange-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-yellow-400/50 overflow-hidden"
                            onClick={() => navigate('/signup')}
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                <i className="fas fa-rocket text-xl"></i>
                                Get Started Free
                                <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </button>
                        <button
                            className="group px-10 py-5 text-lg font-bold bg-white/10 backdrop-blur-md text-white border-2 border-white/40 rounded-2xl hover:bg-white hover:text-indigo-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            onClick={() => navigate('/signin')}
                        >
                            <span className="flex items-center gap-3">
                                <i className="fas fa-sign-in-alt"></i>
                                Sign In
                                <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                            </span>
                        </button>
                    </div>

                    {/* Stats Section */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center shadow-lg">
                                    <i className="fas fa-users text-2xl text-white"></i>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <strong className="text-3xl font-extrabold bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">50,000+</strong>
                                <span className="text-sm text-white/90 font-medium mt-1">Active Students</span>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-xl flex items-center justify-center shadow-lg">
                                    <i className="fas fa-book text-2xl text-white"></i>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <strong className="text-3xl font-extrabold bg-gradient-to-r from-blue-200 to-blue-400 bg-clip-text text-transparent">100%</strong>
                                <span className="text-sm text-white/90 font-medium mt-1">NCTB Verified</span>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-400 rounded-xl flex items-center justify-center shadow-lg">
                                    <i className="fas fa-star text-2xl text-white"></i>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <strong className="text-3xl font-extrabold bg-gradient-to-r from-pink-200 to-purple-400 bg-clip-text text-transparent">Free</strong>
                                <span className="text-sm text-white/90 font-medium mt-1">Access Forever</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave Decoration */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
                    <path fill="#ffffff" fillOpacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
