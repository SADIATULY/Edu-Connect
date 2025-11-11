import { Award, Shield, CheckCircle, Zap } from 'lucide-react';

const PartnersRecognition = () => {
    const partners = [
        {
            name: 'NCTB',
            description: 'National Curriculum & Textbook Board',
            logo: '📚',
            verified: true
        },
        {
            name: 'Education Board',
            description: 'Bangladesh Education Board',
            logo: '🎓',
            verified: true
        },
        {
            name: 'UGC',
            description: 'University Grants Commission',
            logo: '🏛️',
            verified: true
        },
        {
            name: 'ICT Division',
            description: 'Ministry of ICT',
            logo: '💻',
            verified: true
        }
    ];

    const achievements = [
        {
            icon: Award,
            title: 'Best EdTech Platform',
            year: '2024',
            gradient: 'from-yellow-500 to-orange-500'
        },
        {
            icon: Shield,
            title: 'Verified by NCTB',
            year: '2024',
            gradient: 'from-blue-500 to-indigo-500'
        },
        {
            icon: CheckCircle,
            title: 'ISO Certified',
            year: '2024',
            gradient: 'from-green-500 to-emerald-500'
        },
        {
            icon: Zap,
            title: 'Top Rated App',
            year: '2024',
            gradient: 'from-purple-500 to-pink-500'
        }
    ];

    return (
        <section className="py-20 px-5 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
            <div className="max-w-7xl mx-auto">
                {/* Achievements Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-gray-900 dark:text-gray-100 mb-4">
                        Trusted & Recognized
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Officially verified and certified by leading educational authorities
                    </p>
                </div>

                {/* Achievements Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                    {achievements.map((achievement, index) => {
                        const IconComponent = achievement.icon;
                        return (
                            <div key={index} className="relative group">
                                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} blur-xl opacity-20 group-hover:opacity-30 transition-opacity rounded-2xl`}></div>
                                <div className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-transparent transition-all duration-300 hover:scale-105 text-center">
                                    <div className={`inline-flex w-14 h-14 bg-gradient-to-br ${achievement.gradient} rounded-xl items-center justify-center mb-4`}>
                                        <IconComponent className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1 text-sm">
                                        {achievement.title}
                                    </h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{achievement.year}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Partners Section */}
                <div className="text-center mb-12">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        Official Partners
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        Collaborating with government institutions
                    </p>
                </div>

                {/* Partners Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {partners.map((partner, index) => (
                        <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all duration-300 hover:shadow-lg group">
                            <div className="text-center">
                                <div className="text-5xl mb-3">{partner.logo}</div>
                                <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                    {partner.name}
                                </h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                                    {partner.description}
                                </p>
                                {partner.verified && (
                                    <div className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs font-semibold">
                                        <CheckCircle className="w-3 h-3" />
                                        Verified
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-800 dark:to-purple-800 rounded-3xl p-10 text-center">
                    <h3 className="text-3xl font-black text-white mb-6">
                        Your Trust is Our Priority
                    </h3>
                    <div className="flex flex-wrap justify-center gap-8 text-white">
                        <div className="flex items-center gap-2">
                            <Shield className="w-6 h-6" />
                            <span className="font-semibold">Bank-Level Security</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-6 h-6" />
                            <span className="font-semibold">100% Data Privacy</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Award className="w-6 h-6" />
                            <span className="font-semibold">Government Approved</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnersRecognition;
