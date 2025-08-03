import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
} from "lucide-react";

const Contact = () => {
    const contactInfo = [
        {
            icon: Phone,
            title: "Phone",
            details: ["+91 1800-123-4567", "+91 22-1234-5678"],
            description: "Mon-Fri 9AM-6PM IST",
        },
        {
            icon: Mail,
            title: "Email",
            details: ["support@nexushub.com", "sales@nexushub.com"],
            description: "We'll respond within 24 hours",
        },
        {
            icon: MapPin,
            title: "Address",
            details: ["123 Business District", "Mumbai, Maharashtra 400001"],
            description: "Visit our office",
        },
        {
            icon: Clock,
            title: "Business Hours",
            details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM"],
            description: "Sunday: Closed",
        },
    ];

    const offices = [
        {
            city: "Mumbai (HQ)",
            address: "123 Business District, Mumbai 400001",
            phone: "+91 22-1234-5678",
            email: "mumbai@nexushub.com",
        },
        {
            city: "Delhi",
            address: "456 Corporate Center, New Delhi 110001",
            phone: "+91 11-2345-6789",
            email: "delhi@nexushub.com",
        },
        {
            city: "Bangalore",
            address: "789 Tech Park, Bangalore 560001",
            phone: "+91 80-3456-7890",
            email: "bangalore@nexushub.com",
        },
    ];

    return (
        <div className="min-h-screen bg-white text-gray-800">
            {/* <Header /> */}

            {/* Hero */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-orange-500 text-white text-center px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">Get in Touch</h1>
                <p className="text-xl max-w-3xl mx-auto">
                    We're here to help your business grow. Reach out to us for any questions or support.
                </p>
            </section>

            <div className=" px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className=" p-6 rounded-lg border border-gray-200 sh">
                        <h2 className="text-2xl font-bold mb-2">Send us a Message</h2>
                        <p className="text-gray-600 mb-6">Fill out the form below and we'll get back to you.</p>
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input className="border rounded px-4 py-2 w-full" placeholder="First Name" />
                                <input className="border rounded px-4 py-2 w-full" placeholder="Last Name" />
                            </div>
                            <input className="border rounded px-4 py-2 w-full" type="email" placeholder="Email Address" />
                            <input className="border rounded px-4 py-2 w-full" type="tel" placeholder="Phone Number" />
                            <input className="border rounded px-4 py-2 w-full" placeholder="Company Name" />

                            <select className="border rounded px-4 py-2 w-full">
                                <option value="">Select inquiry type</option>
                                <option value="general">General Inquiry</option>
                                <option value="sales">Sales</option>
                                <option value="support">Technical Support</option>
                                <option value="partnership">Partnership</option>
                                <option value="feedback">Feedback</option>
                            </select>

                            <textarea
                                className="border rounded px-4 py-2 w-full min-h-[120px]"
                                placeholder="Tell us how we can help you..."
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center justify-center"
                            >
                                <Send className="w-4 h-4 mr-2" /> Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {contactInfo.map((info, i) => (
                                <div key={i} className="bg-gray-100 rounded p-6 text-center shadow">
                                    <info.icon className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                                    <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                                    {info.details.map((d, idx) => (
                                        <p key={idx} className="text-gray-600">{d}</p>
                                    ))}
                                    <p className="text-sm text-gray-500 mt-2">{info.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-xl font-semibold mb-4">Our Offices</h3>
                            {offices.map((office, i) => (
                                <div key={i} className="border-b last:border-b-0 py-4">
                                    <h4 className="font-semibold text-lg">{office.city}</h4>
                                    <p className="flex items-start text-sm text-gray-600 mt-1">
                                        <MapPin className="w-4 h-4 mr-2 mt-0.5" /> {office.address}
                                    </p>
                                    <p className="flex items-center text-sm text-gray-600">
                                        <Phone className="w-4 h-4 mr-2" /> {office.phone}
                                    </p>
                                    <p className="flex items-center text-sm text-gray-600">
                                        <Mail className="w-4 h-4 mr-2" /> {office.email}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center text-center text-gray-500">
                            <div>
                                <MapPin className="w-12 h-12 mx-auto mb-2" />
                                <p>Interactive Map</p>
                                <p className="text-sm">Location markers for all offices</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ */}
                <div className="mt-16">
                    <div className="bg-white p-8 rounded-lg shadow text-center">
                        <h2 className="text-2xl font-bold mb-2">Frequently Asked Questions</h2>
                        <p className="text-gray-600 mb-8">Quick answers to common questions.</p>
                        <div className="grid md:grid-cols-2 gap-8 text-left">
                            <div>
                                <h4 className="font-semibold mb-1">How can I place a bulk order?</h4>
                                <p className="text-sm text-gray-500 mb-4">
                                    Request a quote through our platform or contact our sales team.
                                </p>
                                <h4 className="font-semibold mb-1">What payment methods do you accept?</h4>
                                <p className="text-sm text-gray-500 mb-4">
                                    We accept credit/debit cards, UPI, net banking, and offer credit for businesses.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Do you offer same-day delivery?</h4>
                                <p className="text-sm text-gray-500 mb-4">
                                    Yes, in select cities for orders placed before 2 PM.
                                </p>
                                <h4 className="font-semibold mb-1">How can I track my order?</h4>
                                <p className="text-sm text-gray-500 mb-4">
                                    Track your order via dashboard or tracking number in email/SMS.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Contact;
