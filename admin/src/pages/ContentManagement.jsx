import { useState } from 'react';
import { FiEdit, FiTrash2, FiPlus, FiBookOpen, FiFileText } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ContentManagement = () => {
    const [activeTab, setActiveTab] = useState('news');

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Content Management</h1>
                <p className="text-gray-600 mt-1">Manage news, textbooks, and other content</p>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-md mb-6">
                <div className="border-b border-gray-200">
                    <nav className="flex">
                        <button
                            onClick={() => setActiveTab('news')}
                            className={`flex items-center gap-2 px-6 py-4 font-medium border-b-2 ${activeTab === 'news'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            <FiFileText />
                            <span>News & Updates</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('textbooks')}
                            className={`flex items-center gap-2 px-6 py-4 font-medium border-b-2 ${activeTab === 'textbooks'
                                    ? 'border-primary-600 text-primary-600'
                                    : 'border-transparent text-gray-600 hover:text-gray-800'
                                }`}
                        >
                            <FiBookOpen />
                            <span>Textbooks</span>
                        </button>
                    </nav>
                </div>

                <div className="p-6">
                    {activeTab === 'news' ? (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">News & Updates</h2>
                                <button className="btn btn-primary">
                                    <FiPlus />
                                    <span>Add News</span>
                                </button>
                            </div>

                            {/* News List */}
                            <div className="space-y-4">
                                {[1, 2, 3, 4].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-800 mb-1">
                                                New Admission Process for 2024-2025
                                            </h3>
                                            <p className="text-sm text-gray-600 mb-2">
                                                The admission process for the academic year 2024-2025 has been announced.
                                                Students can apply online through our portal...
                                            </p>
                                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                                <span>Published: Jan 15, 2024</span>
                                                <span className="badge badge-success">Published</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 ml-4">
                                            <button className="text-primary-600 hover:text-primary-900">
                                                <FiEdit className="text-xl" />
                                            </button>
                                            <button className="text-red-600 hover:text-red-900">
                                                <FiTrash2 className="text-xl" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">Textbook Library</h2>
                                <button className="btn btn-primary">
                                    <FiPlus />
                                    <span>Add Textbook</span>
                                </button>
                            </div>

                            {/* Textbooks Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3, 4, 5, 6].map((item) => (
                                    <div key={item} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="w-16 h-20 bg-primary-600 rounded flex items-center justify-center">
                                                <FiBookOpen className="text-3xl text-white" />
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="text-primary-600 hover:text-primary-900">
                                                    <FiEdit />
                                                </button>
                                                <button className="text-red-600 hover:text-red-900">
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </div>
                                        <h3 className="font-medium text-gray-800 mb-1">
                                            Mathematics - Grade 10
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-2">NCTB 2024 Edition</p>
                                        <div className="flex items-center justify-between text-xs text-gray-500">
                                            <span>Subject: Math</span>
                                            <span className="badge badge-info">Grade 10</span>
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

export default ContentManagement;
