import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: 'Rahim Ahmed',
            role: 'HSC Student, Dhaka College',
            image: 'https://ui-avatars.com/api/?name=Rahim+Ahmed&background=4F46E5&color=fff&size=200',
            content: 'EduConnect made my admission process so smooth! The AI assistant helped me prepare for my exams and I got into my dream university.',
            rating: 5,
            location: 'Dhaka'
        },
        {
            id: 2,
            name: 'Fatima Sultana',
            role: 'SSC Student, Viqarunnisa Noon School',
            image: 'https://ui-avatars.com/api/?name=Fatima+Sultana&background=E91E63&color=fff&size=200',
            content: 'The digital textbook library is amazing! I can access all my NCTB books anytime, anywhere. It has improved my study habits significantly.',
            rating: 5,
            location: 'Chattogram'
        },
        {
            id: 3,
            name: 'Karim Hassan',
            role: 'University Student, BUET',
            image: 'https://ui-avatars.com/api/?name=Karim+Hassan&background=00C853&color=fff&size=200',
            content: 'The result checking feature is super fast and reliable. I got my HSC results instantly and could plan my university applications right away.',
            rating: 5,
            location: 'Sylhet'
        },
        {
            id: 4,
            name: 'Nusrat Jahan',
            role: 'Class 10 Student',
            image: 'https://ui-avatars.com/api/?name=Nusrat+Jahan&background=FF6D00&color=fff&size=200',
            content: 'The AI learning assistant is like having a personal tutor 24/7. It explains difficult concepts in simple Bengali and helps with homework instantly.',
            rating: 5,
            location: 'Rajshahi'
        },
        {
            id: 5,
            name: 'Shakib Rahman',
            role: 'Alim Student, Madrasa',
            image: 'https://ui-avatars.com/api/?name=Shakib+Rahman&background=9C27B0&color=fff&size=200',
            content: 'Free access to quality education resources has transformed my learning. EduConnect is truly empowering students across Bangladesh!',
            rating: 5,
            location: 'Khulna'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    return (
        <section className="py-20 px-5 bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-4">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-semibold text-yellow-400">Testimonials</span>
                    </div>
                    <h2 className="text-5xl font-black mb-6">
                        What Our Students
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-300">
                            Are Saying
                        </span>
                    </h2>
                    <p className="text-xl text-white/80 max-w-3xl mx-auto">
                        Join thousands of students who are transforming their educational journey with EduConnect
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.slice(0, 3).map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105 group"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-6 right-6 opacity-20">
                                <Quote className="w-16 h-16 text-yellow-400" />
                            </div>

                            {/* Rating */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-white/90 text-lg leading-relaxed mb-8 relative z-10">
                                &ldquo;{testimonial.content}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full ring-4 ring-white/20 group-hover:ring-white/40 transition-all"
                                />
                                <div>
                                    <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                                    <p className="text-yellow-400 text-xs mt-1">📍 {testimonial.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Featured Testimonial Carousel */}
                <div className="mt-16 relative">
                    <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-12 border border-white/20">
                        <div className="flex flex-col md:flex-row items-center gap-8">
                            {/* Image */}
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-400 blur-2xl opacity-50 rounded-full"></div>
                                <img
                                    src={testimonials[activeIndex].image}
                                    alt={testimonials[activeIndex].name}
                                    className="relative w-32 h-32 rounded-full ring-4 ring-white/30 shadow-2xl"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex-1 text-center md:text-left">
                                <div className="flex gap-1 justify-center md:justify-start mb-4">
                                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                                        <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-2xl text-white/90 leading-relaxed mb-6 italic">
                                    &ldquo;{testimonials[activeIndex].content}&rdquo;
                                </p>
                                <h4 className="font-bold text-white text-xl">{testimonials[activeIndex].name}</h4>
                                <p className="text-white/70">{testimonials[activeIndex].role}</p>
                                <p className="text-yellow-400 text-sm mt-2">📍 {testimonials[activeIndex].location}</p>
                            </div>
                        </div>

                        {/* Indicators */}
                        <div className="flex justify-center gap-2 mt-8">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-8 bg-yellow-400' : 'w-2 bg-white/30'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
