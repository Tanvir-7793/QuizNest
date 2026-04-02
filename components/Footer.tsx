import { Sparkles, User, MessageCircle, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-black/5 dark:border-white/5 bg-slate-50 dark:bg-[#0a0a0a] py-8 md:py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <Link href="/" className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity outline-none group">
                        <Sparkles className="h-5 w-5 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform" />
                        <span className="font-bold tracking-tight text-slate-900 dark:text-slate-100">QuizNest</span>
                    </Link>
                    <p className="text-sm text-slate-500 dark:text-slate-400 text-center md:text-left max-w-sm">
                        AI-powered quiz generation platform. Test your knowledge across multiple domains in seconds.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-200 dark:hover:text-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
                        <User className="h-5 w-5" />
                        <span className="sr-only">Account</span>
                    </Link>
                    <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors shadow-sm">
                        <MessageCircle className="h-5 w-5" />
                        <span className="sr-only">Contact</span>
                    </Link>
                    <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full text-slate-400 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors shadow-sm">
                        <Briefcase className="h-5 w-5" />
                        <span className="sr-only">Careers</span>
                    </Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-6 mt-8 pt-8 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
                    © {new Date().getFullYear()} QuizNest. All rights reserved.
                </p>
                <div className="flex gap-4 md:gap-6 text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">
                    <Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</Link>
                    <Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact Us</Link>
                </div>
            </div>
        </footer>
    );
}
