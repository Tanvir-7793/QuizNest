"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, LayoutDashboard, Brain, Bot, Menu, X, PlusCircle, User, LogOut, LogIn } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { user, signOut } = useAuth();

    return (
        <>
            <div className="md:hidden sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-black/5 dark:border-white/5 bg-white/70 dark:bg-[#0a0a0a]/70 backdrop-blur-xl px-4 py-2">
                <Link href="/" className="flex items-center gap-2 group outline-none">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                        QuizNest
                    </span>
                </Link>
                <button onClick={() => setIsOpen(!isOpen)} className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400 transition-colors">
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {isOpen && (
                <div className="md:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm dark:bg-black/60" onClick={() => setIsOpen(false)} />
            )}

            <aside className={`
        fixed md:sticky top-0 md:top-0 left-0 z-50 h-dvh w-72 flex flex-col border-r border-black/5 dark:border-white/5 bg-white dark:bg-[#0a0a0a] transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
                <div className="hidden md:flex h-20 items-center px-6 border-b border-black/5 dark:border-white/5">
                    <Link href="/" className="flex items-center gap-3 group outline-none">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform duration-300">
                            <Sparkles className="h-5 w-5" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                            QuizNest
                        </span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto py-8 px-4 flex flex-col gap-6">
                    <div className="md:hidden px-2">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Menu</span>
                    </div>

                    <nav className="flex flex-col gap-2">
                        <Link href="/" onClick={() => setIsOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${pathname === '/' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-slate-800'}`}>
                            <LayoutDashboard className="w-5 h-5" />
                            Dashboard
                        </Link>
                        <Link href="/quizzes" onClick={() => setIsOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${pathname === '/quizzes' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-slate-800'}`}>
                            <Brain className="w-5 h-5" />
                            Quizzes
                        </Link>
                        <Link href="/generate" onClick={() => setIsOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${pathname === '/generate' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-slate-800'}`}>
                            <Bot className="w-5 h-5" />
                            AI Quiz Generator
                        </Link>
                    </nav>
                </div>

                <div className="p-4 border-t border-black/5 dark:border-white/5 flex flex-col gap-4">
                    <button className="flex w-full h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/25 active:scale-95">
                        <PlusCircle className="h-5 w-5" />
                        <span>Create Quiz</span>
                    </button>

                    {/* User Auth Section */}
                    <div className="space-y-2">
                        {user ? (
                            <div className="flex flex-col gap-2">
                                <div className="px-4 py-2 text-xs font-semibold text-slate-500 truncate">
                                    {user.email}
                                </div>
                                <button onClick={() => { signOut(); setIsOpen(false); }} className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-red-500/10 w-full text-left">
                                    <LogOut className="w-5 h-5" />
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" onClick={() => setIsOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${pathname === '/login' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-slate-800'}`}>
                                <LogIn className="w-5 h-5" />
                                Log In
                            </Link>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
}
