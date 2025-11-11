import { User, Mail, Phone, MapPin, Calendar, BookOpen, Edit2 } from 'lucide-react';
import { useState } from 'react';

const PersonalInfoStep = ({ formData, updateFormData, onNext }) => {
    const [isEditingPersonal, setIsEditingPersonal] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        onNext();
    };

    const handleChange = (field) => (e) => {
        updateFormData(field, e.target.value);
    };

    // Generate year options for passing year dropdowns
    const currentYear = new Date().getFullYear();
    const yearOptions = [];
    for (let year = currentYear; year >= 2000; year--) {
        yearOptions.push(year);
    }

    return (
        <form onSubmit={handleSubmit} className="step-form">
            <div className="form-section">
                <div className="section-header-with-edit">
                    <h2 className="section-title">
                        <User className="section-icon" />
                        Personal Information
                    </h2>
                    <button
                        type="button"
                        className="edit-toggle-btn"
                        onClick={() => setIsEditingPersonal(!isEditingPersonal)}
                        title={isEditingPersonal ? "Lock fields" : "Edit fields"}
                    >
                        <Edit2 className="edit-icon" />
                        {isEditingPersonal ? 'Lock' : 'Edit'}
                    </button>
                </div>
                <p className="section-description">
                    Information auto-filled from your profile. Click Edit to modify if needed.
                </p>

                <div className="form-grid">
                    <div className="form-group full-width">
                        <label htmlFor="fullName" className="form-label">
                            Full Name (as per SSC/HSC Certificate) *
                        </label>
                        <input
                            type="text"
                            id="fullName"
                            value={formData.fullName}
                            onChange={handleChange('fullName')}
                            className="form-input"
                            required
                            placeholder="Enter your full name"
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="fatherName" className="form-label">
                            Father&apos;s Name *
                        </label>
                        <input
                            type="text"
                            id="fatherName"
                            value={formData.fatherName}
                            onChange={handleChange('fatherName')}
                            className="form-input"
                            required
                            placeholder="Father's name"
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="motherName" className="form-label">
                            Mother&apos;s Name *
                        </label>
                        <input
                            type="text"
                            id="motherName"
                            value={formData.motherName}
                            onChange={handleChange('motherName')}
                            className="form-input"
                            required
                            placeholder="Mother's name"
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="dateOfBirth" className="form-label">
                            <Calendar className="label-icon" />
                            Date of Birth *
                        </label>
                        <input
                            type="date"
                            id="dateOfBirth"
                            value={formData.dateOfBirth}
                            onChange={handleChange('dateOfBirth')}
                            className="form-input"
                            required
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="gender" className="form-label">
                            Gender *
                        </label>
                        <select
                            id="gender"
                            value={formData.gender}
                            onChange={handleChange('gender')}
                            className="form-input"
                            required
                            disabled={!isEditingPersonal}
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="nationality" className="form-label">
                            Nationality *
                        </label>
                        <input
                            type="text"
                            id="nationality"
                            value={formData.nationality}
                            onChange={handleChange('nationality')}
                            className="form-input"
                            required
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="religion" className="form-label">
                            Religion *
                        </label>
                        <select
                            id="religion"
                            value={formData.religion}
                            onChange={handleChange('religion')}
                            className="form-input"
                            required
                            disabled={!isEditingPersonal}
                        >
                            <option value="">Select Religion</option>
                            <option value="Islam">Islam</option>
                            <option value="Hinduism">Hinduism</option>
                            <option value="Buddhism">Buddhism</option>
                            <option value="Christianity">Christianity</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="form-section">
                <div className="section-header-with-edit">
                    <h2 className="section-title">
                        <Mail className="section-icon" />
                        Contact Information
                    </h2>
                    <button
                        type="button"
                        className="edit-toggle-btn"
                        onClick={() => setIsEditingPersonal(!isEditingPersonal)}
                        title={isEditingPersonal ? "Lock fields" : "Edit fields"}
                    >
                        <Edit2 className="edit-icon" />
                        {isEditingPersonal ? 'Lock' : 'Edit'}
                    </button>
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            <Mail className="label-icon" />
                            Email Address *
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange('email')}
                            className="form-input"
                            required
                            placeholder="your.email@example.com"
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone" className="form-label">
                            <Phone className="label-icon" />
                            Phone Number *
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={handleChange('phone')}
                            className="form-input"
                            required
                            placeholder="01712345678"
                            pattern="[0-9]{11}"
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group full-width">
                        <label htmlFor="permanentAddress" className="form-label">
                            <MapPin className="label-icon" />
                            Permanent Address *
                        </label>
                        <textarea
                            id="permanentAddress"
                            value={formData.permanentAddress}
                            onChange={handleChange('permanentAddress')}
                            className="form-input"
                            required
                            rows="3"
                            placeholder="Village/House, Post Office, Upazila, District"
                            disabled={!isEditingPersonal}
                        />
                    </div>

                    <div className="form-group full-width">
                        <label htmlFor="presentAddress" className="form-label">
                            <MapPin className="label-icon" />
                            Present Address *
                        </label>
                        <textarea
                            id="presentAddress"
                            value={formData.presentAddress}
                            onChange={handleChange('presentAddress')}
                            className="form-input"
                            required
                            rows="3"
                            placeholder="Current residential address"
                            disabled={!isEditingPersonal}
                        />
                    </div>
                </div>
            </div>

            <div className="form-section">
                <h2 className="section-title">
                    <BookOpen className="section-icon" />
                    Educational Qualification
                </h2>

                <div className="education-subsection">
                    <h3 className="subsection-title">SSC/Equivalent</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="sscBoard" className="form-label">
                                Board *
                            </label>
                            <select
                                id="sscBoard"
                                value={formData.sscBoard}
                                onChange={handleChange('sscBoard')}
                                className="form-input"
                                required
                            >
                                <option value="">Select Board</option>
                                <option value="Dhaka">Dhaka</option>
                                <option value="Rajshahi">Rajshahi</option>
                                <option value="Chittagong">Chittagong</option>
                                <option value="Cumilla">Cumilla</option>
                                <option value="Jessore">Jessore</option>
                                <option value="Sylhet">Sylhet</option>
                                <option value="Barisal">Barisal</option>
                                <option value="Dinajpur">Dinajpur</option>
                                <option value="Madrasah">Madrasah</option>
                                <option value="Technical">Technical</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="sscRoll" className="form-label">
                                Roll Number *
                            </label>
                            <input
                                type="text"
                                id="sscRoll"
                                value={formData.sscRoll}
                                onChange={handleChange('sscRoll')}
                                className="form-input"
                                required
                                placeholder="123456"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="sscRegNo" className="form-label">
                                Registration Number *
                            </label>
                            <input
                                type="text"
                                id="sscRegNo"
                                value={formData.sscRegNo}
                                onChange={handleChange('sscRegNo')}
                                className="form-input"
                                required
                                placeholder="1234567890"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="sscYear" className="form-label">
                                Passing Year *
                            </label>
                            <select
                                id="sscYear"
                                value={formData.sscYear}
                                onChange={handleChange('sscYear')}
                                className="form-input"
                                required
                            >
                                <option value="">Select Year</option>
                                {yearOptions.map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="sscGPA" className="form-label">
                                GPA *
                            </label>
                            <input
                                type="number"
                                id="sscGPA"
                                value={formData.sscGPA}
                                onChange={handleChange('sscGPA')}
                                className="form-input"
                                required
                                step="0.01"
                                min="0"
                                max="5"
                                placeholder="5.00"
                            />
                        </div>
                    </div>
                </div>

                <div className="education-subsection">
                    <h3 className="subsection-title">HSC/Equivalent</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="hscBoard" className="form-label">
                                Board *
                            </label>
                            <select
                                id="hscBoard"
                                value={formData.hscBoard}
                                onChange={handleChange('hscBoard')}
                                className="form-input"
                                required
                            >
                                <option value="">Select Board</option>
                                <option value="Dhaka">Dhaka</option>
                                <option value="Rajshahi">Rajshahi</option>
                                <option value="Chittagong">Chittagong</option>
                                <option value="Cumilla">Cumilla</option>
                                <option value="Jessore">Jessore</option>
                                <option value="Sylhet">Sylhet</option>
                                <option value="Barisal">Barisal</option>
                                <option value="Dinajpur">Dinajpur</option>
                                <option value="Madrasah">Madrasah</option>
                                <option value="Technical">Technical</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="hscRoll" className="form-label">
                                Roll Number *
                            </label>
                            <input
                                type="text"
                                id="hscRoll"
                                value={formData.hscRoll}
                                onChange={handleChange('hscRoll')}
                                className="form-input"
                                required
                                placeholder="123456"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="hscRegNo" className="form-label">
                                Registration Number *
                            </label>
                            <input
                                type="text"
                                id="hscRegNo"
                                value={formData.hscRegNo}
                                onChange={handleChange('hscRegNo')}
                                className="form-input"
                                required
                                placeholder="1234567890"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="hscYear" className="form-label">
                                Passing Year *
                            </label>
                            <select
                                id="hscYear"
                                value={formData.hscYear}
                                onChange={handleChange('hscYear')}
                                className="form-input"
                                required
                            >
                                <option value="">Select Year</option>
                                {yearOptions.map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="hscGPA" className="form-label">
                                GPA *
                            </label>
                            <input
                                type="number"
                                id="hscGPA"
                                value={formData.hscGPA}
                                onChange={handleChange('hscGPA')}
                                className="form-input"
                                required
                                step="0.01"
                                min="0"
                                max="5"
                                placeholder="5.00"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-lg">
                    Continue to Institution Selection
                    <svg className="btn-icon-right" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </form>
    );
};

export default PersonalInfoStep;
