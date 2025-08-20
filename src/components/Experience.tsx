import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Calendar, MapPin, Users, Code, Award, TrendingUp } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Project Developer & Technical Trainer",
      company: "Yale IT Skill Hub",
      location: "Coimbatore, Tamil Nadu",
      period: "August 2025 - Present",
      type: "Full-time",
      description: "Leading technical training programs and developing innovative projects while mentoring aspiring developers.",
      achievements: [
        "Completed a 4-month intensive project-based training internship before transitioning to a full-time role",
        "Assisted in the development of web applications using Python, Django, MySQL, MongoDB, HTML, CSS, JavaScript, and Bootstrap",
        "Supported the creation of AI-powered applications including AI Image Generator and AI Chatbot with design, coding, and debugging",
        "Guided and mentored 20+ students in building real-world projects such as E-commerce Website, Student Management System, and Blog Application",
        "Helped learners with debugging and improving code quality following best practices",
        "Developed WordPress websites for clients, implementing responsive design and optimizing site performance",
        "Applied SEO and Technical SEO strategies (keyword optimization, site performance, on-page SEO) to improve visibility of client websites"
      ],
      technologies: ["Python", "Django", "MySQL", "MongoDB", "JavaScript", "HTML", "CSS", "Bootstrap", "WordPress", "AI/ML", "SEO"],
      icon: <Code className="h-6 w-6" />
    }
  ];

  const stats = [
    { icon: <Users className="h-8 w-8" />, value: "20+", label: "Students Mentored" },
    { icon: <Code className="h-8 w-8" />, value: "10+", label: "Projects Completed" },
    { icon: <Award className="h-8 w-8" />, value: "5+", label: "Client Websites" },
    { icon: <TrendingUp className="h-8 w-8" />, value: "100%", label: "Success Rate" }
  ];

  return (
    <section id="experience" className="py-20 bg-secondary/10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Professional <span className="text-primary">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey in the tech industry and the impact I've made
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="p-6 text-center bg-card/50 backdrop-blur-sm border border-primary/20 shadow-glow hover:shadow-glow-strong transition-all duration-300">
                <div className="text-primary mb-3 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-accent"></div>

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline Node */}
              <motion.div
                className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-glow"
                whileHover={{ scale: 1.2 }}
              />

              {/* Experience Card */}
              <div className="ml-20">
                <Card className="p-8 bg-card/50 backdrop-blur-sm border border-primary/20 shadow-glow hover:shadow-glow-strong transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div className="flex items-center gap-3 mb-4 lg:mb-0">
                      <div className="p-2 bg-primary/20 rounded-lg text-primary">
                        {experience.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">
                          {experience.title}
                        </h3>
                        <p className="text-xl text-primary font-semibold">
                          {experience.company}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{experience.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{experience.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {experience.description}
                  </p>

                  {/* Key Achievements */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-foreground mb-4">
                      Key Achievements & Responsibilities:
                    </h4>
                    <ul className="space-y-3">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <motion.li
                          key={achievementIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: achievementIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="leading-relaxed">{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm border border-primary/30"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="p-8 bg-card/30 backdrop-blur-sm border border-primary/20 shadow-glow">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Looking for New Opportunities
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              I'm passionate about taking on new challenges and contributing to innovative projects. 
              With my strong foundation in full-stack development, AI/ML, and technical training, 
              I'm ready to bring value to dynamic teams and organizations.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;