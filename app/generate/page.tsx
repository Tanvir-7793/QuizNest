"use client";

import { useState } from 'react';
import { Brain, Sparkles, Loader2, Wand2, BookOpen, Layers, BarChart } from 'lucide-react';
import QuizViewer from '@/components/QuizViewer';
import { Question } from '@/data/questions';

export default function GenerateQuiz() {
    const [topic, setTopic] = useState('');
    const [subtopics, setSubtopics] = useState('');
    const [questionCount, setQuestionCount] = useState(10);
    const [difficulty, setDifficulty] = useState('Medium');

    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedQuestions, setGeneratedQuestions] = useState<Question[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic.trim()) return;

        setIsGenerating(true);
        setError(null);

        try {
            const res = await fetch('/api/generate-quiz', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    topic,
                    subtopics: subtopics || 'General aspects',
                    questionCount,
                    difficulty,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Failed to generate quiz');
            }

            if (data.questions && data.questions.length > 0) {
                setGeneratedQuestions(data.questions);
            } else {
                throw new Error('Invalid quiz format received from AI. Please try again.');
            }
        } catch (err) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : 'An error occurred while generating the quiz. Please try again.';
            setError(errorMessage);
        } finally {
            setIsGenerating(false);
        }
    };

    if (generatedQuestions) {
        return (
            <div className="flex-1 w-full flex flex-col items-center justify-center p-6 md:p-8">
                <QuizViewer questions={generatedQuestions} topicTitle={`${topic} (AI)`} />
            </div>
        );
    }

    return (
        <div className="flex-1 p-6 md:p-8 lg:p-12 max-w-4xl w-full mx-auto animate-in fade-in zoom-in duration-500">
            <div className="flex flex-col gap-2 mb-10">
                <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                        <Wand2 className="h-6 w-6" />
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-400">
                        AI Quiz Generator
                    </h1>
                </div>
                <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
                    Enter any topic and let our AI craft a custom quiz perfectly tailored to your specifications.
                </p>
            </div>

            <div className="bg-white dark:bg-[#111111] rounded-3xl p-6 md:p-8 shadow-xl shadow-indigo-500/5 hover:shadow-indigo-500/10 transition-shadow border border-black/5 dark:border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-48 w-48 -translate-y-24 translate-x-24 rounded-full bg-linear-to-bl from-purple-500/20 to-transparent blur-3xl"></div>

                {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 border border-red-100 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400 font-medium text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleGenerate} className="flex flex-col gap-6 relative z-10">

                    <div className="flex flex-col gap-2">
                        <label htmlFor="topic" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-purple-500" />
                            Main Topic
                        </label>
                        <input
                            id="topic"
                            required
                            disabled={isGenerating}
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. Astrophysics, European History, Quantum Computing..."
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 focus:border-purple-500 dark:focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 dark:focus:ring-purple-500/10 outline-none transition-all placeholder:text-slate-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="subtopics" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-purple-500" />
                            Specific Subtopics (Optional)
                        </label>
                        <input
                            id="subtopics"
                            disabled={isGenerating}
                            value={subtopics}
                            onChange={(e) => setSubtopics(e.target.value)}
                            placeholder="e.g. Black holes, Gravity, Telescopes..."
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 focus:border-purple-500 dark:focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 dark:focus:ring-purple-500/10 outline-none transition-all placeholder:text-slate-400"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="difficulty" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                <BarChart className="w-4 h-4 text-purple-500" />
                                Difficulty Level
                            </label>
                            <select
                                id="difficulty"
                                disabled={isGenerating}
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 focus:border-purple-500 dark:focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all appearance-none cursor-pointer"
                            >
                                <option value="Easy">Easy (Beginner)</option>
                                <option value="Medium">Medium (Intermediate)</option>
                                <option value="Hard">Hard (Advanced)</option>
                                <option value="Expert">Expert (Professional)</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="questions" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                <Brain className="w-4 h-4 text-purple-500" />
                                Number of Questions ({questionCount})
                            </label>
                            <input
                                id="questions"
                                type="range"
                                min="5"
                                max="20"
                                step="5"
                                disabled={isGenerating}
                                value={questionCount}
                                onChange={(e) => setQuestionCount(Number(e.target.value))}
                                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer mt-3 accent-purple-600"
                            />
                            <div className="flex justify-between text-xs text-slate-400 font-medium">
                                <span>5 Qs</span>
                                <span>20 Qs</span>
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isGenerating || !topic.trim()}
                        className="mt-6 flex w-full md:w-auto h-14 md:px-10 items-center justify-center gap-2 rounded-xl bg-purple-600 font-bold text-white transition-all hover:bg-purple-700 hover:shadow-xl hover:shadow-purple-600/25 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mx-auto"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="h-5 w-5 animate-spin" />
                                Generating with AI...
                            </>
                        ) : (
                            <>
                                <Sparkles className="h-5 w-5" />
                                Generate Custom Quiz
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
