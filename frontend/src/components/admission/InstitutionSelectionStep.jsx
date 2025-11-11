import { University, BookOpen, GraduationCap, ChevronRight, ChevronLeft } from 'lucide-react';

const universities = [
    {
        id: 'ru',
        name: 'University of Rajshahi (RU)',
        shortName: 'RU',
        website: 'https://www.ru.ac.bd',
        color: '#22C55E', // Green
        location: 'Rajshahi',
        established: '1953',
        units: [
            {
                id: 'unit-a',
                name: 'Unit A - Science',
                examDate: '2025-12-15',
                examTime: '10:00 AM - 1:00 PM',
                seats: 500,
                fee: 15000
            },
            {
                id: 'unit-b',
                name: 'Unit B - Arts & Humanities',
                examDate: '2025-12-16',
                examTime: '10:00 AM - 1:00 PM',
                seats: 400,
                fee: 12000
            },
            {
                id: 'unit-c',
                name: 'Unit C - Business Studies',
                examDate: '2025-12-17',
                examTime: '10:00 AM - 1:00 PM',
                seats: 350,
                fee: 13000
            },
            {
                id: 'unit-d',
                name: 'Unit D - Engineering',
                examDate: '2025-12-18',
                examTime: '10:00 AM - 1:00 PM',
                seats: 300,
                fee: 16000
            },
        ],
        programs: ['BSc (Hons)', 'BA (Hons)', 'MSc', 'MA'],
    },
    {
        id: 'du',
        name: 'University of Dhaka (DU)',
        shortName: 'DU',
        website: 'https://www.du.ac.bd',
        color: '#DC2626', // Maroon
        location: 'Dhaka',
        established: '1921',
        units: [
            {
                id: 'unit-a',
                name: 'Unit A - Science',
                examDate: '2025-12-10',
                examTime: '10:00 AM - 1:00 PM',
                seats: 600,
                fee: 18000
            },
            {
                id: 'unit-b',
                name: 'Unit B - Humanities',
                examDate: '2025-12-11',
                examTime: '10:00 AM - 1:00 PM',
                seats: 500,
                fee: 15000
            },
            {
                id: 'unit-c',
                name: 'Unit C - Business Studies',
                examDate: '2025-12-12',
                examTime: '10:00 AM - 1:00 PM',
                seats: 450,
                fee: 16000
            },
            {
                id: 'unit-d',
                name: 'Unit D - Social Science',
                examDate: '2025-12-13',
                examTime: '10:00 AM - 1:00 PM',
                seats: 400,
                fee: 14000
            },
        ],
        programs: ['BSc (Hons)', 'BA (Hons)', 'BBA', 'LLB', 'MSc', 'MA', 'MBA', 'LLM'],
    },
    {
        id: 'cu',
        name: 'University of Chittagong (CU)',
        shortName: 'CU',
        website: 'https://www.cu.ac.bd',
        color: '#2563EB', // Blue
        location: 'Chittagong',
        established: '1966',
        units: [
            {
                id: 'unit-a',
                name: 'Unit A - Science',
                examDate: '2025-12-14',
                examTime: '10:00 AM - 1:00 PM',
                seats: 450,
                fee: 14000
            },
            {
                id: 'unit-b',
                name: 'Unit B - Arts',
                examDate: '2025-12-15',
                examTime: '10:00 AM - 1:00 PM',
                seats: 380,
                fee: 11000
            },
            {
                id: 'unit-c',
                name: 'Unit C - Commerce',
                examDate: '2025-12-16',
                examTime: '10:00 AM - 1:00 PM',
                seats: 320,
                fee: 12000
            },
            {
                id: 'unit-d',
                name: 'Unit D - Engineering',
                examDate: '2025-12-17',
                examTime: '10:00 AM - 1:00 PM',
                seats: 280,
                fee: 15000
            },
        ],
        programs: ['BSc (Hons)', 'BA (Hons)', 'BCom', 'MSc', 'MA', 'MCom'],
    },
    {
        id: 'ju',
        name: 'Jahangirnagar University (JU)',
        shortName: 'JU',
        website: 'https://www.juniv.edu',
        color: '#F97316', // Orange
        location: 'Savar, Dhaka',
        established: '1970',
        units: [
            {
                id: 'unit-a',
                name: 'Unit A - Science',
                examDate: '2025-12-12',
                examTime: '10:00 AM - 1:00 PM',
                seats: 400,
                fee: 14000
            },
            {
                id: 'unit-b',
                name: 'Unit B - Arts & Social Science',
                examDate: '2025-12-13',
                examTime: '10:00 AM - 1:00 PM',
                seats: 350,
                fee: 11000
            },
            {
                id: 'unit-c',
                name: 'Unit C - Life Science',
                examDate: '2025-12-14',
                examTime: '10:00 AM - 1:00 PM',
                seats: 300,
                fee: 15000
            },
        ],
        programs: ['BSc (Hons)', 'BA (Hons)', 'B.Pharm', 'MSc', 'MA', 'M.Pharm'],
    },
    {
        id: 'nu',
        name: 'National University (NU)',
        shortName: 'NU',
        website: 'https://www.nu.ac.bd',
        color: '#059669', // Government Green
        location: 'Gazipur',
        established: '1992',
        units: [
            {
                id: 'unit-a',
                name: 'Unit A - Science',
                examDate: '2025-12-20',
                examTime: '10:00 AM - 1:00 PM',
                seats: 800,
                fee: 8000
            },
            {
                id: 'unit-b',
                name: 'Unit B - Arts',
                examDate: '2025-12-21',
                examTime: '10:00 AM - 1:00 PM',
                seats: 900,
                fee: 8000
            },
            {
                id: 'unit-c',
                name: 'Unit C - Commerce',
                examDate: '2025-12-22',
                examTime: '10:00 AM - 1:00 PM',
                seats: 700,
                fee: 9000
            },
        ],
        programs: ['BSc (Pass)', 'BA (Pass)', 'BCom', 'BSc (Hons)', 'BA (Hons)'],
    },
];

