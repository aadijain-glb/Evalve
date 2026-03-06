"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
    { href: "/personal", label: "Student" },
    { href: "/setup", label: "Setup" },
    { href: "/#features", label: "Features" },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "nav-scrolled py-3" : "py-5 border-b border-[#1a1a1a]/10"
                }`}
        >
            <div className="flex items-center justify-between px-16 max-w-[1400px] mx-auto">
                <Link href="/" className="flex items-center gap-3 logo-hover">
                    <span className="text-xl font-bold text-[#1a1a1a] tracking-tight">Evalvue</span>
                </Link>

                <div className="flex items-center gap-8">
                    {navLinks.map((link) => {
                        const isActive =
                            pathname === link.href ||
                            (link.href === "/interview" && pathname.startsWith("/interview")) ||
                            (link.href === "/enterprise" && pathname.startsWith("/enterprise"));

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative group inline-block transition-colors font-mono-accent text-xs ${isActive
                                    ? "text-[#1a1a1a] font-semibold"
                                    : "text-[#6b6b6b] hover:text-[#1a1a1a]"
                                    }`}
                            >
                                {link.label}
                                <span
                                    className={`absolute -bottom-1 left-0 h-[2px] bg-[#16a34a] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                                        }`}
                                />
                            </Link>
                        );
                    })}
                    <Link
                        href="/setup"
                        className="px-5 py-2 bg-[#1a1a1a] text-white text-xs font-mono-accent rounded-md hover:bg-[#333] transition-all"
                    >
                        Dashboard
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
