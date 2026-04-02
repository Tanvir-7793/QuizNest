"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Question } from '@/data/questions';
import { Timer, ArrowRight, ArrowLeft, Home, RotateCcw, CheckCircle2, XCircle, Brain } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

interface QuizViewerProps {
    questions: Question[];
    topicTitle: string;
}

export default function QuizViewer({ questions, topicTitle }: QuizViewerProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number | null>>({});
    const [timeLeft, setTimeLeft] = useState(15);
    const [isFinished, setIsFinished] = useState(false);
    const hasSavedRef = useRef(false);
    const { user } = useAuth();

    const currentQuestion = questions[currentIndex];
    const isAnswered = answers[currentIndex] !== undefined;
    const selectedOption = answers[currentIndex];
    const isChecking = isAnswered;

    // Calculate score based on answers mapping
    const score = useMemo(() => {
        return Object.entries(answers).reduce((total, [index, selected]) => {
            const numIndex = Number(index);
            if (selected === questions[numIndex].correctAnswerIndex) {
                return total + 1;
            }
            return total;
        }, 0);
    }, [answers, questions]);

    const handleNext = useCallback(() => {
        if (!isAnswered) {
            // Mark as skipped (null) if going next without answering
            setAnswers(prev => ({ ...prev, [currentIndex]: null }));
        }

        if (currentIndex < questions.length - 1) {
            setCurrentIndex((prev) => prev + 1);
            setTimeLeft(15);
        } else {
            setIsFinished(true);
        }
    }, [currentIndex, isAnswered, questions.length]);

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    // Auto Next when answering (1.5s delay)
    useEffect(() => {
        if (isAnswered && !isFinished && currentIndex < questions.length - 1) {
            // Only auto-proceed if they just answered it and we are on the current max index
            // If they are looking at history, do not auto proceed.
            const maxAnsweredIndex = Math.max(...Object.keys(answers).map(Number));
            if (currentIndex === maxAnsweredIndex && answers[currentIndex] !== null) {
                const timeout = setTimeout(() => {
                    setCurrentIndex((prev) => prev + 1);
                    setTimeLeft(15);
                }, 1500);
                return () => clearTimeout(timeout);
            }
        }
    }, [isAnswered, isFinished, currentIndex, questions.length, answers]);

    // Timer Effect
    useEffect(() => {
        if (isFinished || isAnswered) return;

        if (timeLeft <= 0) {
            const timeout = setTimeout(() => handleNext(), 0);
            return () => clearTimeout(timeout);
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isFinished, isAnswered, handleNext]);

    const handleOptionSelect = (optionIndex: number) => {
        if (isAnswered) return;
        setAnswers(prev => ({ ...prev, [currentIndex]: optionIndex }));
    };

    const restartQuiz = () => {
        setCurrentIndex(0);
        setAnswers({});
        setTimeLeft(15);
        setIsFinished(false);
        hasSavedRef.current = false;
    };

    // Save final stats to Firestore on finish
    useEffect(() => {
        if (isFinished && !hasSavedRef.current && user) {
            hasSavedRef.current = true;
            const saveToFirestore = async () => {
                try {
                    await addDoc(collection(db, 'quiz_history'), {
                        userId: user.uid,
                        topic: topicTitle,
                        score,
                        total: questions.length,
                        date: new Date().toISOString()
                    });
                } catch (e) {
                    console.error("Failed to save quiz history", e);
                }
            };
            saveToFirestore();
        }
    }, [isFinished, score, questions.length, topicTitle, user]);

    if (isFinished) {
        const percentage = Math.round((score / questions.length) * 100);
        return (
            <div className="w-full max-w-2xl bg-white dark:bg-[#111111] rounded-3xl p-8 shadow-xl border border-black/5 dark:border-white/5 text-center animate-in fade-in zoom-in duration-500">
                <div className="flex justify-center mb-6">
                    <div className="h-24 w-24 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <Brain className="h-12 w-12" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-8">Here is how you performed in {topicTitle}</p>

                <div className="text-6xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-8">
                    {score} <span className="text-3xl text-slate-400">/ {questions.length}</span>
                </div>

                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-4 mb-8 overflow-hidden">
                    <div
                        className="bg-indigo-600 h-4 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${percentage}%` }}
                    />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                        onClick={restartQuiz}
                        className="w-full sm:w-auto px-6 py-3 rounded-full font-medium flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-400 dark:hover:bg-indigo-500/20 transition-colors"
                    >
                        <RotateCcw className="w-5 h-5" /> Retake Quiz
                    </button>
                    <Link
                        href="/"
                        className="w-full sm:w-auto px-6 py-3 rounded-full font-medium flex items-center justify-center gap-2 bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg shadow-indigo-600/25 transition-all"
                    >
                        <Home className="w-5 h-5" /> Back to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-3xl flex flex-col gap-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <Link href="/" className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors flex items-center gap-2 text-sm font-medium">
                    <ArrowLeft className="w-4 h-4" /> Quit
                </Link>
                <div className="px-4 py-1.5 rounded-full bg-white dark:bg-[#111111] border border-black/5 dark:border-white/5 font-semibold text-sm shadow-sm opacity-80">
                    {topicTitle}
                </div>
            </div>

            <div className="w-full flex items-center justify-between mb-2">
                <span className="font-bold text-slate-500">Question {currentIndex + 1} of {questions.length}</span>
                <div className={`flex items-center gap-2 font-bold px-4 py-1.5 rounded-full shadow-sm transition-colors duration-300 ${!isAnswered && timeLeft <= 5 ? 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400' : 'bg-white text-indigo-600 dark:bg-[#111111] dark:text-indigo-400'} border border-black/5 dark:border-white/5`}>
                    <Timer className="w-5 h-5" />
                    <span>00:{isAnswered ? '00' : timeLeft.toString().padStart(2, '0')}</span>
                </div>
            </div>

            <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 mb-4 overflow-hidden relative">
                <div
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-1000 ease-linear"
                    style={{ width: `${isAnswered ? 0 : (timeLeft / 15) * 100}%` }}
                />
            </div>

            <div className="bg-white dark:bg-[#111111] rounded-3xl p-8 shadow-sm border border-black/5 dark:border-white/5 mb-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-48 w-48 -translate-y-24 translate-x-24 rounded-full bg-indigo-500/10 blur-3xl"></div>
                <h2 className="text-2xl font-bold leading-tight relative z-10">{currentQuestion.question}</h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {currentQuestion.options.map((option, index) => {
                    let buttonStateClass = "bg-white dark:bg-[#111111] hover:border-indigo-500/50 hover:shadow-md border-black/5 dark:border-white/5";
                    let icon = null;

                    if (isChecking) {
                        const isCorrect = index === currentQuestion.correctAnswerIndex;
                        const isSelected = selectedOption === index;

                        if (isCorrect) {
                            buttonStateClass = "bg-emerald-50 border-emerald-500 text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/50 dark:text-emerald-400";
                            icon = <CheckCircle2 className="w-6 h-6 text-emerald-500" />;
                        } else if (isSelected) {
                            buttonStateClass = "bg-red-50 border-red-500 text-red-700 dark:bg-red-500/10 dark:border-red-500/50 dark:text-red-400";
                            icon = <XCircle className="w-6 h-6 text-red-500" />;
                        } else {
                            buttonStateClass = "bg-white/50 opacity-50 dark:bg-[#111111]/50 border-black/5 dark:border-white/5";
                        }
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => handleOptionSelect(index)}
                            disabled={isAnswered}
                            className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${buttonStateClass}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${isChecking && index === currentQuestion.correctAnswerIndex
                                    ? 'bg-emerald-500 text-white'
                                    : isChecking && selectedOption === index
                                        ? 'bg-red-500 text-white'
                                        : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-indigo-500/20 dark:group-hover:text-indigo-400'
                                    }`}>
                                    {String.fromCharCode(65 + index)}
                                </div>
                                <span className="font-medium text-lg">{option}</span>
                            </div>
                            {icon}
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center justify-between mt-6 pt-6 border-t border-black/5 dark:border-white/5">
                <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" /> Previous
                </button>
                <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg shadow-indigo-600/20 transition-all"
                >
                    {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'} <ArrowRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
