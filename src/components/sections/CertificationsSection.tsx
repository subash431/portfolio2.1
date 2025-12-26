import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, Building } from 'lucide-react';

const certifications = [
  {
    title: 'React.js Complete Guide',
    issuer: 'Udemy',
    date: '2023',
    credential: 'UC-XXXXX',
    skills: ['React Hooks', 'Redux', 'React Router', 'Context API'],
    color: 'from-primary to-cyan-400',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'Coursera',
    date: '2023',
    credential: 'CERT-XXXXX',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
    color: 'from-secondary to-purple-400',
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: '2022',
    credential: 'FCC-XXXXX',
    skills: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid'],
    color: 'from-green-500 to-emerald-400',
  },
  {
    title: 'JavaScript Algorithms',
    issuer: 'freeCodeCamp',
    date: '2022',
    credential: 'FCC-XXXXX',
    skills: ['ES6+', 'Data Structures', 'Algorithms', 'Problem Solving'],
    color: 'from-orange-500 to-amber-400',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

const CertificationsSection = () => {
  return (
    <section id="certifications" className="section-padding bg-card/30">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Continuous learning and professional development through industry-recognized certifications
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 h-full hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cert.color} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />
                
                <div className="relative">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} shadow-lg flex-shrink-0`}>
                      <Award className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-foreground truncate">{cert.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Building className="w-4 h-4" />
                        <span>{cert.issuer}</span>
                        <span className="text-border">•</span>
                        <Calendar className="w-4 h-4" />
                        <span>{cert.date}</span>
                      </div>
                    </div>
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 rounded-lg bg-muted hover:bg-primary/20 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </motion.a>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Credential ID */}
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <span className="text-xs text-muted-foreground">
                      Credential ID: {cert.credential}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;
