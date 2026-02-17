import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram } from 'lucide-react';

const socials = [
  { icon: Github, href: 'https://github.com/mdabdullah-07', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/mohammed-abdullah-76079829a', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/abd_offl_', label: 'Instagram' },
];

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border/30">
      <div className="container mx-auto max-w-5xl flex flex-col items-center gap-6">
        <div className="flex gap-5">
          {socials.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.15, rotate: 5 }}
              className="w-11 h-11 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-accent hover-glow transition-colors"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </div>
        <p className="text-sm text-muted-foreground text-center">
          Designed & Built by Mohammed Abdullah
        </p>
      </div>
    </footer>
  );
};

export default Footer;
