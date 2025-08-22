import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Target } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "B.Sc. (Information Technology)",
      institution: "Sankara College of Science and Commerce",
      university: "Bharathiar University",
      location: "Coimbatore, India",
      period: "2022 - 2025",
      grade: "74%",
      icon: <GraduationCap className="h-6 w-6" />
    },
    {
      degree: "Higher Secondary (Science)",
      institution: "Sri Ramakrishna Mission Vidyalaya Swami Shivananda Higher Secondary School",
      location: "Coimbatore, India", 
      period: "2018 - 2019",
      grade: "67%",
      icon: <BookOpen className="h-6 w-6" />
    },
    {
      degree: "SSLC",
      institution: "Corporation High School",
      location: "Coimbatore,India",
      period: "2016 - 2017",
      grade: "78.6%",
      icon: <Target className="h-6 w-6" />
    }
  ];

  const certifications = [
    {
      title: "Python",
      provider: "HackerRank",
      year: "2025",
    },
    {
      title: "Full Stack Python",
      provider: "Yale IT Skill Hub",
      year: "2024",
    },
    {
      title: "Python Stack",
      provider: "Great Learning",
      year: "2024",
    },
    {
      title: "MySQL Basics", 
      provider: "Great Learning",
      year: "2024",
    },
    {
      title: "Front End Development HTML",
      provider: "Great Learning", 
      year: "2024",
    }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Education & <span className="text-primary">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My academic journey and continuous learning path
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative mb-20">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-accent"></div>

          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative mb-12 last:mb-0"
            >
              <motion.div
                className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-glow"
                whileHover={{ scale: 1.2 }}
              />
              <div className="ml-20">
                <Card className="p-8 bg-card/50 backdrop-blur-sm border border-primary/20 shadow-glow hover:shadow-glow-strong transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex items-start gap-4 mb-4 lg:mb-0">
                      <div className="p-3 bg-primary/20 rounded-lg text-primary flex-shrink-0">
                        {edu.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">
                          {edu.degree}
                        </h3>
                        <p className="text-lg text-primary font-semibold mb-1">
                          {edu.institution}
                        </p>
                        {edu.university && (
                          <p className="text-muted-foreground mb-2">
                            {edu.university}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{edu.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-primary font-semibold">
                        <Award className="h-4 w-4" />
                        <span className="text-sm">{edu.grade}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-foreground text-center mb-8">
            Professional <span className="text-primary">Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="p-6 bg-card/50 backdrop-blur-sm border border-primary/20 shadow-glow hover:shadow-glow-strong transition-all duration-300 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/20 rounded-lg text-primary">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-foreground">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-primary font-semibold">
                        {cert.provider} • {cert.year}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="p-8 bg-card/30 backdrop-blur-sm border border-primary/20 shadow-glow">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Key Achievements
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">AI & Full Stack Projects Built</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">20+</div>
                <div className="text-muted-foreground">Students Guided in Python/Django</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">5+</div>
                <div className="text-muted-foreground">WordPress Client Websites with SEO</div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
