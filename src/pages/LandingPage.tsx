import { motion } from "framer-motion";
import { ArrowRight, FileSpreadsheet, Award, Ticket, Zap, Mail, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: FileSpreadsheet,
    title: "One Excel Sheet",
    description: "Upload a simple Name & Email spreadsheet. That's all you need.",
  },
  {
    icon: Award,
    title: "Certificate Engine",
    description: "Design once, generate thousands of high-quality PDF certificates.",
  },
  {
    icon: Ticket,
    title: "Event Pass Generator",
    description: "Auto-generate unique passes with UUID codes for every attendee.",
  },
  {
    icon: Mail,
    title: "Bulk Email Delivery",
    description: "Send personalized passes & certificates to all attendees in one click.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Queue-based processing handles thousands of emails without breaking a sweat.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Track delivery status. Retry failed emails. Full activity logs.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/tech-nexus-logo.png" alt="Tech Nexus" className="h-10 w-10 rounded-full" />
            <span className="text-xl font-bold font-display gradient-text">Tech Nexus</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
              Admin Login
            </Button>
            <Button size="sm" className="gradient-bg text-primary-foreground" onClick={() => navigate("/dashboard")}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-ring/5 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex justify-center"
          >
            <img src="/tech-nexus-logo.png" alt="Tech Nexus" className="h-24 w-24 rounded-full shadow-lg" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary mb-6">
              Automation Platform for Tech Communities
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Tech Nexus - Passes & Certificates{" "}
            <span className="gradient-text">Sender</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Upload your attendee list, design your certificates and passes, and let Tech Nexus
            handle the rest — from PDF generation to bulk email delivery.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button
              size="lg"
              className="gradient-bg text-primary-foreground px-8 shadow-glow"
              onClick={() => navigate("/dashboard")}
            >
              Open Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              View Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-secondary/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Three simple steps to automate your event workflow.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Design Template", desc: "Create your certificate or event pass template with our visual editor." },
              { step: "02", title: "Upload Excel", desc: "Drop in your attendee spreadsheet with Name and Email columns." },
              { step: "03", title: "Send & Track", desc: "One click sends personalized PDFs to every attendee via email." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="relative bg-card rounded-xl p-8 shadow-sm border border-border"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
              >
                <span className="text-6xl font-bold font-display text-primary/10 absolute top-4 right-6">
                  {item.step}
                </span>
                <h3 className="text-xl font-semibold font-display mb-2 mt-4">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete automation suite for event management.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="group p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-primary/20 transition-all duration-300"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold font-display mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display font-bold gradient-text">Tech Nexus</span>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Tech Nexus. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
