import { Link } from 'react-router-dom';
import { User, BookOpen, FileText, GraduationCap, MessageCircle, Newspaper, ArrowRight, Sparkles } from 'lucide-react';

const Features = () => {
    const services = [
        {
            id: 1,
            icon: User,
            title: 'Student Profile & Storage',
            description: 'Manage your academic profile and store documents securely in the cloud',
            color: '#0066FF',
            bgColor: 'from-blue-500 to-indigo-600',
            link: '/signin',
            stat: '10GB Free Storage'
        },
        {
            id: 2,
            icon: BookOpen,
            title: 'Digital Textbook Library (NCTB)',
            description: 'Access all NCTB textbooks digitally from Class 1 to HSC level',
            color: '#00C853',
            bgColor: 'from-green-500 to-emerald-600',
            link: '/textbooks',
            stat: '500+ Textbooks'
        },
        {
            id: 3,
            icon: FileText,
            title: 'Results Checking (SSC/HSC)',
            description: 'Check your SSC and HSC results quickly through integrated portal',
            color: '#9C27B0',
            bgColor: 'from-purple-500 to-violet-600',
            link: '/results',
            stat: 'Instant Results'
        },
        {
            id: 4,
            icon: GraduationCap,
            title: 'Online Admission Hub',
            description: 'Apply to universities and colleges with automated form filling',
            color: '#FF6D00',
            bgColor: 'from-orange-500 to-red-600',
            link: '/admission-hub',
            stat: '200+ Institutions'
        },
        {
            id: 5,
            icon: MessageCircle,
            title: 'AI Learning Assistant',
            description: 'Get personalized help with homework, summaries, and practice questions',
            color: '#E91E63',
            bgColor: 'from-pink-500 to-rose-600',
            link: '#ai-assistant',
            stat: '24/7 Available'
        },
        {
            id: 6,
            icon: Newspaper,
            title: 'News & Deadlines',
            description: 'Stay updated with educational news, results, and admission deadlines',
            color: '#5E35B1',
            bgColor: 'from-indigo-500 to-purple-600',
            link: '/news',
            stat: 'Daily Updates'
        }
    ];

    return (
        <section className="py-20 px-5 bg-gray-50 dark:bg-gray-900 transition-colors" id="features">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-indigo-100 dark:bg-indigo-900/30 px-4 py-2 rounded-full mb-4">
                        <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Our Services</span>
                    </div>
                    <h2 className="text-5xl font-black text-gray-900 dark:text-gray-100 mb-6">
                        Everything You Need for
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                            Academic Success
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        Comprehensive tools designed specifically for Bangladeshi students to excel in their educational journey
                    </p>
                </div>

                {/* Service Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => {
                        const IconComponent = service.icon;
                        return (
                            <Link
                                key={service.id}
                                to={service.link}
                                className="relative bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 group border border-gray-100 dark:border-gray-700 hover:border-transparent overflow-hidden"
                            >
                                {/* Background Gradient on Hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                                {/* Content */}
                                <div className="relative">
                                    {/* Icon */}
                                    <div className="relative mb-6">
                                        <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} blur-xl opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                                        <div className={`relative w-20 h-20 bg-gradient-to-br ${service.bgColor} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                            <IconComponent className="w-10 h-10 text-white" />
                                        </div>
                                        {/* Badge */}
                                        <div className="absolute -top-2 -right-2 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                            {service.stat}
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">
                                        {service.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                                        {service.description}
                                    </p>

                                    {/* CTA */}
                                    <div className="flex items-center text-sm font-bold group-hover:gap-3 gap-2 transition-all">
                                        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${service.bgColor}`}>
                                            Explore Now
                                        </span>
                                        <ArrowRight className={`w-5 h-5 group-hover:translate-x-2 transition-transform text-${service.color}`} style={{ color: service.color }} />
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Features;
