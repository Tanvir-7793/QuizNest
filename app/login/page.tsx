"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Brain, ArrowRight, Loader2, Mail, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const { user } = useAuth();

    // Redirect to dashboard proactively if already authed
    if (user && typeof window !== 'undefined') {
        router.push('/');
        return null; // Prevents flashing login
    }

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push('/'); // Redirecting on explicit success effectively
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error(err);
            if (err.code === 'auth/invalid-credential') {
                setError('Invalid email or password combination.');
            } else {
                setError(err.message || 'Failed to login. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full flex-col font-sans items-center justify-center bg-slate-50 dark:bg-[#0a0a0a] p-4 text-slate-800 dark:text-slate-200">
            <div className="w-full max-w-md bg-white dark:bg-[#111111] p-8 md:p-10 rounded-3xl shadow-xl shadow-indigo-500/5 border border-black/5 dark:border-white/5 animate-in fade-in zoom-in duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-48 w-48 -translate-y-24 translate-x-24 rounded-full bg-linear-to-bl from-indigo-500/20 to-transparent blur-3xl"></div>

                <div className="relative z-10">
                    <div className="flex justify-center mb-8">
                        <div className="h-16 w-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
                            <Brain className="h-8 w-8 text-white" />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold tracking-tight mb-2">Welcome Back!</h1>
                        <p className="text-slate-500 dark:text-slate-400">Enter your credentials to access your secure QuizNest account.</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 border border-red-100 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400 font-medium text-sm text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Mail className="w-4 h-4 text-indigo-500" /> Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Lock className="w-4 h-4 text-indigo-500" /> Password
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="mt-4 flex w-full h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/25 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400 font-medium">
                        Don&apos;t have an account?{' '}
                        <Link href="/signup" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                            Create explicit account
                        </Link>
                    </div>
                </div>
            </div>

            <Link href="/" className="mt-8 text-sm font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                ← Return to Home
            </Link>
        </div>
    );
}
