import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import {
    MessageCircle,
    Send,
    Paperclip,
    X,
    Bot,
    User,
    Trash2,
    Globe,
    FileText,
    Minimize2,
    Maximize2
} from 'lucide-react';
import './EnhancedAIAssistant.css';

const EnhancedAIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'bot',
            text: 'Hello! I am your AI Learning Assistant. How can I help you today?',
            textBn: 'হ্যালো! আমি আপনার AI লার্নিং সহায়ক। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
            timestamp: new Date(),
        },
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [language, setLanguage] = useState('en'); // 'en' or 'bn'
    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Listen for hash changes to open AI Assistant
    useEffect(() => {
        const handleHashChange = () => {
            if (window.location.hash === '#ai-assistant') {
                setIsOpen(true);
                window.history.replaceState(null, '', window.location.pathname);
            }
        };

        handleHashChange(); // Check on mount
        window.addEventListener('hashchange', handleHashChange);

        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);

    const onDrop = (acceptedFiles) => {
        const newFiles = acceptedFiles.map(file => ({
            id: Date.now() + Math.random(),
            file,
            name: file.name,
            size: file.size,
            type: file.type,
            preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
        }));
        setUploadedFiles(prev => [...prev, ...newFiles]);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
        },
        multiple: true,
    });

    const removeFile = (fileId) => {
        setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim() && uploadedFiles.length === 0) return;

        const newMessage = {
            id: Date.now(),
            type: 'user',
            text: inputMessage,
            files: uploadedFiles,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, newMessage]);
        setInputMessage('');
        const filesForResponse = [...uploadedFiles];
        setUploadedFiles([]);
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const responseText = language === 'en'
                ? generateEnglishResponse(inputMessage, filesForResponse)
                : generateBanglaResponse(inputMessage, filesForResponse);

            const botResponse = {
                id: Date.now() + 1,
                type: 'bot',
                text: responseText.en,
                textBn: responseText.bn,
                timestamp: new Date(),
            };

            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const generateEnglishResponse = (message, files) => {
        const lowerMessage = message.toLowerCase();

        if (files.length > 0) {
            const fileTypes = files.map(f => f.type.split('/')[0]).join(', ');
            return {
                en: `I've received your ${files.length} file(s). I can help you analyze ${fileTypes} files. What specific questions do you have about these materials?`,
                bn: `আমি আপনার ${files.length}টি ফাইল পেয়েছি। আমি ${fileTypes} ফাইল বিশ্লেষণ করতে সাহায্য করতে পারি। এই উপকরণ সম্পর্কে আপনার কোন নির্দিষ্ট প্রশ্ন আছে?`
            };
        }

        if (lowerMessage.includes('admission')) {
            return {
                en: 'I can help you with admission information. You can apply through our Online Admission Hub for universities like DU, RU, CU, JU, and NU. Would you like to know about specific requirements or the application process?',
                bn: 'আমি ভর্তি তথ্যে সাহায্য করতে পারি। আপনি DU, RU, CU, JU এবং NU এর মতো বিশ্ববিদ্যালয়ের জন্য আমাদের অনলাইন ভর্তি হাবের মাধ্যমে আবেদন করতে পারেন। আপনি কি নির্দিষ্ট প্রয়োজনীয়তা বা আবেদন প্রক্রিয়া সম্পর্কে জানতে চান?'
            };
        }

        if (lowerMessage.includes('result')) {
            return {
                en: 'I can help you check your exam results. Our platform supports SSC, HSC, and university exam results. Please provide your board, roll number, and passing year.',
                bn: 'আমি আপনার পরীক্ষার ফলাফল দেখতে সাহায্য করতে পারি। আমাদের প্ল্যাটফর্ম SSC, HSC এবং বিশ্ববিদ্যালয় পরীক্ষার ফলাফল সমর্থন করে। অনুগ্রহ করে আপনার বোর্ড, রোল নম্বর এবং পাসের বছর প্রদান করুন।'
            };
        }

        if (lowerMessage.includes('textbook') || lowerMessage.includes('book')) {
            return {
                en: 'I can help you find digital textbooks. We have NCTB textbooks for all classes from 1 to 12. Which class and subject are you looking for?',
                bn: 'আমি ডিজিটাল পাঠ্যপুস্তক খুঁজে পেতে সাহায্য করতে পারি। ১ থেকে ১২ শ্রেণির জন্য আমাদের কাছে NCTB পাঠ্যপুস্তক রয়েছে। আপনি কোন শ্রেণি এবং বিষয় খুঁজছেন?'
            };
        }

        if (lowerMessage.includes('help') || lowerMessage.includes('সাহায্য')) {
            return {
                en: 'I can assist you with:\n• University Admissions\n• Exam Results\n• Digital Textbooks\n• Study Materials\n• Scholarship Information\n• Career Guidance\n\nWhat would you like to know more about?',
                bn: 'আমি আপনাকে সাহায্য করতে পারি:\n• বিশ্ববিদ্যালয় ভর্তি\n• পরীক্ষার ফলাফল\n• ডিজিটাল পাঠ্যপুস্তক\n• অধ্যয়ন উপকরণ\n• বৃত্তি তথ্য\n• ক্যারিয়ার গাইডেন্স\n\nআপনি আরও কী জানতে চান?'
            };
        }

        return {
            en: 'I understand your question. Could you please provide more details so I can give you the most accurate information? You can also upload relevant documents (PDF or images) for better assistance.',
            bn: 'আমি আপনার প্রশ্ন বুঝতে পারছি। আমি আপনাকে সবচেয়ে সঠিক তথ্য দিতে পারি তার জন্য অনুগ্রহ করে আরও বিস্তারিত প্রদান করুন? আপনি ভালো সহায়তার জন্য প্রাসঙ্গিক নথি (PDF বা ছবি) আপলোড করতে পারেন।'
        };
    };

    const generateBanglaResponse = (message, files) => {
        // For Bangla, we can reuse the same logic but prioritize Bangla response
        return generateEnglishResponse(message, files);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const clearChat = () => {
        setMessages([
            {
                id: 1,
                type: 'bot',
                text: 'Chat cleared. How can I help you today?',
                textBn: 'চ্যাট পরিষ্কার করা হয়েছে। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
                timestamp: new Date(),
            },
        ]);
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    return (
        <>
            {/* Floating Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="ai-assistant-fab"
                        onClick={() => setIsOpen(true)}
                        aria-label="Open AI Assistant"
                    >
                        <MessageCircle className="fab-icon" />
                        <span className="fab-badge">AI</span>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            height: isMinimized ? 'auto' : '600px'
                        }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className={`ai-assistant-window ${isMinimized ? 'minimized' : ''}`}
                    >
                        {/* Header */}
                        <div className="ai-assistant-header">
                            <div className="header-left">
                                <div className="bot-avatar">
                                    <Bot className="bot-icon" />
                                </div>
                                <div className="header-info">
                                    <h3 className="header-title">AI Learning Assistant</h3>
                                    <span className="header-status">
                                        <span className="status-dot"></span>
                                        Online
                                    </span>
                                </div>
                            </div>
                            <div className="header-actions">
                                <button
                                    className="language-toggle"
                                    onClick={() => setLanguage(prev => prev === 'en' ? 'bn' : 'en')}
                                    title={`Switch to ${language === 'en' ? 'Bangla' : 'English'}`}
                                >
                                    <Globe className="action-icon" />
                                    <span className="language-label">{language === 'en' ? 'EN' : 'বাং'}</span>
                                </button>
                                <button
                                    className="header-action-button"
                                    onClick={clearChat}
                                    title="Clear chat"
                                >
                                    <Trash2 className="action-icon" />
                                </button>
                                <button
                                    className="header-action-button"
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    title={isMinimized ? 'Maximize' : 'Minimize'}
                                >
                                    {isMinimized ? (
                                        <Maximize2 className="action-icon" />
                                    ) : (
                                        <Minimize2 className="action-icon" />
                                    )}
                                </button>
                                <button
                                    className="header-action-button"
                                    onClick={() => setIsOpen(false)}
                                    title="Close"
                                >
                                    <X className="action-icon" />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        {!isMinimized && (
                            <>
                                <div className="ai-assistant-messages">
                                    {messages.map((message) => (
                                        <motion.div
                                            key={message.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`message ${message.type}`}
                                        >
                                            <div className="message-avatar">
                                                {message.type === 'bot' ? (
                                                    <Bot className="avatar-icon bot" />
                                                ) : (
                                                    <User className="avatar-icon user" />
                                                )}
                                            </div>
                                            <div className="message-content">
                                                <div className="message-bubble">
                                                    <p className="message-text">
                                                        {language === 'bn' && message.textBn ? message.textBn : message.text}
                                                    </p>
                                                    {message.files && message.files.length > 0 && (
                                                        <div className="message-files">
                                                            {message.files.map(file => (
                                                                <div key={file.id} className="message-file-item">
                                                                    {file.preview ? (
                                                                        <img src={file.preview} alt={file.name} className="file-preview-img" />
                                                                    ) : (
                                                                        <FileText className="file-icon" />
                                                                    )}
                                                                    <div className="file-info">
                                                                        <span className="file-name">{file.name}</span>
                                                                        <span className="file-size">{formatFileSize(file.size)}</span>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                                <span className="message-time">
                                                    {message.timestamp.toLocaleTimeString('en-BD', { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                    {isTyping && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="message bot"
                                        >
                                            <div className="message-avatar">
                                                <Bot className="avatar-icon bot" />
                                            </div>
                                            <div className="message-content">
                                                <div className="message-bubble typing">
                                                    <div className="typing-indicator">
                                                        <span></span>
                                                        <span></span>
                                                        <span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* File Upload Preview */}
                                {uploadedFiles.length > 0 && (
                                    <div className="upload-preview">
                                        {uploadedFiles.map(file => (
                                            <div key={file.id} className="upload-preview-item">
                                                {file.preview ? (
                                                    <img src={file.preview} alt={file.name} className="preview-img" />
                                                ) : (
                                                    <div className="preview-placeholder">
                                                        <FileText className="placeholder-icon" />
                                                    </div>
                                                )}
                                                <button
                                                    className="remove-file-button"
                                                    onClick={() => removeFile(file.id)}
                                                >
                                                    <X className="remove-icon" />
                                                </button>
                                                <span className="preview-name">{file.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Input Area */}
                                <div className="ai-assistant-input">
                                    <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
                                        <input {...getInputProps()} />
                                        <button
                                            type="button"
                                            className="attach-button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                fileInputRef.current?.click();
                                            }}
                                            title="Attach file"
                                        >
                                            <Paperclip className="attach-icon" />
                                        </button>
                                    </div>
                                    <textarea
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder={language === 'en' ? "Type your message..." : "আপনার বার্তা টাইপ করুন..."}
                                        className="message-input"
                                        rows={1}
                                    />
                                    <button
                                        onClick={handleSendMessage}
                                        className="send-button"
                                        disabled={!inputMessage.trim() && uploadedFiles.length === 0}
                                        title="Send message"
                                    >
                                        <Send className="send-icon" />
                                    </button>
                                </div>

                                {/* Quick Actions */}
                                <div className="quick-actions">
                                    <button
                                        className="quick-action-button"
                                        onClick={() => setInputMessage(language === 'en' ? 'Help me with admissions' : 'ভর্তিতে আমাকে সাহায্য করুন')}
                                    >
                                        {language === 'en' ? 'Admissions' : 'ভর্তি'}
                                    </button>
                                    <button
                                        className="quick-action-button"
                                        onClick={() => setInputMessage(language === 'en' ? 'Check my results' : 'আমার ফলাফল দেখুন')}
                                    >
                                        {language === 'en' ? 'Results' : 'ফলাফল'}
                                    </button>
                                    <button
                                        className="quick-action-button"
                                        onClick={() => setInputMessage(language === 'en' ? 'Find textbooks' : 'পাঠ্যপুস্তক খুঁজুন')}
                                    >
                                        {language === 'en' ? 'Textbooks' : 'পাঠ্যপুস্তক'}
                                    </button>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default EnhancedAIAssistant;
