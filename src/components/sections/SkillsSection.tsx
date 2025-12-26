import { motion } from 'framer-motion';
import { 
  Code, Database, Wrench, Palette, 
  FileCode2, Braces, Globe, Server,
  GitBranch, Figma, Terminal, Layout
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Layout,
    color: 'from-primary to-cyan-400',
    skills: [
      { name: 'HTML5', level: 95, icon: Globe },
      { name: 'CSS3', level: 90, icon: Palette },
      { name: 'JavaScript', level: 88, icon: Braces },
      { name: 'React.js', level: 85, icon: Code },
      { name: 'Next.js', level: 80, icon: FileCode2 },
      { name: 'Tailwind CSS', level: 90, icon: Palette },
    ],
  },
  {
    title: 'Backend & Database',
    icon: Server,
    color: 'from-secondary to-purple-400',
    skills: [
      { name: 'Node.js', level: 75, icon: Server },
      { name: 'SQL', level: 80, icon: Database },
      { name: 'MongoDB', level: 70, icon: Database },
      { name: 'REST APIs', level: 85, icon: Globe },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-green-500 to-emerald-400',
    skills: [
      { name: 'Git', level: 88, icon: GitBranch },
      { name: 'GitHub', level: 90, icon: GitBranch },
      { name: 'VS Code', level: 95, icon: Terminal },
      { name: 'Figma', level: 75, icon: Figma },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-card/30">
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
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A comprehensive toolkit of modern technologies for building exceptional web experiences
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} shadow-lg`}>
                  <category.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group/skill"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className="w-4 h-4 text-muted-foreground group-hover/skill:text-primary transition-colors" />
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
