import { FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";

const Contact = () => {
    return (
        <div className="max-w-5xl mx-auto px-4 py-14">
            <div className="bg-white border border-slate-200/80 shadow-custom rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-5">
                <div className="md:col-span-2 bg-custom-gradient text-white p-8 flex flex-col justify-between space-y-8">
                    <div>
                        <h1 className="font-montserrat text-2xl font-bold">Contact Us</h1>
                        <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                            Have a question about an order or product? Reach out and our team will get back to you soon.
                        </p>
                    </div>

                    <div className="space-y-4 text-sm text-slate-200">
                        <div className="flex items-center gap-3">
                            <FaPhone className="text-blue-400 shrink-0" />
                            <span>+91 8788438452</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FaEnvelope className="text-blue-400 shrink-0" />
                            <span>pawarsumit2608@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FaMapMarkedAlt className="text-blue-400 shrink-0" />
                            <span>Pune, Maharashtra</span>
                        </div>
                    </div>
                </div>

                <form className="md:col-span-3 p-8 space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            required
                            placeholder="Your full name"
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            required
                            placeholder="you@example.com"
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">
                            Message
                        </label>
                        <textarea
                            rows="4"
                            required
                            placeholder="How can we help?"
                            className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-button-gradient text-white font-semibold py-2.5 rounded-xl shadow-md hover:opacity-95 transition-all"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;