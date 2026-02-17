import { motion } from 'framer-motion';

const CallToAction = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-cta" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-15 bg-gradient-primary" />

      <div className="container mx-auto max-w-3xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-accent text-sm mb-4">What&apos;s Next?</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Looking for a motivated developer intern who can{' '}
            <span className="text-gradient">build and learn fast?</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a href="/ABDULLAH_RESUME.pdf" download className="btn-primary">
              Download Resume
            </a>
            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
