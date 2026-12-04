"use client";

import { useEffect } from "react";

export default function NotFound() {
    useEffect(() => {
        const KEY = "__404_retry";
        const MAX_ATTEMPTS = 5;

        const attempts = Number(sessionStorage.getItem(KEY) || "0");
        if (attempts >= MAX_ATTEMPTS) {
            sessionStorage.removeItem(KEY);
            window.location.replace("/");
            return;
        }

        sessionStorage.setItem(KEY, String(attempts + 1));
        const t = setTimeout(() => window.location.reload(), 800);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#2a0a10] z-50">
            <div className="loader"></div>
        </div>
    );
}
