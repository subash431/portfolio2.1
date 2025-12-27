import { motion } from 'framer-motion';
import { 
  Palette, Code2, Database, Wrench,
  Figma, PenTool, Film, Layout,
  FileCode, Globe, Smartphone, Layers,
  Terminal, Server, Braces, GitBranch
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Design & Creative Tools',
    icon: Palette,
    color: 'from-pink-500 to-rose-400',
    skills: [
      { name: 'Adobe Photoshop', level: 90, icon: PenTool },
      { name: 'Adobe Illustrator', level: 85, icon: PenTool },
      { name: 'Adobe InDesign', level: 80, icon: Layout },
      { name: 'After Effects', level: 75, icon: Film },
      { name: 'Figma', level: 90, icon: Figma },
      { name: 'Adobe XD', level: 85, icon: Layers },
    ],
  },
  {
    title: 'Frontend & Web',
    icon: Code2,
    color: 'from-primary to-cyan-400',
    skills: [
      { name: 'HTML5', level: 95, icon: FileCode },
      { name: 'CSS3', level: 92, icon: FileCode },
      { name: 'JavaScript', level: 88, icon: Braces },
      { name: 'React.js', level: 85, icon: Globe },
      { name: 'Angular', level: 75, icon: Globe },
      { name: 'Tailwind CSS', level: 90, icon: Smartphone },
      { name: 'Bootstrap', level: 88, icon: Layout },
    ],
  },
  {
    title: 'Backend & Programming',
    icon: Database,
    color: 'from-secondary to-purple-400',
    skills: [
      { name: 'Python', level: 70, icon: Terminal },
      { name: 'Java', level: 65, icon: Terminal },
      { name: 'SQL', level: 70, icon: Server },
      { name: 'Node.js (Basic)', level: 60, icon: Server },
    ],
  },
  {
    title: 'Tools & Workflow',
    icon: Wrench,
    color: 'from-orange-500 to-amber-400',
    skills: [
      { name: 'Git', level: 85, icon: GitBranch },
      { name: 'GitHub', level: 88, icon: GitBranch },
      { name: 'VS Code', level: 92, icon: Terminal },
      { name: 'Agile/Scrum', level: 80, icon: Layers },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A blend of creative design expertise and technical development skills
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} shadow-lg`}>
                    <category.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <skill.icon className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 1, 
                            delay: categoryIndex * 0.1 + skillIndex * 0.05,
                            ease: "easeOut" 
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
