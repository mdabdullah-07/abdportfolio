import { motion } from 'framer-motion';
import { Code, Database, Box, Wrench } from 'lucide-react';

const categories = [
  {
    title: 'Frontend',
    icon: Code,
    skills: ['JavaScript (ES6+)', 'React JS', 'Framer Motion', 'HTML, CSS, Tailwind CSS'],
  },
  {
    title: 'Backend & Database',
    icon: Database,
    skills: ['Firebase Authentication', 'Firebase Realtime Database'],
  },
  {
    title: '3D & Animation',
    icon: Box,
    skills: ['Three.js', 'Particle.js'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git & GitHub', 'Vercel', 'Firebase Console', 'Figma (basic)'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-10 bg-gradient-neon" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-accent text-sm mb-2">02.</p>
          <h2 className="section-title">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="skill-card group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                  <cat.icon size={20} className="text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-3 py-1.5 rounded-full bg-secondary text-muted-foreground border border-border/50 transition-colors duration-200 group-hover:border-primary/30 group-hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
