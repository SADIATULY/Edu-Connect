import { UserPlus, BookOpen, GraduationCap, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            icon: UserPlus,
            number: '01',
            title: 'Create Your Account',
            description: 'Sign up in seconds with your email or social media. No credit card required, completely free forever.',
            color: 'from-blue-500 to-indigo-600',
            iconBg: 'from-blue-400 to-blue-600'
        },
        {
            icon: BookOpen,
            number: '02',
            title: 'Access Learning Resources',
            description: 'Explore 500+ NCTB textbooks, AI-powered study tools, and personalized learning materials instantly.',
            color: 'from-purple-500 to-pink-600',
            iconBg: 'from-purple-400 to-purple-600'
        },
        {
            icon: GraduationCap,
            number: '03',
            title: 'Apply to Universities',
            description: 'Use our smart admission hub to apply to 200+ institutions with automated form filling and tracking.',
            color: 'from-orange-500 to-red-600',
            iconBg: 'from-orange-400 to-orange-600'
        },
        {
            icon: TrendingUp,
            number: '04',
            title: 'Track Your Progress',
            description: 'Monitor your academic growth, check results instantly, and get AI-powered insights to improve.',
            color: 'from-green-500 to-emerald-600',
            iconBg: 'from-green-400 to-green-600'
        }
    ];

    return (
        <section className="py-20 px-5 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 bg-indigo-100 dark:bg-indigo-900/30 px-4 py-2 rounded-full mb-4">
                        <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Simple Process</span>
                    </div>
                    <h2 className="text-5xl font-black text-gray-900 dark:text-gray-100 mb-6">
                        How EduConnect
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                            Works for You
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        Get started in minutes and unlock your full academic potential
                    </p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connection Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 transform -translate-y-1/2 opacity-20"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
                        {steps.map((step, index) => {
                            const IconComponent = step.icon;
                            return (
                                <div key={index} className="relative group">
                                    {/* Card */}
                                    <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-3xl border-2 border-gray-200 dark:border-gray-700 hover:border-transparent transition-all duration-500 h-full">
                                        {/* Number Badge */}
                                        <div className="absolute -top-6 left-8">
                                            <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                                <span className="text-2xl font-black text-white">{step.number}</span>
                                            </div>
                                        </div>

                                        {/* Icon */}
                                        <div className="mt-8 mb-6">
                                            <div className="relative inline-block">
                                                <div className={`absolute inset-0 bg-gradient-to-br ${step.iconBg} blur-xl opacity-30 group-hover:opacity-50 transition-opacity rounded-full`}></div>
                                                <div className={`relative w-20 h-20 bg-gradient-to-br ${step.iconBg} rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-500`}>
                                                    <IconComponent className="w-10 h-10 text-white" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                            {step.description}
                                        </p>

                                        {/* Arrow Indicator for mobile */}
                                        {index < steps.length - 1 && (
                                            <div className="lg:hidden flex justify-center mt-8">
                                                <div className="w-1 h-12 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Connecting Dot */}
                                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-6 bg-white dark:bg-gray-900 rounded-full border-4 border-gray-200 dark:border-gray-700 transform -translate-y-1/2 z-10 group-hover:border-indigo-500 transition-colors"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 text-center">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-10 rounded-3xl border border-indigo-100 dark:border-indigo-800">
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                            Ready to get started?
                        </h3>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                            Join thousands of students already using EduConnect to achieve their dreams
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-sm">
                                <span className="text-2xl">⚡</span>
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">2 min setup</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-sm">
                                <span className="text-2xl">🎓</span>
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">All levels supported</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-6 py-3 rounded-xl shadow-sm">
                                <span className="text-2xl">🚀</span>
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Start learning today</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
