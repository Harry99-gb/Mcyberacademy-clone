import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div id="about-us">
                        <h3 className="text-2xl font-bold text-white mb-6">M CYBER ACADEMY</h3>
                        <p className="mb-6 text-gray-400">
                            Leading the way in cybersecurity education. empowering the next generation of ethical hackers and security experts.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="hover:text-rose-500 transition-colors"><Facebook className="w-5 h-5" /></Link>
                            <Link href="#" className="hover:text-rose-500 transition-colors"><Twitter className="w-5 h-5" /></Link>
                            <Link href="#" className="hover:text-rose-500 transition-colors"><Instagram className="w-5 h-5" /></Link>
                            <Link href="#" className="hover:text-rose-500 transition-colors"><Linkedin className="w-5 h-5" /></Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link href="#about-us" className="hover:text-rose-500 transition-colors">About Us</Link></li>
                            <li><Link href="/courses" className="hover:text-rose-500 transition-colors">All Courses</Link></li>
                            <li><Link href="/gallery" className="hover:text-rose-500 transition-colors">Gallery</Link></li>
                            <li><Link href="/blogs" className="hover:text-rose-500 transition-colors">Latest Blogs</Link></li>
                            <li><Link href="/auth/login" className="hover:text-rose-500 transition-colors">Student Login</Link></li>
                        </ul>
                    </div>

                    {/* Courses */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Our Courses</h4>
                        <ul className="space-y-3">
                            <li><Link href="#" className="hover:text-rose-500 transition-colors">Cybersecurity Certification</Link></li>
                            <li><Link href="#" className="hover:text-rose-500 transition-colors">Diploma in Cybersecurity</Link></li>
                            <li><Link href="#" className="hover:text-rose-500 transition-colors">Digital Forensics</Link></li>
                            <li><Link href="#" className="hover:text-rose-500 transition-colors">Bug Bounty Hunting</Link></li>
                            <li><Link href="#" className="hover:text-rose-500 transition-colors">Python for Security</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div id="contact-us">
                        <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex gap-3">
                                <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
                                <span>Model Town, Rohtak, Haryana 124001</span>
                            </li>
                            <li className="flex gap-3">
                                <Phone className="w-5 h-5 text-rose-500 shrink-0" />
                                <span>+91 99999 99999</span>
                            </li>
                            <li className="flex gap-3">
                                <Mail className="w-5 h-5 text-rose-500 shrink-0" />
                                <span>info@mcyberacademy.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} M Cyber Academy. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
