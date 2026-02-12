import React, { useEffect, useState } from "react";
import emailjs from "emailjs-com";
import Navbar from "../Common/Navbar-contactus";
import Footer from "../Common/Footer";
import { message } from "antd";

const ContactUs = () => {
    const [messageApi, contextHolder] = message.useMessage();

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: ""
    });
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs.send(
            "service_sofhjvw",
            "template_2dow0ze",
            {
                from_name: formData.name,
                ph_number: formData.phone,
                email: formData.email,
                message: formData.message
            },
            "dfbX3glnO_r19THBm"
        )
            .then(() => {
                messageApi.open({
                    type: "success",
                    content: "Your message has been sent successfully!",
                });
                setFormData({ name: "", phone: "", email: "", message: "" });
            })
            .catch((error) => {
                console.error(error);
                messageApi.open({
                    type: "error",
                    content: "Failed to send message. Please try again.",
                });
            });
    };


    return (
        <div>
            {contextHolder}

            <Navbar />

            <div className="mt-15 max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-4">CONTACT US</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white rounded-xl shadow p-6">
                        <h2 className="font-semibold mb-6">GET IN TOUCH</h2>

                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name*"
                                    required
                                    className="border rounded-md p-3"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number*"
                                    required
                                    className="border rounded-md p-3"
                                />
                            </div>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email*"
                                required
                                className="border rounded-md p-3 w-full mb-4"
                            />

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Your message"
                                rows="5"
                                className="border rounded-md p-3 w-full mb-6"
                            />

                            <button
                                type="submit"
                                className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700"
                            >
                                SEND MESSAGE
                            </button>
                        </form>
                    </div>
                    {/* Right Side */}
                    <div className="space-y-6">
                        {/* Contact Info */}
                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="font-semibold mb-6">CONTACT INFORMATION</h2>

                            <div className="space-y-4 text-gray-600">
                                <div className="flex items-center gap-3">
                                    <span className="text-red-600">📞</span>
                                    <div>
                                        <p className="font-medium text-gray-800">Phone</p>
                                        <p>+94 77 736 0269</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-red-600">📍</span>
                                    <div>
                                        <p className="font-medium text-gray-800">Address</p>
                                        <p>20/21 Old Kesbawa Road,Raththanapitiya Boralesgamuwa</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-red-600">✉️</span>
                                    <div>
                                        <p className="font-medium text-gray-800">Email</p>
                                        <p>sarathzraholdings@gmail.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Business Hours */}
                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="font-semibold mb-6">BUSINESS HOURS</h2>

                            <div className="grid grid-cols-3 text-sm text-gray-600 gap-4">
                                <div>
                                    <p className="font-medium text-gray-800">Monday - Friday</p>
                                    <p>9:00 am - 8:00 pm</p>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">Saturday</p>
                                    <p>9:00 am - 6:00 pm</p>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">Sunday</p>
                                    <p>9:00 am - 5:00 pm</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map */}
                <div className="w-full h-80 rounded-xl overflow-hidden shadow">
                    <iframe
                        title="map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.326698588713!2d79.89686112499585!3d6.851386043146936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25a8c87bf9a1d%3A0x1dbf20242721d4b7!2sFingara%20Club!5e0!3m2!1sen!2slk!4v1768011080024!5m2!1sen!2slk"
                        className="w-full h-full border-0"
                        loading="lazy"
                    />

                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ContactUs;
