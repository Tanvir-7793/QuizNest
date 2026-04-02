import { QUIZ_DATA } from '@/data/questions';
import QuizViewer from '@/components/QuizViewer';
import { notFound } from 'next/navigation';

// For typing the topic titles
const TOPIC_TITLES: Record<string, string> = {
    'gk': 'General Knowledge',
    'c': 'C Programming',
    'cpp': 'C++',
    'java': 'Java',
    'python': 'Python',
    'github': 'GitHub & Git',
    'oops': 'OOPs Concepts',
    'js': 'JavaScript',
    'indian-history': 'Indian History'
};

export default async function QuizPage({ params }: { params: Promise<{ topicId: string }> }) {
    const resolvedParams = await params;
    const { topicId } = resolvedParams;

    const questions = QUIZ_DATA[topicId];
    if (!questions) {
        notFound();
    }

    const topicTitle = TOPIC_TITLES[topicId] || 'Quiz';

    return (
        <div className="flex min-h-screen w-full flex-col font-sans bg-slate-50 dark:bg-[#0a0a0a]">
            <main className="flex-1 flex flex-col items-center justify-center p-4">
                <QuizViewer questions={questions} topicTitle={topicTitle} />
            </main>
        </div>
    );
}
