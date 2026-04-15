import { useRef, useState } from 'react';
import ResumeForm from './ResumeForm';
import ResumeAnalysis from './ResumeAnalysis';
import ResumeTemplate from './ResumeTemplate';
import { useReactToPrint } from 'react-to-print';
import { generateWord } from '../utils/generateWord';
import { LayoutTemplate, Sparkles, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ResumeArchitect = () => {
    const { user } = useAuth();
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(null);
    const [selectedTemplate, setSelectedTemplate] = useState('modern');
    const [showPreview, setShowPreview] = useState(false);

    // Ref for the printable component
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
        documentTitle: `Resume_${formData?.fullName || 'Untitled'}`,
    });

    const handleDownloadWord = () => {
        if (formData) {
            generateWord(formData, selectedTemplate);
        }
    };

    const handleAnalyze = async (data) => {
        setFormData(data);
        setLoading(true);
        setAnalysis(null);
        setShowPreview(true);

        try {
            const response = await fetch('/api/resume/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.token}`
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const result = await response.json();
            setAnalysis(result);
        } catch (error) {
            console.error('Error fetching analysis:', error);
            // Fallback for demo purposes
            const skillCount = data.skills.length;
            const baseScore = 70;
            const randomVariance = Math.floor(Math.random() * 15);
            const calculatedScore = Math.min(98, Math.max(65, baseScore + (skillCount * 2) + randomVariance));

            setAnalysis({
                isDemo: true,
                matchScore: calculatedScore,
                missingKeywords: ["Leadership", "Agile", "Cloud Architecture"],
                profileSummaryAndSuggestions: "Mock Analysis: Strong technical foundation. Consider adding more soft skills."
            });
        } finally {
            setLoading(false);
        }
    };

    const templates = [
        { id: 'modern', name: 'Modern', color: 'bg-pink-500' },
        { id: 'classic', name: 'Classic', color: 'bg-gray-700' },
        { id: 'creative', name: 'Creative', color: 'bg-yellow-500' },
    ];

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in">
            <header className="text-center mb-12">
                <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-600 mb-2">AI Resume Architect</h1>
                <p className="text-xl text-zinc-400">
                    Hello, <span className="text-pink-400 font-bold">{user?.username}</span>! Optimize your resume for the ATS era.
                </p>
            </header>

            <main className="grid lg:grid-cols-2 gap-12 items-start">
                <section className="space-y-8">
                    <ResumeForm onAnalyze={handleAnalyze} />
                    <ResumeAnalysis analysis={analysis} isLoading={loading} />
                </section>

                {showPreview && (
                    <section className="animate-fade-in space-y-6">
                        <div className="bg-zinc-800 rounded-2xl p-6 border border-zinc-700 shadow-xl">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
                                    <LayoutTemplate className="text-pink-400" size={28} />
                                    Select Template
                                </h2>
                                <div className="flex items-center gap-2 text-sm text-zinc-400 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-700">
                                    <Sparkles size={14} className="text-yellow-400" />
                                    <span>AI Enhanced Layouts</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3 mb-8">
                                {templates.map(t => (
                                    <button
                                        key={t.id}
                                        onClick={() => setSelectedTemplate(t.id)}
                                        className={`relative group rounded-xl p-5 transition-all duration-300 border-2 text-left flex items-center gap-4 overflow-hidden ${selectedTemplate === t.id
                                            ? 'border-pink-500 bg-pink-900/20 shadow-lg shadow-pink-500/20 ring-2 ring-pink-500/50'
                                            : 'border-zinc-700 bg-zinc-700/50 hover:border-zinc-500 hover:bg-zinc-700'
                                            }`}
                                    >
                                        <div className={`w-3 h-full absolute left-0 top-0 ${t.color}`}></div>
                                        <div className="pl-2 flex-1">
                                            <span className={`block font-bold text-xl ${selectedTemplate === t.id ? 'text-white' : 'text-zinc-300'}`}>
                                                {t.name}
                                            </span>
                                            <span className="text-sm text-zinc-400">
                                                {t.id === 'modern' ? 'Clean & Professional' : t.id === 'classic' ? 'Timeless Generic' : 'Bold & Unique'}
                                            </span>
                                        </div>
                                        {selectedTemplate === t.id && (
                                            <div className="text-pink-400 font-bold">✓</div>
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-col gap-4 bg-zinc-900/50 p-6 rounded-xl border border-zinc-700/50 backdrop-blur-sm">
                                <div className="text-zinc-300 text-sm">
                                    <strong className="text-white block text-lg mb-1">Ready to Download</strong>
                                    Your resume is formatted and ready for ATS.
                                </div>
                                <div className="w-full">
                                    <button
                                        onClick={handleDownloadWord}
                                        className="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white px-6 py-4 rounded-xl flex items-center justify-center gap-3 font-bold text-lg shadow-lg hover:shadow-pink-500/25 transition-all transform hover:-translate-y-1 active:scale-95"
                                    >
                                        <FileText size={24} />
                                        Download Word Document
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-200/5 rounded-xl p-1 backdrop-blur-sm border border-white/5">
                            <div className="overflow-hidden rounded-lg bg-zinc-500/10 flex justify-center py-8">
                                <div className="origin-top transform scale-[0.65] sm:scale-[0.75] shadow-2xl" style={{ backgroundColor: 'white' }}>
                                    <div ref={componentRef} style={{ backgroundColor: 'white' }}>
                                        <ResumeTemplate data={formData} template={selectedTemplate} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};

export default ResumeArchitect;
