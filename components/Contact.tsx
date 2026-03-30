"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  // Handle Form Submission (using Formspree as an example)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

   const response = await fetch("/api/contact", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: data.get("name"),
    email: data.get("email"),
    message: data.get("message"),
  }),
});

    if (response.ok) {
      setStatus("success");
      form.reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative z-10 pt-10 pb-16 md:py-20 flex flex-col justify-center items-center px-6 md:px-16 overflow-hidden">
      
      {/* 📐 Decorative Corner (Matches Projects) */}
      <div className="max-w-4xl w-full relative">
        
        <motion.div 
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2 className="text-3xl md:text-5xl font-mono text-cyan-400 mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
            &gt; Contact_Me
          </h2>
          <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">
            Got an idea, project, or opportunity? Let's chat.
          </p>
        </motion.div>

        {status === "success" ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-10 border border-cyan-500/30 bg-cyan-500/5 rounded-xl text-center"
          >
            <h3 className="text-2xl text-cyan-400 font-mono mb-2">Transmission Received</h3>
            <p className="text-gray-400">I'll get back to you shortly, Kola.</p>
            <button 
              onClick={() => setStatus("")}
              className="mt-6 text-xs font-mono text-cyan-400 underline underline-offset-4"
            >
              Send another?
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono text-cyan-500/70 ml-2">YOUR_NAME</label>
              <input
                required
                name="name"
                type="text"
                placeholder="Enter identifier..."
                className="w-full px-4 py-4 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-cyan-400 focus:bg-cyan-400/5 transition-all text-cyan-50 font-mono"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono text-cyan-500/70 ml-2">EMAIL_ADDR</label>
              <input
                required
                name="email"
                type="email"
                placeholder="email@example.com"
                className="w-full px-4 py-4 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-cyan-400 focus:bg-cyan-400/5 transition-all text-cyan-50 font-mono"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs font-mono text-cyan-500/70 ml-2">MESSAGE_DATA</label>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Write your message here..."
                className="w-full px-4 py-4 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-cyan-400 focus:bg-cyan-400/5 transition-all text-cyan-50 font-mono resize-none"
              />
            </div>

            <motion.button
              disabled={status === "sending"}
              type="submit"
              className="md:col-span-2 py-3 md:py-4 bg-cyan-600 text-black font-bold font-mono uppercase tracking-[0.2em] hover:bg-cyan-400 transition-colors relative group overflow-hidden"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              {status === "sending" ? "TRANSMITTING..." : "EXECUTE_SEND"}
              {/* Button Glint Effect */}
              <motion.div 
                className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500"
              />
            </motion.button>
          </motion.form>
        )}

        {/* 📧 Direct Email */}
        <div className="mt-8 md:mt-12 text-center">
          <p className="text-xs font-mono opacity-40 uppercase tracking-widest">
            or send an E-mail directly
          </p>
          <a
            href="mailto:kola.amosun@yahoo.com"
            className="text-lg font-mono text-cyan-400/60 hover:text-cyan-400 transition-colors"
          >
            kola.amosun@yahoo.com
          </a>
        </div>
      </div>
    </section>
  );
}