import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import profileImage from "@/assets/sanjith-profile.png"; // Ensure this path is correct

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-accent mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <Card className="p-1  bg-gradient-accent border-0">
                <div className="w-full h-96 rounded-lg overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Sanjith M - About"
                    className="w-full h-full object-contain rounded-lg shadow-lg bg-background"
                    loading="lazy"
                  />
                </div>
              </Card>
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 border-4 border-primary rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-6"
          >
            <Card className="p-8 bg-card/50 backdrop-blur-sm border border-primary/20 shadow-glow">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Python / Full Stack Developer
              </h3>
              
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm a passionate <span className="text-primary font-semibold">Python & Full Stack Developer</span> with extensive experience in building AI-powered applications, Django web applications, and WordPress websites.
                </p>
                
                <p>
                  My expertise spans across <span className="text-primary font-semibold">MySQL, MongoDB, HTML, CSS, JavaScript, and Bootstrap</span>, enabling me to create comprehensive web solutions from frontend to backend.
                </p>
                
                <p>
                  I have a strong foundation in <span className="text-primary font-semibold">SEO optimization and Data Analysis</span> using tools like Pandas, NumPy, Matplotlib, and Scikit-learn, which allows me to build data-driven applications that perform exceptionally well.
                </p>
                
                <p>
                  Currently working as a <span className="text-primary font-semibold">Project Developer & Technical Trainer</span> at Yale IT Skill Hub, where I mentor students and develop cutting-edge projects that solve real-world problems.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-primary/20">
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-sm text-muted-foreground">Projects Built</div>
                </motion.div>
                
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="text-2xl font-bold text-primary">20+</div>
                  <div className="text-sm text-muted-foreground">Students Mentored</div>
                </motion.div>
                
                <motion.div
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  
                  {/*<div className="text-2xl font-bold text-primary">1</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>*/}
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;