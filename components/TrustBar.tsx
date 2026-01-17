export default function TrustBar() {
    return (
        <div className="bg-white py-8 border-b border-gray-100">
            <div className="container mx-auto px-4">
                <p className="text-center text-gray-400 text-sm font-medium mb-6 uppercase tracking-wider">
                    Recognized & Accredited By
                </p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Using text placeholders nicely styled since we don't have the exact SVGs. 
              In a real scenario, these would be <Image> components. */}
                    <div className="text-2xl font-bold text-gray-800">NASSCOM</div>
                    <div className="text-2xl font-bold text-orange-600">NSDC</div>
                    <div className="text-2xl font-bold text-blue-700">ISO 9001:2015</div>
                    <div className="text-2xl font-bold text-green-600">Skill India</div>
                </div>
            </div>
        </div>
    );
}
