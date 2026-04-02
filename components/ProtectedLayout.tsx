"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

const publicRoutes = ["/login", "/signup"];

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setIsMounted(true), 0);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        if (isMounted && !loading && !user && !publicRoutes.includes(pathname)) {
            router.push("/login"); // Force redirect to login
        }
    }, [user, loading, pathname, router, isMounted]);

    // Loading state blocking visual flashing while Firebase boots up
    if (!isMounted || loading) {
        return (
            <div className="flex min-h-screen w-full items-center justify-center bg-slate-50 dark:bg-[#0a0a0a]">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent shadow-md"></div>
                    <p className="text-sm font-semibold text-slate-500 animate-pulse">Authenticating securely...</p>
                </div>
            </div>
        );
    }

    // Allow public routes independently of internal layout bounds
    if (publicRoutes.includes(pathname)) {
        return <main className="flex-1 w-full min-h-screen">{children}</main>;
    }

    // Still verifying, block render layout structurally preventing flashes
    if (!user) {
        return null;
    }

    return (
        <div className="flex min-h-screen w-full flex-col md:flex-row">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 min-h-dvh">
                <main className="flex-1 flex flex-col w-full">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
}
