
import React from 'react';

const About: React.FC = () => {
  const sections = [
    { title: "About Event", content: "NEON CTF 2024 is an international cybersecurity competition bringing together students, professionals, and enthusiasts to solve complex security puzzles." },
    { title: "Organizers", content: "Hosted by the Cyber Security Division of Hexa Industries, focused on fostering digital safety through competitive learning." },
    { title: "Team", content: "A group of 12 security researchers and developers dedicated to creating high-fidelity exploit environments." },
    { title: "Our Mission", content: "To bridge the gap between theoretical security concepts and real-world application through gamified learning paths." }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">The Platform</h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((s, idx) => (
          <div key={idx} className="glass p-10 rounded-3xl border border-white/10 hover:shadow-2xl hover:shadow-blue-500/5 transition-all">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">{s.title}</h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              {s.content}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 glass p-12 rounded-[40px] border border-white/10 flex flex-col items-center text-center">
        <h3 className="text-3xl font-bold mb-6 italic bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          "Security is not a product, but a process."
        </h3>
        <p className="text-slate-500 max-w-xl">
          We believe in empowering individuals to understand the underlying mechanics of modern systems, enabling them to defend the digital assets of tomorrow.
        </p>
      </div>
    </div>
  );
};

export default About;
