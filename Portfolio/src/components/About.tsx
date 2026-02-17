import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-10 bg-gradient-primary" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-accent text-sm mb-2">01.</p>
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass rounded-2xl p-8 md:p-12 mt-8"
        >
          <p className="text-foreground/80 leading-relaxed text-lg">
            I am a third-year Artificial Intelligence and Machine Learning student with practical experience developing AI-powered web applications. I enjoy transforming concepts into functional, interactive products using technologies like React, Firebase, and modern UI frameworks. My primary focus is building practical solutions such as dashboards, SaaS platforms, and tools that address real-world challenges. I grow by consistently building, experimenting, and refining my skills through hands-on projects.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
