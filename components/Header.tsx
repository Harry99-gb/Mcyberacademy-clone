"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import ReportModal from "@/components/ReportModal";

const NAV_LINKS = [
    {
        name: "Courses",
        href: "/courses",
        hasDropdown: true,
        dropdownItems: [
            { name: "Cybersecurity Certification", href: "/courses/cybersecurity" },
            { name: "1 Year Diploma", href: "/courses/diploma" },
            { name: "Digital Forensics", href: "/courses/forensics" },
            { name: "Bug Bounty", href: "/courses/bug-bounty" }
        ]
    },
    { name: "About-us", href: "#about-us" },
    { name: "Director", href: "/director" },
    {
        name: "Careers",
        href: "/careers",
        hasDropdown: true,
        dropdownItems: [
            { name: "Job Openings", href: "/careers/jobs" },
            { name: "Internships", href: "/careers/internships" },
            { name: "Placement Cell", href: "/careers/placement" }
        ]
    },
    { name: "Contact-Us", href: "#contact-us" },
    { name: "Blogs", href: "/blogs" },
    { name: "Gallery", href: "/gallery" },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled
                        ? "bg-white/80 backdrop-blur-md shadow-sm py-2"
                        : "bg-transparent py-4"
                )}
            >
                <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl md:text-3xl font-bold text-rose-700 tracking-tighter">
                            M CYBER<span className="text-teal-600">ACADEMY</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-6">
                        {NAV_LINKS.map((link) => (
                            <div
                                key={link.name}
                                className="relative group"
                                onMouseEnter={() => setActiveDropdown(link.name)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                <Link
                                    href={link.href}
                                    className="font-medium text-gray-700 hover:text-rose-700 transition-colors flex items-center gap-1 py-4"
                                >
                                    {link.name}
                                    {link.hasDropdown && (
                                        <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", activeDropdown === link.name ? "rotate-180" : "")} />
                                    )}
                                </Link>

                                {/* Desktop Dropdown */}
                                {link.hasDropdown && (
                                    <div className={cn(
                                        "absolute top-full left-0 w-64 bg-white shadow-xl rounded-lg overflow-hidden transition-all duration-200 transform origin-top-left border border-gray-100",
                                        activeDropdown === link.name ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"
                                    )}>
                                        <div className="py-2">
                                            {link.dropdownItems?.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className="block px-4 py-3 text-sm text-gray-600 hover:bg-rose-50 hover:text-rose-700 transition-colors"
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Report Button */}
                        <button
                            onClick={() => setIsReportModalOpen(true)}
                            className="font-medium text-gray-700 hover:text-rose-700 transition-colors flex items-center gap-1 py-4"
                        >
                            Report
                        </button>
                    </nav>

                    {/* Action Button & Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="/auth/login"
                            className="hidden md:inline-flex bg-rose-700 text-white px-6 py-2 rounded-full font-medium hover:bg-rose-800 transition-colors shadow-lg shadow-rose-700/20"
                        >
                            Sign In
                        </Link>

                        <button
                            className="lg:hidden p-2 text-gray-700"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden fixed top-[72px] left-0 right-0 bottom-0 bg-white z-40 overflow-y-auto">
                        <div className="p-4 flex flex-col gap-2">
                            {NAV_LINKS.map((link) => (
                                <div key={link.name} className="border-b border-gray-50 last:border-0">
                                    <div className="flex items-center justify-between py-3">
                                        <Link
                                            href={link.href}
                                            onClick={() => !link.hasDropdown && setMobileMenuOpen(false)}
                                            className="text-lg font-medium text-gray-800 flex-1"
                                        >
                                            {link.name}
                                        </Link>
                                        {link.hasDropdown && (
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setMobileExpanded(mobileExpanded === link.name ? null : link.name);
                                                }}
                                                className="p-2 text-gray-500"
                                            >
                                                <ChevronDown className={cn("w-5 h-5 transition-transform", mobileExpanded === link.name ? "rotate-180" : "")} />
                                            </button>
                                        )}
                                    </div>

                                    {/* Mobile Submenu */}
                                    {link.hasDropdown && mobileExpanded === link.name && (
                                        <div className="bg-gray-50 rounded-lg mb-2 overflow-hidden">
                                            {link.dropdownItems?.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="px-4 py-3 text-gray-600 hover:text-rose-700 flex items-center gap-2 text-sm"
                                                >
                                                    <ChevronRight className="w-4 h-4" />
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Mobile Report Button */}
                            <div className="border-b border-gray-50 last:border-0">
                                <button
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        setIsReportModalOpen(true);
                                    }}
                                    className="text-lg font-medium text-gray-800 py-3 w-full text-left"
                                >
                                    Report
                                </button>
                            </div>

                            <Link
                                href="/auth/login"
                                onClick={() => setMobileMenuOpen(false)}
                                className="bg-rose-700 text-white w-full py-4 rounded-lg font-bold text-center mt-4 shadow-lg shadow-rose-100"
                            >
                                Sign In
                            </Link>
                        </div>
                    </div>
                )}
            </header>

            <ReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />
        </>
    );
}
