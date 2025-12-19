const Footer = () => {
    return (
        <footer className="relative bg-black text-gray-300">

            <svg
                className="absolute top-0 left-0 w-full"
                viewBox="0 0 1440 90"
                preserveAspectRatio="none"
            >
                <path
                    d="M0,40 C120,60 240,20 360,20 480,20 600,60 720,60 840,60 960,20 1080,20 1200,20 1320,50 1440,40 L1440,0 L0,0 Z"
                    fill="#ffff"
                />
            </svg>

            <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-16">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-14">

                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            REVISION<span className="text-blue-500">IT</span>
                        </h2>
                        <p className="text-sm leading-relaxed">
                            Professional laptop repair services delivering fast,
                            trusted, and reliable solutions. We ensure your device
                            performs at its best with expert handling.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">
                            Services
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>Hardware & Motherboard Repair</li>
                            <li>Screen & Battery Replacement</li>
                            <li>Software & OS Repair</li>
                            <li>Virus & Malware Removal</li>
                            <li>Data Recovery</li>
                        </ul>
                    </div>

                    {/* Trust */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">
                            Why Choose Us
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>Experienced Technicians</li>
                            <li>Fast & Transparent Process</li>
                            <li>Service Warranty</li>
                            <li>Trusted by Customers</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">
                            Contact
                        </h3>
                        <ul className="space-y-2 text-sm mb-6">
                            <li>📍 Bandung, Indonesia</li>
                            <li>📞 +62 812-3456-7890</li>
                            <li>✉️ revision@Gmail.com</li>
                        </ul>

                        <a
                            href="#"
                            className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 rounded-lg transition"
                        >
                            Book a Service
                        </a>
                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-gray-800 mt-14 pt-6 flex flex-col md:flex-row justify-between text-sm text-gray-400">
                    <p>
                        © {new Date().getFullYear()} LaptopService. All rights reserved.
                    </p>

                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">FAQ</a>
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer
