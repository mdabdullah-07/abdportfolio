import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const CodingProfiles = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotation({ x: y * -8, y: x * 8 });
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-accent text-sm mb-2">05.</p>
          <h2 className="section-title">
            Coding <span className="text-gradient">Profiles</span>
          </h2>
        </motion.div>

        <motion.a
          href="https://github.com/mdabdullah-07"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setRotation({ x: 0, y: 0 })}
          style={{
            transform: `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transition: 'transform 0.15s ease-out',
          }}
          className="glass rounded-2xl p-6 md:p-8 hover-glow group flex items-center gap-6 mt-10 max-w-md cursor-pointer"
        >
          <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
            <Github size={28} className="text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg group-hover:text-gradient transition-all duration-300">
              GitHub
            </h3>
            <p className="text-muted-foreground text-sm">@mdabdullah-07</p>
          </div>
          <ExternalLink size={18} className="text-muted-foreground group-hover:text-accent transition-colors" />
        </motion.a>
      </div>
    </section>
  );
};

export default CodingProfiles;
