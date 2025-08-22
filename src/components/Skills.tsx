import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { 
  Code2, 
  Database, 
  Globe, 
  BarChart3, 
  Wrench,
  Server 
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 className="h-6 w-6" />,
      skills: ["Python", "JavaScript", "HTML5", "CSS3"]
    },
    {
      title: "Frameworks & Libraries", 
      icon: <Server className="h-6 w-6" />,
      skills: ["Django", "Flask", "Bootstrap", "React(Basic)"]
    },
    {
      title: "Databases",
      icon: <Database className="h-6 w-6" />,
      skills: ["MySQL", "MongoDB", "SQLite"]
    },
    {
      title: "Data Science & ML",
      icon: <BarChart3 className="h-6 w-6" />,
      skills: ["NumPy", "Pandas", "Matplotlib","seaborn", "Scikit-learn"]
    },
    {
      title: "Web Technologies",
      icon: <Globe className="h-6 w-6" />,
      skills: ["WordPress", "SEO Optimization", "Responsive Design"]
    },
    
    {
      title: " Business Intelligence Tools",
      icon: <Wrench className="h-6 w-6" />,
      skills: ["Power BI (Dashboard creation, DAX, Data Modeling)", "Tableau (KPI Dashboards, Data Storytelling)"]
    },
    {
      title: "Tools & Others",
      icon: <Wrench className="h-6 w-6" />,
      skills: ["Git & GitHub", "Postman", "Canva"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-secondary/10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            My <span className="text-primary">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 bg-card/50 backdrop-blur-sm border border-primary/20 shadow-glow hover:shadow-glow-strong transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/20 rounded-lg text-primary">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      className="text-foreground font-medium bg-primary/10 px-3 py-2 rounded-lg hover:bg-primary/20 transition"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
