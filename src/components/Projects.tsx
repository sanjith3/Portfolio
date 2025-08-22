import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import aiImg from "@/assets/ai.png";
import atmImg from "@/assets/atm.jpg";
import multiImg from "@/assets/image.png";

const Projects = () => {
  const projects = [
    {
      title: "AI Image Generator",
      description: "AI-powered web app built with Python and Django that dynamically generates images using deep learning models, featuring a simple interface with HTML and CSS integration",
      technologies: ["Python", "TensorFlow", "Django", "HTML", "CSS", "JavaScript"],
      image: aiImg,
      github: "https://github.com/sanjith3/Ai-image-generator-project",
    },
    {
      title: "Travel Planner Estimation ",
      description: "Smart travel planner for Tamil Nadu districts that estimates trip cost and time, helping users plan itineraries efficiently with accurate budget and schedule predictions.",
      technologies: ["Django", "scikit-learn", " NumPy","Python", "HTML", "CSS", "JavaScript"],
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop",
      github: "https://github.com/sanjith3/travel-planner",
    },
    {
      title: "Multiple Tools Suite",
      description: "Collection of utilities including PDF to Word Converter, YouTube Video to Audio Downloader, Email Generator, QR Scanner, and Background Image Remover using Python and web technologies",
      technologies: ["Python", "Django", "HTML", "CSS", "JavaScript"],
      image: multiImg,
      github: "https://github.com/sanjith3/-Multiple-Tools-Suite",
    },
    {
      title: "IntelSkillZone WordPress Websitest",
      description: "Designed and developed client websites using WordPress,implementing responsive themes, plugins, and customization. Applied SEO & Technical SEO practices (keyword optimization, performance tuning, site structure) to improve search rankings.",
      technologies: [" WordPress", "SEO", "HTML", "CSS"],
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=500&h=300&fit=crop",
      github: "https://intellskillzone.com/",
    },
    {
      title: "ATM Banking System",
      description: "Web-based ATM banking simulation with secure login, balance inquiry, deposits, withdrawals for seamless virtual banking experience.",
      technologies: ["Python", "Django", "HTML", "CSS", "JavaScript"],
      image: atmImg,
      github: "https://github.com/sanjith3/-ATM-Banking-System",
    },
    {
      title: "Event Ticket Booking System",
      description: "Online event ticket booking system , secure booking, and easy event management for a smooth and hassle-free user experience.",
      technologies: ["Python", "MySql","HTML","CSS", "JavaScript","flask"],
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&h=300&fit=crop",
      github: "https://github.com/sanjith3/event-management",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            My <span className="text-primary">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my latest work and creative solutions
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card/50 backdrop-blur-sm border border-primary/20 shadow-glow hover:shadow-glow-strong transition-all duration-300 h-full flex flex-col justify-between">
                <CardContent className="p-6 flex flex-col h-full">
                  
                  {/* Image */}
                  <div className="h-40 w-full overflow-hidden rounded-xl mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-secondary/50 text-primary text-xs rounded border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Button Centered */}
                  <div className="mt-auto flex justify-center">
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="h-4 w-4 mr-2" />
                      View on GitHub
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
         {/* View More Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-glow hover:shadow-glow-strong transition-all duration-300"
            onClick={() => window.open('https://github.com/sanjith3?tab=repositories', '_blank')}
          >
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
