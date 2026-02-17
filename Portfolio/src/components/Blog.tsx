import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    title: 'Building Real-Time Dashboards with Firebase',
    excerpt: 'How I used Firebase Realtime Database to create live-updating dashboard components with React.',
  },
  {
    title: 'Why I Chose React and Next.js for My Projects',
    excerpt: 'A practical comparison of frameworks and why React became my go-to for building interactive web apps.',
  },
  {
    title: 'Lessons Learned While Building My First SaaS MVP',
    excerpt: 'From idea to deployment — what worked, what broke, and what I would do differently.',
  },
];

const Blog = () => {
  return (
    <section id="blog" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-10 bg-gradient-neon" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-accent text-sm mb-2">04.</p>
          <h2 className="section-title">
            Featured <span className="text-gradient">Articles</span>
          </h2>
          <p className="section-subtitle mt-2">Thoughts on building, learning, and shipping.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover-glow group cursor-pointer transition-all duration-300"
            >
              <h3 className="font-semibold text-lg mb-3 group-hover:text-gradient transition-all duration-300">
                {article.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{article.excerpt}</p>
              <span className="inline-flex items-center gap-1.5 text-sm text-accent/80 group-hover:text-accent transition-colors">
                Read more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
