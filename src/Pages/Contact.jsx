import { useState } from "react";
import map from '../assets/banner/assam_map.webp'
import garden from '../assets/banner/tea_garden2.webp'
import { Helmet } from "react-helmet-async";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    // Full Name: only characters & space
    if (!/^[A-Za-z\s]+$/.test(formData.fullName)) {
      newErrors.fullName = "Only characters are allowed";
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    // Phone: exactly 10 digits
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    // Message required
    if (formData.message.trim() === "") {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Your form submitted successfully. Thank you!");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        message: "",
      });
      setErrors({});
    }
  };

  return (
    <>

        <Helmet>
          <title>Contact A4Assam – Get in Touch</title>
          <meta name="description" content="Reach out to the A4Assam team for questions, feedback, or info about Assam’s culture, travel, and services. We’re here to help!" />
           <link rel="canonical" href="https://a4assam.com/contact-us" />
        </Helmet>

      {/* Contact Section */}
      <section  className="bg-cover bg-center pt-28 relative"  style={{ backgroundImage: `url(${garden})` }} >

            {/* Black Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 ">
          <div className="rounded-lg shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">
            
            {/* Left Image */}
            <div className="">
              <img
                src={map}
                alt="Contacts"
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-105"  data-aos="fade-right"/>
            </div>

            {/* Right Form */}
            <div className="p-8 bg-white/90 rounded-xl" data-aos="fade-left">
              <h1 className="text-3xl font-bold mb-6 text-gray-800" data-aos="fade-down">
                Contact Us
              </h1>

              <form onSubmit={handleSubmit} className="space-y-4" data-aos="fade-down">
                
                {/* Full Name */}
                <div>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm">{errors.fullName}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"                  name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Contact Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm">{errors.phone}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-500 text-sm">{errors.message}</p>
                  )}
                </div>

                {/* Button */}
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded transition"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
       
    

            {/* Map Section */}
   
            <section className="max-w-7xl mx-auto py-10 px-4 " data-aos="fade-down" data-aos-duration="1200">
                <div className="border-2 border-green-900 p-3  shadow-[0px_4px_6px_rgb(0,0,0)] transition-transform duration-300 hover:scale-[1.01] rounded-xl overflow-hidden">
                <iframe
                    src="https://storage.googleapis.com/maps-solutions-cjxwhgbukd/locator-plus/bh3y/locator-plus.html"
                    className="w-full h-[400px] sm:h-[500px]"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps Locator"
                />
                </div>
            </section>
        </div>
     </section>  
    </>
  );
};

export default Contact;
