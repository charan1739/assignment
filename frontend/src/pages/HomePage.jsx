import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="relative text-[#4A148C] overflow-hidden">

      {/* Floating Background Shapes */}
      <motion.div
        className="absolute top-20 left-10 w-40 h-40 bg-[#B8860B]/20 rounded-full blur-xl"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-20 right-10 w-52 h-52 bg-[#7B1FA2]/20 rounded-full blur-2xl"
        animate={{ y: [0, 25, 0], x: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
      />

      {/* HERO SECTION WITH BACKGROUND IMAGE */}
      <section
        className="relative py-24 rounded-xl shadow-sm border border-[#B8860B]/20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dmtisuhma/image/upload/v1763026935/Screenshot_2025-11-13_151114_xneljo.png')",
        }}
      >
        {/* Background overlay for readability */}
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm rounded-xl"></div>

        <motion.div
          className="max-w-4xl mx-auto text-center px-6 relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-5xl font-extrabold mb-6 text-[#4A148C]"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Adaptive Learning Orchestrator
          </motion.h1>

          <motion.p
            className="text-xl text-[#7B1FA2] mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            AI-powered personalized assessments, smart problem filtering, and
            intelligent review tracking — all in one powerful interface.
          </motion.p>

          <motion.div
            className="flex justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <Link
              to="/assessments"
              className="px-7 py-3 rounded-xl bg-[#4A148C] text-white font-semibold text-lg hover:bg-[#7B1FA2] transition"
            >
              Start Assessment
            </Link>

            <Link
              to="/problems"
              className="px-7 py-3 rounded-xl border border-[#B8860B] text-[#4A148C] font-semibold text-lg hover:bg-[#B8860B]/20 transition"
            >
              Browse Problems
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section className="mt-20 grid grid-cols-3 gap-6 max-w-5xl mx-auto relative z-10">
        {[
          {
            title: "📘 Personalized Assessments",
            desc: "Generate dynamic question sets tailored to student goals and mastery level.",
          },
          {
            title: "🎯 Smart Filtering",
            desc: "Filter questions by topics, difficulty, or time with a beautiful UI.",
          },
          {
            title: "⭐ Mark for Review",
            desc: "Save important questions for revision and access them anytime.",
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            className="bg-white border border-[#B8860B]/30 p-7 rounded-xl shadow-sm"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          >
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-sm text-[#7B1FA2]">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <motion.section
        className="mt-24 mb-14 bg-[#4A148C] text-white p-16 rounded-xl text-center shadow-xl max-w-4xl mx-auto relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl font-bold mb-4">
          Ready to Level Up Your Learning?
        </h2>
        <p className="mb-6 text-lg">
          Start your personalized assessment experience now.
        </p>
        <Link
          to="/assessments"
          className="px-10 py-3 rounded-xl bg-[#B8860B] font-semibold text-lg hover:bg-[#D7A240] transition"
        >
          Generate Assessment
        </Link>
      </motion.section>
    </div>
  );
}
