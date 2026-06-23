"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ExternalLink, Mail, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

const ROLES = ["Cloud Engineer", "DevOps Builder", "AWS Practitioner"];

const MARQUEE_TEXT = "AWS · Docker · CI/CD · ECS · Flask · GitHub Actions · Linux · Python · ";

const PROJECTS = [
  {
    title: "Face Recognition Attendance System",
    tags: ["Python", "Flask", "InsightFace", "YOLOv8", "Docker", "Railway"],
    metric: "95% accuracy on live classroom data",
    link: "https://github.com/Hetansh20/Automatic_Contactless_Attendence",
    command: "$ docker run -d -p 5000:5000 face-rec-api:latest\\n> Starting model inference...\\n> Ready on port 5000",
  },
  {
    title: "ScentAura E-Commerce Platform",
    tags: ["PHP", "MySQL", "Docker", "GitHub Actions", "ECS", "ECR", "EC2", "IAM"],
    metric: "Full-featured luxury store with CI/CD",
    link: "https://github.com/Hetansh20/Scentaura",
    command: "$ aws ecs update-service --cluster prod \\n  --service scent-app \\n  --force-new-deployment",
  },
  {
    title: "IdeaNest Academic Portal",
    tags: ["PHP", "MySQL", "AWS EC2", "RDS", "S3", "IAM"],
    metric: "Multi-tenant portal for four user roles",
    link: "#",
    command: "$ terraform apply -auto-approve\\n> Apply complete! Resources: 14 added.",
  },
  {
    title: "LogiTrack",
    tags: ["Route Optimization", "Logistics", "Software Development"],
    metric: "Reduced delivery costs by 15%",
    link: "#",
    command: "$ npm run optimize-routes\\n> Best route calculated: 15% shorter.",
  },
  {
    title: "Deepfake Detection Web App",
    tags: ["Machine Learning", "Python", "Deepfake Detection"],
    metric: "Detects manipulated media with 80% accuracy",
    link: "#",
    command: "$ python detect.py --video input.mp4\\n> Analysis complete: Media is 98% manipulated.",
  }
];

