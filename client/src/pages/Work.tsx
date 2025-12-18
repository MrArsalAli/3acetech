import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import fintechImg from "@assets/generated_images/fintech_dashboard_abstract_visualization.png";
import ecoImg from "@assets/generated_images/smart_home_eco_technology_abstract.png";
import healthImg from "@assets/generated_images/digital_healthcare_medical_technology.png";
import logisticsImg from "@assets/generated_images/urban_logistics_map_technology.png";

export default function Work() {
  const projects = [
    {
      title: "FinTech Dashboard",
      category: "Web Application",
      image: fintechImg,
      description: "A comprehensive financial analytics platform handling millions of transactions in real-time."
    },
    {
      title: "EcoSmart Home",
      category: "IoT Mobile App",
      image: ecoImg,
      description: "Smart home control interface for energy efficiency and automation."
    },
    {
      title: "HealthConnect",
      category: "Healthcare Platform",
      image: healthImg,
      description: "Telemedicine platform connecting patients with specialists worldwide."
    },
    {
      title: "Urban Logistics",
      category: "Enterprise Software",
      image: logisticsImg,
      description: "AI-powered route optimization for last-mile delivery fleets."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-16 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Selected <span className="text-primary">Work</span>
          </motion.h1>
          <p className="text-xl text-muted-foreground">
            A showcase of our best projects. We take pride in delivering excellence across every pixel and line of code.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              <div className="aspect-video w-full overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
              </div>
              
              <div className="p-8 relative">
                <div className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">{project.category}</div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                <Button variant="outline" className="rounded-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                  View Case Study <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
