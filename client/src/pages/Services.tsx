import { motion } from "framer-motion";
import { Code, Smartphone, Cloud, PenTool, Database, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom websites and web applications built with the latest technologies like React, Next.js, and Node.js."
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile apps for iOS and Android that provide seamless user experiences."
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure, migration services, and DevOps automation to keep your business running smoothly."
    },
    {
      icon: PenTool,
      title: "UI/UX Design",
      description: "User-centric design that creates intuitive and engaging digital experiences for your customers."
    },
    {
      icon: Database,
      title: "Data Analytics",
      description: "Turn your data into actionable insights with our advanced analytics and business intelligence solutions."
    },
    {
      icon: LineChart,
      title: "Digital Strategy",
      description: "Strategic consulting to help you navigate the digital landscape and achieve your business goals."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our <span className="text-primary">Services</span>
          </motion.h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive technology solutions designed to scale with your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all group"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>
              <Link href="/contact">
                <a className="text-primary font-medium hover:underline inline-flex items-center">
                  Learn more
                </a>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 bg-foreground text-background rounded-3xl p-12 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
           <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-6">Need a custom solution?</h2>
             <p className="text-background/80 mb-8 max-w-xl mx-auto text-lg">
               We specialize in solving unique challenges. Tell us about your project and we'll engineer the perfect solution.
             </p>
             <Link href="/contact">
               <Button size="lg" variant="secondary" className="rounded-full px-8 font-bold">
                 Get a Quote
               </Button>
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
