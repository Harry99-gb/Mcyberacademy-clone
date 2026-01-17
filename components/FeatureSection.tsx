import { ShieldCheck, Briefcase, Users, Cpu, DollarSign, Award } from "lucide-react";

const FEATURES = [
    {
        title: "100% Job Assurance Program",
        icon: ShieldCheck,
        color: "bg-blue-500",
        description: "We guarantee job placement support for all our certified students.",
    },
    {
        title: "Internship Opportunities",
        icon: Briefcase,
        color: "bg-pink-500",
        description: "Work with law enforcement agencies and top firms during your course.",
    },
    {
        title: "Career Support",
        icon: Users,
        color: "bg-green-500",
        description: "Dedicated placement cell, alumni network, and resume building.",
    },
    {
        title: "Practical Work Experience",
        icon: Cpu,
        color: "bg-sky-400",
        description: "Hands-on training through real-world hacking scenarios and labs.",
    },
    {
        title: "Live Paid Projects",
        icon: DollarSign,
        color: "bg-yellow-500",
        description: "Gain experience and earn money by working on live projects.",
    },
    {
        title: "Industry Recognized Certification",
        icon: Award,
        color: "bg-purple-500",
        description: "Get certified by ISO, NASSCOM, and Skill India recognized academy.",
    },
];

export default function FeatureSection() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                        Why Choose <span className="text-rose-700">M Cyber Academy</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Job-Ready Program for Students to Master Cybersecurity & Ethical Hacking Skills
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {FEATURES.map((feature, index) => (
                        <div
                            key={index}
                            className={`${feature.color} rounded-2xl p-8 text-white shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center`}
                        >
                            <div className="p-4 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
                                <feature.icon className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-white/90 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
