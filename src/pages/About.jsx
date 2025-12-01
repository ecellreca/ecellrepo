


import React from "react";
import LoadingScreen from "../components/LoadingScreen";

const About = () => {
  return (
    <LoadingScreen>
      <section className="min-h-screen w-full px-4 md:px-10 py-16 flex flex-col items-center text-white">
        
        {/* Page Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-400 mb-8 text-center">
          About Us
        </h1>

        {/* Content Box */}
        <div className="w-full max-w-5xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl">

          {/* Who We Are */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              Who We Are
            </h2>
            <p className="text-gray-200 text-sm md:text-base leading-relaxed">
              The Entrepreneurship Cell (E-Cell) at REC Azamgarh is a student-driven initiative
              dedicated to cultivating an entrepreneurial mindset across campus. We aim to build a
              strong innovation-driven community by connecting students with mentors, startup 
              founders, investors, and industry leaders who inspire and empower new ideas.
            </p>
          </div>

          {/* Our Mission */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              Our Mission
            </h2>
            <p className="text-gray-200 text-sm md:text-base leading-relaxed">
              Our mission is to empower young innovators to turn ideas into impactful ventures.
              Through workshops, hackathons, bootcamps, competitions, expert talks, and mentorship
              programs, we provide the tools and support needed to bring entrepreneurial dreams to life.
            </p>
          </div>

          {/* Our Vision */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              Our Vision
            </h2>
            <p className="text-gray-200 text-sm md:text-base leading-relaxed">
              To create a vibrant, innovation-focused culture at REC Azamgarh where students are
              encouraged to challenge norms, create startups, and build solutions that impact society.
              We envision becoming one of India’s strongest campus startup hubs.
            </p>
          </div>

          {/* What We Do */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              What We Do
            </h2>
            <ul className="text-gray-200 text-sm md:text-base leading-relaxed list-disc pl-6 space-y-2">
              <li>Startup Mentorship & Idea Validation</li>
              <li>Workshops on Innovation, Design Thinking, and Entrepreneurship</li>
              <li>Hackathons, Bootcamps & Incubation Programs</li>
              <li>Networking with Startup Founders and Investors</li>
              <li>Campus-wide Competitions & Events</li>
              <li>Funding & Grant Awareness Sessions</li>
            </ul>
          </div>

          {/* Achievements */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              Achievements & Impact
            </h2>
            <ul className="text-gray-200 text-sm md:text-base leading-relaxed list-disc pl-6 space-y-2">
              <li>Organized multiple startup workshops with 500+ student participation</li>
              <li>Hosted innovation challenges and hackathons</li>
              <li>Built a fast-growing community of creators, developers, and entrepreneurs</li>
              <li>Collaborations with external entrepreneurship networks</li>
              <li>Guided several student-led startup teams</li>
            </ul>
          </div>

          {/* Team / Leadership */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              Our Team
            </h2>
            <p className="text-gray-200 text-sm md:text-base leading-relaxed">
              E-Cell REC Azamgarh is powered by passionate students committed to fostering a
              culture of innovation. Our core team includes coordinators, event managers,
              technical leads, creative designers, and community builders working together
              to drive entrepreneurship on campus.
            </p>
          </div>

          {/* Contact Section */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              Contact Us
            </h2>
            <p className="text-gray-200 text-sm md:text-base leading-relaxed">
              📧 Email: <span className="text-yellow-300">ecell.reca@gmail.com</span><br />
              📞 Phone: <span className="text-yellow-300">+91 8318592993</span><br />
              📍 Location: REC Azamgarh, Uttar Pradesh, India
            </p>
          </div>

          {/* Location Map */}
          <div className="w-full rounded-xl overflow-hidden border border-white/20 mb-8">
            <iframe
              title="REC Azamgarh Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.027982425923!2d83.184496!3d26.038671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992217e6fafd67f%3A0x6f5c7b63e77de5a6!2sRajkiya%20Engineering%20College%2C%20Azamgarh%2C%20Uttar%20Pradesh%20276129!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Social Media */}
          <div className="mb-8">
            <h2 className="text-yellow-300 font-semibold text-2xl md:text-3xl mb-4">
              Connect With Us
            </h2>
            <div className="flex flex-wrap gap-4 text-sm md:text-base">
              <a href="https://www.instagram.com/ecell_reca/" className="text-white hover:underline">Instagram</a>
              <a href="https://in.linkedin.com/company/ecell-reca" className="text-white hover:underline">LinkedIn</a>
              <a href="https://www.facebook.com/people/E-Cell-REC-Azamgarh/61573397912892/" className="text-white hover:underline">Facebook</a>
            </div>
          </div>

          {/* Call To Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center">
            <a 
              href="#events" 
              className="px-6 py-3 rounded-xl bg-yellow-400 text-gray-900 font-semibold hover:bg-yellow-300 transition-all duration-300 text-center w-full sm:w-auto"
            >
              Explore Events
            </a>
            <a 
              href="#join" 
              className="px-6 py-3 rounded-xl border border-yellow-300 text-yellow-300 font-semibold hover:bg-white/10 transition-all duration-300 text-center w-full sm:w-auto"
            >
              Join Us
            </a>
          </div>

        </div>

      </section>
    </LoadingScreen>
  );
};

export default About;
