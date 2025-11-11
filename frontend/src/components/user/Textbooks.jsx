import { useState } from 'react';
import { BookOpen, Download, ExternalLink } from 'lucide-react';

const Textbooks = () => {
    // Load mock data immediately - no API call needed for now
    const [textbooks] = useState([
        {
            id: 1,
            title: 'বাংলা পাঠ্যপুস্তক',
            description: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড কর্তৃক প্রকাশিত বাংলা পাঠ্যপুস্তক',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 2,
            title: 'English For Today',
            description: 'NCTB approved English textbook for secondary level students',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 3,
            title: 'সাধারণ গণিত',
            description: 'মাধ্যমিক স্তরের গণিত পাঠ্যপুস্তক',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 4,
            title: 'পদার্থবিজ্ঞান',
            description: 'বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য পদার্থবিজ্ঞান',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 5,
            title: 'রসায়ন',
            description: 'বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য রসায়ন পাঠ্যপুস্তক',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 6,
            title: 'জীববিজ্ঞান',
            description: 'বিজ্ঞান বিভাগের শিক্ষার্থীদের জন্য জীববিজ্ঞান',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 7,
            title: 'ICT',
            description: 'তথ্য ও যোগাযোগ প্রযুক্তি পাঠ্যপুস্তক',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 8,
            title: 'বাংলাদেশ ও বিশ্বপরিচয়',
            description: 'সামাজিক বিজ্ঞান পাঠ্যপুস্তক',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        },
        {
            id: 9,
            title: 'ইসলাম ও নৈতিক শিক্ষা',
            description: 'ইসলাম ধর্ম ও নৈতিক শিক্ষা পাঠ্যপুস্তক',
            grade: 'Class 9-10',
            link: 'https://www.nctb.gov.bd',
            downloadLink: '#'
        }
    ]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    Digital Textbooks
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Access all NCTB textbooks for free. Download or view online.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {textbooks.map((textbook) => (
                    <div
                        key={textbook.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-200 dark:border-gray-700"
                    >
                        <div className="flex items-start gap-3 mb-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                                    {textbook.title}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {textbook.grade || 'All Grades'}
                                </p>
                            </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                            {textbook.description}
                        </p>

                        <div className="flex gap-2">
                            <a
                                href={textbook.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" />
                                View
                            </a>
                            {textbook.downloadLink && (
                                <a
                                    href={textbook.downloadLink}
                                    download
                                    className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {textbooks.length === 0 && (
                <div className="text-center py-12">
                    <BookOpen className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">No textbooks available at the moment.</p>
                </div>
            )}
        </div>
    );
};

export default Textbooks;