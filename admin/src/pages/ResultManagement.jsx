import { useState } from 'react';
import { FiUpload, FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ResultManagement = () => {
    const [activeTab, setActiveTab] = useState('upload');

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Result Management</h1>
                <p className="text-gray-600 mt-1">Upload and manage student results</p>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-md mb-6">
                <div className="border-b border-gray-200">
                    <nav className="flex">
                        <button
                            onClick={() => setActiveTab('upload')}
                            className={`px-6 py-4 font-medium border-b-2 ${activeTab === 'upload'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            Upload Results
                        </button>
                        <button
                            onClick={() => setActiveTab('manage')}
                            className={`px-6 py-4 font-medium border-b-2 ${activeTab === 'manage'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            Manage Results
                        </button>
                    </nav>
                </div>

                <div className="p-6">
                    {activeTab === 'upload' ? (
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800 mb-4">Upload New Results</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Exam Name
                                        </label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., Final Exam 2024"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Academic Year
                                        </label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., 2024"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Grade/Class
                                        </label>
                                        <select className="select">
                                            <option>Select Grade</option>
                                            <option>Grade 6</option>
                                            <option>Grade 7</option>
                                            <option>Grade 8</option>
                                            <option>Grade 9</option>
                                            <option>Grade 10</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Subject
                                        </label>
                                        <select className="select">
                                            <option>Select Subject</option>
                                            <option>Mathematics</option>
                                            <option>Science</option>
                                            <option>English</option>
                                            <option>History</option>
                                        </select>
                                    </div>
                                </div>

                                {/* File Upload */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Upload Result File
                                    </label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
                                        <FiUpload className="mx-auto text-4xl text-gray-400 mb-4" />
                                        <p className="text-gray-600 mb-2">
                                            Drop your file here or click to browse
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Supports: CSV, Excel (.xlsx, .xls)
                                        </p>
                                        <input type="file" className="hidden" accept=".csv,.xlsx,.xls" />
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end gap-4">
                                    <button type="button" className="btn btn-outline">
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        <FiUpload />
                                        <span>Upload Results</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">Published Results</h2>
                                <button className="btn btn-primary">
                                    <FiPlus />
                                    <span>Add New</span>
                                </button>
                            </div>

                            {/* Results List */}
                            <div className="space-y-4">
                                {[1, 2, 3].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        <div>
                                            <h3 className="font-medium text-gray-800">Final Exam 2024</h3>
                                            <p className="text-sm text-gray-600">Grade 10 - Mathematics</p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Published on: January 15, 2024
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="btn btn-outline">
                                                <FiEdit />
                                                <span>Edit</span>
                                            </button>
                                            <button className="btn btn-danger">
                                                <FiTrash2 />
                                                <span>Delete</span>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResultManagement;
