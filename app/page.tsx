"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { Target, Trophy, Clock, BrainCircuit, ArrowRight, Activity, CalendarDays } from 'lucide-react';

export interface QuizHistoryEntry {
  topic: string;
  score: number;
  total: number;
  date: string;
}

export default function Dashboard() {
  const [history, setHistory] = useState<QuizHistoryEntry[]>([]);
  const [isClient, setIsClient] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    let isMounted = true;
    const fetchHistory = async () => {
      if (!user) return;
      try {
        const q = query(collection(db, 'quiz_history'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        const docs = snapshot.docs.map(doc => doc.data() as QuizHistoryEntry);

        // Sort newest first naturally
        docs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        if (isMounted) {
          setHistory(docs);
          setIsClient(true);
        }
      } catch (e) {
        console.error("Failed to load history", e);
        if (isMounted) setIsClient(true); // Stop loading indicator regardless
      }
    };
    fetchHistory();
    return () => { isMounted = false; };
  }, [user]);

  // Quick stats
  const totalCompleted = history.length;
  const bestScorePercentage = history.length > 0
    ? Math.max(...history.map(h => (h.score / h.total) * 100))
    : 0;

  return (
    <div className="flex min-h-screen w-full flex-col font-sans">
      <main className="flex-1 p-6 md:p-8 lg:p-12 max-w-7xl mx-auto w-full animate-in fade-in duration-500">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
              Your Dashboard 🚀
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mt-2">
              Track your progress and dive back into testing your knowledge.
            </p>
          </div>
          <Link href="/quizzes" className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition duration-300 w-fit">
            Take a Quiz <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* STATS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

          <div className="bg-white dark:bg-[#111111] p-6 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm flex items-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <BrainCircuit className="h-8 w-8" />
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Quizzes Available</p>
              <h2 className="text-3xl font-extrabold mt-1">9 <span className="text-sm font-semibold text-slate-400">+ AI</span></h2>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111111] p-6 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm flex items-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Target className="h-8 w-8" />
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Quizzes Completed</p>
              <h2 className="text-3xl font-extrabold mt-1">{isClient ? totalCompleted : '-'}</h2>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111111] p-6 rounded-3xl border border-black/5 dark:border-white/5 shadow-sm flex items-center gap-6">
            <div className="h-16 w-16 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Trophy className="h-8 w-8" />
            </div>
            <div>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Best Performance</p>
              <h2 className="text-3xl font-extrabold mt-1">{isClient && totalCompleted > 0 ? `${bestScorePercentage.toFixed(0)}%` : 'N/A'}</h2>
            </div>
          </div>

        </div>

        {/* HISTORY TABLE */}
        <div className="bg-white dark:bg-[#111111] rounded-3xl border border-black/5 dark:border-white/5 shadow-sm overflow-hidden">
          <div className="p-6 md:p-8 border-b border-black/5 dark:border-white/5 flex items-center gap-3">
            <Activity className="w-6 h-6 text-indigo-500" />
            <h3 className="text-xl font-bold">Recent History</h3>
          </div>

          <div className="p-6 md:p-8">
            {!isClient ? (
              <div className="h-24 flex items-center justify-center text-slate-400 font-medium animate-pulse">Loading history...</div>
            ) : history.length === 0 ? (
              <div className="text-center py-10 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
                <Clock className="h-12 w-12 text-slate-300 dark:text-slate-600 mb-4" />
                <h4 className="text-lg font-bold text-slate-700 dark:text-slate-200 mb-2">No quizzes completed yet</h4>
                <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-sm">Tap into the Quizzes tab or generate a custom AI quiz to get started tracing your rank.</p>
                <Link href="/quizzes" className="px-6 py-2.5 bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 font-semibold rounded-lg hover:bg-indigo-100 transition">
                  Browse Quizzes
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-black/5 dark:border-white/5">
                      <th className="pb-4 font-semibold text-slate-500 dark:text-slate-400">Topic</th>
                      <th className="pb-4 font-semibold text-slate-500 dark:text-slate-400 text-center">Score</th>
                      <th className="pb-4 font-semibold text-slate-500 dark:text-slate-400 text-right">Date & Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((entry, idx) => {
                      const d = new Date(entry.date);
                      const isHigh = (entry.score / entry.total) >= 0.7;
                      return (
                        <tr key={idx} className="border-b border-black/5 dark:border-white/5 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="py-5 font-bold text-slate-800 dark:text-slate-200">{entry.topic}</td>
                          <td className="py-5 text-center">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${isHigh ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                              {entry.score} / {entry.total}
                            </span>
                          </td>
                          <td className="py-5 text-right text-slate-500 dark:text-slate-400 flex flex-col items-end gap-1">
                            <div className="flex items-center gap-1.5 text-sm font-medium">
                              <CalendarDays className="w-4 h-4" />
                              {d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                            <span className="text-xs">{d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

      </main>
    </div>
  );
}
