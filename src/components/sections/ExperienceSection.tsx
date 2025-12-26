import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Building2, Users } from 'lucide-react';

const experiences = [
  {
    title: 'Founder & Lead Developer',
    company: 'Digital Agency',
    period: '2022 - Present',
    type: 'Entrepreneurship',
    icon: Building2,
    description: 'Founded a digital solutions agency delivering web development, SEO optimization, and social media marketing services to diverse clients.',
    achievements: [
      'Delivered 30+ client projects ranging from e-commerce to portfolio sites',
      'Implemented SEO strategies resulting in 200%+ traffic growth for clients',
      'Built and managed social media presence for multiple brands',
    ],
  },
  {
    title: 'Web Development Intern',
    company: 'CodSoft Company',
    period: '2023',
    type: 'Internship',
    icon: Briefcase,
    description: 'Contributed to full-stack web development projects, gaining hands-on experience with modern frameworks and agile methodologies.',
    achievements: [
      'Developed responsive UI components using React and Tailwind CSS',
      'Collaborated with senior developers on API integration',
      'Participated in code reviews and agile sprint planning',
    ],
  },
  {
    title: 'Course Instructor',
    company: 'Tech Training Academy',
    period: '2022 - 2023',
    type: 'Teaching',
    icon: GraduationCap,
    description: 'Taught programming fundamentals and web development to aspiring developers, creating comprehensive curriculum and mentoring students.',
    achievements: [
      'Taught C, C++, Python, and Web Development to 100+ students',
      'Developed cybersecurity awareness training modules',
      'Mentored students in building portfolio projects',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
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
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A journey of continuous learning, teaching, and building impactful digital solutions
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent hidden sm:block" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 hidden sm:block">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/30"
                  />
                </div>

                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} sm:ml-16 md:ml-0`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-card rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
                  >
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg">
                        <exp.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                            {exp.type}
                          </span>
                          <span className="text-sm text-muted-foreground">{exp.period}</span>
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