const InstitutionSelectionStep = ({ formData, updateFormData, onNext, onPrevious }) => {
    const selectedUniversity = universities.find(uni => uni.id === formData.selectedUniversity);

    const handleUniversitySelect = (universityId) => {
        updateFormData('selectedUniversity', universityId);
        updateFormData('selectedUnit', '');
        updateFormData('selectedProgram', '');

        // Calculate fees - Service fee is always 100 BDT
        updateFormData('serviceFee', 100);
    };

    const handleUnitSelect = (unitId) => {
        updateFormData('selectedUnit', unitId);

        // Update fees based on unit
        const unit = selectedUniversity.units.find(u => u.id === unitId);
        if (unit) {
            updateFormData('admissionFee', unit.fee);
            updateFormData('totalFee', 100 + unit.fee); // Service fee + Admission fee
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.selectedUniversity && formData.selectedUnit && formData.selectedProgram) {
            onNext();
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-BD', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <form onSubmit={handleSubmit} className="step-form">
            <div className="form-section">
                <h2 className="section-title">
                    <University className="section-icon" />
                    Select University
                </h2>
                <p className="section-description">
                    Choose the university where you want to apply for admission
                </p>

                <div className="university-grid">
                    {universities.map((university) => (
                        <div
                            key={university.id}
                            className={`university-card ${formData.selectedUniversity === university.id ? 'selected' : ''}`}
                            onClick={() => handleUniversitySelect(university.id)}
                            style={{ '--uni-color': university.color }}
                        >
                            <div className="university-card-header">
                                <div className="university-icon-wrapper">
                                    <GraduationCap className="university-icon" />
                                </div>
                                <div className="university-check">
                                    {formData.selectedUniversity === university.id && (
                                        <svg fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    )}
                                </div>
                            </div>
                            <h3 className="university-name">{university.name}</h3>
                            <a
                                href={university.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="university-website-link"
                                onClick={(e) => e.stopPropagation()}
                            >
                                Visit Official Website →
                            </a>
                            <div className="university-details">
                                <span className="university-detail-item">
                                    <svg className="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {university.location}
                                </span>
                                <span className="university-detail-item">
                                    <svg className="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    Est. {university.established}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedUniversity && (
                <div className="form-section animate-fade-in">
                    <h2 className="section-title">
                        <BookOpen className="section-icon" />
                        Select Unit
                    </h2>
                    <p className="section-description">
                        Choose the admission unit you want to apply for at {selectedUniversity.name}
                    </p>

                    <div className="unit-grid">
                        {selectedUniversity.units.map((unit) => (
                            <div
                                key={unit.id}
                                className={`unit-card ${formData.selectedUnit === unit.id ? 'selected' : ''}`}
                                onClick={() => handleUnitSelect(unit.id)}
                            >
                                <div className="unit-card-content">
                                    <h3 className="unit-name">{unit.name}</h3>

                                    <div className="unit-exam-info">
                                        <div className="exam-info-item">
                                            <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <div>
                                                <span className="exam-label">Exam Date</span>
                                                <span className="exam-value">{formatDate(unit.examDate)}</span>
                                            </div>
                                        </div>

                                        <div className="exam-info-item">
                                            <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <div>
                                                <span className="exam-label">Exam Time</span>
                                                <span className="exam-value">{unit.examTime}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="unit-info">
                                        <span className="info-item">
                                            <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                            {unit.seats} seats
                                        </span>
                                        <span className="info-item">
                                            <svg className="info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            ৳{unit.fee.toLocaleString()} admission fee
                                        </span>
                                    </div>

                                    <a
                                        href="https://www.aapathshala.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="preparation-link"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        Prepare for {unit.name.split(' - ')[0]} →
                                    </a>
                                </div>
                                {formData.selectedUnit === unit.id && (
                                    <div className="unit-check">
                                        <svg fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {formData.selectedUnit && (
                <div className="form-section animate-fade-in">
                    <h2 className="section-title">
                        <GraduationCap className="section-icon" />
                        Select Program
                    </h2>

                    <div className="program-grid">
                        {selectedUniversity.programs.map((program) => (
                            <label key={program} className="program-option">
                                <input
                                    type="radio"
                                    name="program"
                                    value={program}
                                    checked={formData.selectedProgram === program}
                                    onChange={(e) => updateFormData('selectedProgram', e.target.value)}
                                    className="program-radio"
                                />
                                <span className="program-label">{program}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}

            <div className="form-actions">
                <button type="button" onClick={onPrevious} className="btn btn-secondary btn-lg">
                    <ChevronLeft className="btn-icon-left" />
                    Previous Step
                </button>
                <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={!formData.selectedUniversity || !formData.selectedUnit || !formData.selectedProgram}
                >
                    Continue to Fee Breakdown
                    <ChevronRight className="btn-icon-right" />
                </button>
            </div>
        </form>
    );
};

export default InstitutionSelectionStep;
