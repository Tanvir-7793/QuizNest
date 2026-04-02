import { BrainCircuit, BookType, Hash, Coffee, FileCode2, GitBranch, Boxes, FileJson, Landmark, Play } from 'lucide-react';
import Link from 'next/link';

export const QUIZ_TOPICS = [
    { id: 'gk', title: 'General Knowledge', icon: BrainCircuit, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500/10 dark:bg-blue-500/20' },
    { id: 'c', title: 'C Programming', icon: Hash, color: 'text-zinc-700 dark:text-zinc-300', bg: 'bg-zinc-500/10 dark:bg-zinc-500/20' },
    { id: 'cpp', title: 'C++', icon: FileCode2, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-500/10 dark:bg-indigo-500/20' },
    { id: 'java', title: 'Java', icon: Coffee, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-500/10 dark:bg-orange-500/20' },
    { id: 'python', title: 'Python', icon: BookType, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-500/10 dark:bg-yellow-500/20' },
    { id: 'github', title: 'GitHub & Git', icon: GitBranch, color: 'text-neutral-800 dark:text-neutral-200', bg: 'bg-neutral-500/10 dark:bg-neutral-500/20' },
    { id: 'oops', title: 'OOPs Concepts', icon: Boxes, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10 dark:bg-rose-500/20' },
    { id: 'js', title: 'JavaScript', icon: FileJson, color: 'text-amber-500 dark:text-amber-400', bg: 'bg-amber-400/10 dark:bg-amber-400/20' },
    { id: 'indian-history', title: 'Indian History', icon: Landmark, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10 dark:bg-emerald-500/20' },
];

export default function Quizzes() {
    return (
        <div className="flex min-h-screen w-full flex-col font-sans">
            <main className="flex-1 p-6 md:p-8 lg:p-12 max-w-7xl mx-auto w-full animate-in fade-in zoom-in duration-500">
                <div className="flex flex-col gap-2 mb-10">
                    <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
                        Available Quizzes
                    </h1>
                    <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mt-2">
                        Select an explicit topic below to test your domain expertise.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {QUIZ_TOPICS.map((topic) => (
                        <Link key={topic.id} href={`/quiz/${topic.id}`}>
                            <div className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-black/5 dark:border-white/5 bg-white dark:bg-[#111111] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/30 dark:hover:border-indigo-400/30">
                                <div className="absolute top-0 right-0 h-32 w-32 -translate-y-16 translate-x-16 rounded-full bg-linear-to-bl from-indigo-500/10 to-transparent blur-2xl transition-all duration-500 group-hover:scale-150"></div>

                                <div className="relative mb-6 flex items-center gap-4">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${topic.bg} ${topic.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                                        <topic.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                        {topic.title}
                                    </h3>
                                </div>

                                <div className="relative mt-auto flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-4">
                                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                        10 Questions • 15s Timer
                                    </span>
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/10 dark:text-indigo-400 dark:group-hover:bg-indigo-500 dark:group-hover:text-white shadow-sm">
                                        <Play className="h-4 w-4 fill-current ml-0.5" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
