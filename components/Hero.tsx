"use client";

import { useState } from "react";
import { Shield, Atom, Code } from "lucide-react";
import { toast } from "sonner";

export default function Hero() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        course: "",
        message: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Basic validation
        if (!formData.name || !formData.phone || !formData.course) {
            toast.error("Please fill in all required fields");
            setLoading(false);
            return;
        }

        if (formData.phone.length < 10) {
            toast.error("Please enter a valid phone number");
            setLoading(false);
            return;
        }

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        toast.success("Thanks! We'll contact you shortly regarding the demo class.");
        setFormData({ name: "", phone: "", course: "", message: "" });
        setLoading(false);
    };

    return (
        <section className="relative w-full min-h-screen pt-24 pb-12 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-white">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Atom className="absolute top-1/4 left-10 text-blue-200 w-32 h-32 animate-pulse opacity-50" />
                <Shield className="absolute bottom-1/4 right-10 text-rose-100 w-40 h-40 opacity-40 rotate-12" />
                <Code className="absolute top-1/3 right-1/4 text-teal-100 w-24 h-24 opacity-60" />
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-6 text-center lg:text-left">
                    <p className="text-xl md:text-2xl font-medium text-gray-600">
                        Leading
                    </p>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-gray-900">
                        <span className="bg-purple-200 px-2 rounded-md">Top Cybersecurity</span> &{" "}
                        <span className="text-rose-700">Ethical Hacking</span> Courses in{" "}
                        <span className="bg-purple-200 px-2 rounded-lg inline-block transform -rotate-1">
                            Rohtak
                        </span>
                    </h1>
                    <p className="text-gray-600 text-lg md:text-xl max-w-lg mx-auto lg:mx-0">
                        Master the art of cybersecurity with industry-leading experts.
                        Practical training, 100% job assurance, and recognized certifications.
                    </p>

                    <div className="flex gap-4 justify-center lg:justify-start pt-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-sm font-medium text-gray-600">Admissions Open</span>
                        </div>
                    </div>
                </div>

                {/* Right Content - Lead Form */}
                <div className="w-full max-w-md mx-auto lg:ml-auto">
                    <div className="bg-white/80 backdrop-blur-lg border border-white/50 shadow-2xl rounded-2xl p-6 md:p-8 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 via-purple-500 to-teal-500" />

                        <h2 className="text-2xl font-bold text-center text-rose-700 mb-2">
                            Book Your Free Demo Class
                        </h2>
                        <p className="text-center text-gray-500 mb-6 text-sm">
                            Start your journey in Cybersecurity today!
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Enter Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                                    required
                                    disabled={loading}
                                />
                            </div>
                            <div>
                                <input
                                    type="tel"
                                    placeholder="Enter Phone Number"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                                    required
                                    disabled={loading}
                                    maxLength={10}
                                />
                            </div>
                            <div>
                                <select
                                    value={formData.course}
                                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all text-gray-600 bg-white"
                                    required
                                    disabled={loading}
                                >
                                    <option value="">Select Course</option>
                                    <option value="cybersecurity">Cybersecurity Certification</option>
                                    <option value="diploma">1 Year Diploma</option>
                                    <option value="forensics">Digital Forensics</option>
                                </select>
                            </div>
                            <div>
                                <input
                                    type="text"
                                    placeholder="Enter Message (Optional)"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                                    disabled={loading}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-rose-700 hover:bg-rose-800 text-white font-bold py-3 rounded-lg shadow-lg transform active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                            >
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    "Book Free Demo Class"
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
