import React from 'react';
import PropTypes from 'prop-types';

const CourseCard = ({ 
    title, 
    description, 
    icon, 
    link, 
    badge, 
    color = '#667eea' 
}) => {
    return (
        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 relative overflow-hidden group hover:-translate-y-2">
            {/* Hover effect border */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-dark scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            
            {badge && (
                <span className="absolute top-4 right-4 bg-gradient-to-br from-primary to-primary-dark text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
                    {badge}
                </span>
            )}
            
            <div 
                className="w-[70px] h-[70px] rounded-full flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-[10deg]"
                style={{ backgroundColor: `${color}15` }}
            >
                <i 
                    className={`fas ${icon} text-3xl`}
                    style={{ color: color }}
                ></i>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
            <p className="text-base text-gray-600 leading-relaxed mb-5">{description}</p>
            
            <a 
                href={link} 
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-all duration-300 group/link hover:gap-3"
            >
                Learn More <i className="fas fa-arrow-right transition-transform duration-300 group-hover/link:translate-x-1"></i>
            </a>
        </div>
    );
};

CourseCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    badge: PropTypes.string,
    color: PropTypes.string
};

export default CourseCard;
