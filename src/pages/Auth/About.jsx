import { Users, Target, Award, Globe } from "lucide-react";

const About = () => {
    const stats = [
        { icon: Users, label: "Happy Customers", value: "10,000+" },
        { icon: Target, label: "Products Listed", value: "50,000+" },
        { icon: Award, label: "Years of Service", value: "15+" },
        { icon: Globe, label: "Cities Served", value: "100+" }
    ];

    const team = [
        { name: "Sarah Johnson", role: "CEO & Founder", image: "/api/placeholder/200/200" },
        { name: "Michael Chen", role: "CTO", image: "/api/placeholder/200/200" },
        { name: "Emily Davis", role: "Head of Sales", image: "/api/placeholder/200/200" },
        { name: "David Wilson", role: "Head of Operations", image: "/api/placeholder/200/200" }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-orange-400 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">About Nexus Shopfront Hub</h1>
                    <p className="text-xl md:text-2xl max-w-3xl mx-auto">
                        Empowering businesses with seamless B2B procurement solutions since 2009
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-16">
                <div className="container mx-auto px-4 text-center max-w-4xl">
                    <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
                    <p className="text-gray-600 text-lg">
                        To revolutionize B2B commerce by providing a comprehensive, user-friendly platform
                        that connects businesses with quality suppliers, streamlines procurement processes,
                        and drives growth through innovative technology solutions.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat) => (
                            <div key={stat.label} className="bg-white rounded-xl shadow p-8">
                                <stat.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                                <p className="text-3xl font-bold">{stat.value}</p>
                                <p className="text-gray-500">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story */}
            <section className="py-16">
                <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                        <div className="space-y-4 text-gray-600">
                            <p>
                                Founded in 2009, Nexus Shopfront Hub began as a small initiative to bridge
                                the gap between businesses and their suppliers. What started as a simple
                                directory has evolved into a comprehensive B2B marketplace.
                            </p>
                            <p>
                                Over the years, we've grown from serving 50 local businesses to supporting
                                over 10,000 companies across 100+ cities. Our commitment to innovation and
                                customer success has made us a trusted partner in the B2B space.
                            </p>
                            <p>
                                Today, we continue to push boundaries with cutting-edge technology,
                                personalized service, and a deep understanding of business needs.
                            </p>
                        </div>
                    </div>
                    <div className="bg-blue-100 p-8 rounded-2xl">
                        <img
                            src="/api/placeholder/500/400"
                            alt="Our journey"
                            className="w-full h-auto rounded-lg object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Target,
                                title: "Quality First",
                                desc: "We maintain the highest standards in product quality and service delivery, ensuring our customers receive only the best."
                            },
                            {
                                icon: Users,
                                title: "Customer-Centric",
                                desc: "Every decision we make is guided by our commitment to customer satisfaction and long-term partnership success."
                            },
                            {
                                icon: Award,
                                title: "Innovation",
                                desc: "We continuously evolve our platform with the latest technology to stay ahead of industry trends and customer needs."
                            }
                        ].map(({ icon: Icon, title, desc }) => (
                            <div key={title} className="bg-white rounded-xl shadow p-8 text-center">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Icon className="w-8 h-8 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{title}</h3>
                                <p className="text-gray-600">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">Meet Our Team</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        {team.map((member) => (
                            <div key={member.name} className="bg-white rounded-xl shadow p-6">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                                />
                                <h3 className="text-lg font-semibold">{member.name}</h3>
                                <p className="text-gray-500">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