const SKILLS = [
  "AWS", "Docker", "GitHub Actions", "CI/CD", "Linux CLI", "Python", "PHP", "React.js", "Node.js", "Flask", "MySQL", "NLP", "Image Processing"
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-background text-primary selection:bg-accent selection:text-black overflow-hidden flex flex-col">
      {/* Navigation (Minimal) */}
      <nav className="w-full p-6 md:p-10 flex justify-between items-center z-50 absolute top-0 left-0">
        <div className="font-heading text-xl font-bold tracking-tighter">H.S.</div>
        <div className="flex gap-6 text-sm font-body text-secondary">
          <a href="#work" className="hover:text-accent transition-colors">Work</a>
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-heading text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tighter uppercase">
              Hetansh <br />
              <span className="text-secondary ml-12 md:ml-32 lg:ml-48">Shah</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-center gap-6"
          >
            <div className="h-[40px] overflow-hidden">
              <motion.div
                key={roleIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="text-accent font-mono text-xl md:text-2xl font-semibold uppercase tracking-widest"
              >
                {ROLES[roleIndex]}
              </motion.div>
            </div>
            
            <a 
              href="#work" 
              className="mt-12 md:mt-0 md:ml-auto flex items-center gap-3 border border-secondary/30 rounded-full px-6 py-3 hover:border-accent hover:text-accent transition-all duration-300 group font-body text-sm uppercase tracking-wider"
            >
              View Work
              <ArrowDownRight className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform duration-300" />
            </a>
          </motion.div>
        </div>

        {/* Marquee Ticker */}
        <div className="absolute bottom-10 left-0 w-full overflow-hidden whitespace-nowrap opacity-50 flex py-2 border-y border-secondary/20">
          <div className="animate-marquee flex gap-4 text-secondary font-mono text-xs uppercase tracking-[0.2em]">
            <span className="mx-4">{MARQUEE_TEXT}</span>
            <span className="mx-4">{MARQUEE_TEXT}</span>
            <span className="mx-4">{MARQUEE_TEXT}</span>
            <span className="mx-4">{MARQUEE_TEXT}</span>
          </div>
          <div className="animate-marquee flex gap-4 text-secondary font-mono text-xs uppercase tracking-[0.2em] absolute top-2 left-full">
            <span className="mx-4">{MARQUEE_TEXT}</span>
            <span className="mx-4">{MARQUEE_TEXT}</span>
            <span className="mx-4">{MARQUEE_TEXT}</span>
            <span className="mx-4">{MARQUEE_TEXT}</span>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section id="work" className="py-32 px-6 md:px-12 lg:px-24 border-t border-secondary/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline gap-4 mb-20">
            <span className="text-accent font-mono text-sm">01.</span>
            <h2 className="font-heading text-4xl md:text-6xl tracking-tight">Featured Work</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group border border-secondary/20 rounded-lg p-6 md:p-8 hover:border-accent/50 transition-colors duration-500 bg-black/40 backdrop-blur-sm flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-heading text-2xl md:text-3xl pr-4">{project.title}</h3>
                  <a href={project.link} className="text-secondary hover:text-accent transition-colors shrink-0">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                {/* Terminal visual */}
                <div className="bg-[#050505] rounded-md border border-secondary/20 p-4 mb-6 font-mono text-xs text-secondary/80 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-accent/20"></div>
                  <Terminal className="w-4 h-4 mb-3 text-secondary/50" />
                  <pre className="whitespace-pre-wrap leading-relaxed text-[11px] md:text-xs">
                    {project.command}
                  </pre>
                </div>

                <div className="mt-auto">
                  <p className="text-primary/90 font-body text-sm mb-6 border-l-2 border-accent pl-3">
                    {project.metric}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] uppercase tracking-wider font-mono px-2 py-1 bg-secondary/10 text-secondary rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-32 px-6 md:px-12 lg:px-24 border-t border-secondary/10 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline gap-4 mb-20">
            <span className="text-accent font-mono text-sm">02.</span>
            <h2 className="font-heading text-4xl md:text-6xl tracking-tight">About</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-body text-xl md:text-2xl leading-relaxed text-secondary text-balance">
                <span className="text-primary font-medium">Pre-final year ICT student building production-grade cloud infrastructure.</span>
                <br /><br />
                I specialize in designing resilient cloud architectures, setting up automated CI/CD pipelines, and deploying robust full-stack applications. 
                <br /><br />
                Currently serving as the <span className="text-accent">Deputy Convenor</span> for the Cloud Computing & DevOps Club.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="font-mono text-sm uppercase tracking-widest text-secondary mb-8 border-b border-secondary/20 pb-4">Technical Arsenal</h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill, i) => (
                  <div 
                    key={i}
                    className="border border-secondary/20 px-4 py-2 rounded-full font-mono text-sm text-primary/80 hover:border-accent hover:text-accent transition-colors bg-black/50"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 md:px-12 lg:px-24 border-t border-secondary/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-baseline justify-center gap-4 mb-16">
            <span className="text-accent font-mono text-sm">03.</span>
            <h2 className="font-heading text-4xl md:text-6xl tracking-tight">Connect</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 0.6 }}
          >
            <a 
              href="mailto:hetanshshah2111@gmail.com" 
              className="inline-block font-heading text-3xl md:text-5xl lg:text-7xl hover:text-accent transition-colors duration-300 relative group"
            >
              Start a Conversation
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span>
            </a>

            <div className="mt-20 flex justify-center gap-8 md:gap-12">
              <a href="https://github.com/Hetansh20" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-secondary hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider group">
                <ExternalLink className="w-5 h-5 group-hover:text-accent transition-colors" />
                <span>Hetansh20</span>
              </a>
              <a href="https://www.linkedin.com/in/hetansh-shah-581732239" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-secondary hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider group">
                <ExternalLink className="w-5 h-5 group-hover:text-accent transition-colors" />
                <span>LinkedIn</span>
              </a>
              <a href="mailto:hetanshshah2111@gmail.com" className="flex items-center gap-3 text-secondary hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider group">
                <Mail className="w-5 h-5 group-hover:text-accent transition-colors" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-6 md:px-12 border-t border-secondary/10 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-secondary/60">
        <p>&copy; {new Date().getFullYear()} Hetansh Shah. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed & Built with Next.js</p>
      </footer>
    </main>
  );
}
