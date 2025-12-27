import { motion } from 'framer-motion';
import { Calendar, MapPin, Building2 } from 'lucide-react';

const experiences = [
  {
    title: 'Graphic Designer / Web Designer',
    company: 'Primate Labs',
    location: 'Toronto, ON',
    period: 'Feb 2024 – Present',
    type: 'Full-time',
    description: 'Creating impactful visual designs and web solutions for tech products.',
    achievements: [
      'Designed marketing banners, promotional graphics, and social media assets',
      'Collaborated with marketing teams to align visuals with brand strategy',
      'Managed multiple design projects under tight deadlines',
      'Created responsive web visuals and UI components',
    ],
    color: 'from-primary to-cyan-400',
  },
  {
    title: 'Graphic Designer / Visual Marketing Support',
    company: "Allan's Pastry Shop",
    location: 'Scarborough, ON',
    period: 'Sept 2023 – Jan 2024',
    type: 'Part-time',
    description: 'Handled all visual marketing materials for a local bakery business.',
    achievements: [
      'Created posters, signage, menus, and social media content',
      'Maintained consistent branding across print and digital platforms',
      'Designed seasonal promotional campaigns',
      'Increased social media engagement through visual content',
    ],
    color: 'from-pink-500 to-rose-400',
  },
  {
    title: 'Front-End Software Engineer (Design-Focused)',
    company: 'Encoder Inc. Pvt. Ltd.',
    location: 'Nepal',
    period: 'Jan 2020 – Jan 2022',
    type: 'Full-time',
    description: 'Built visually engaging, responsive user interfaces for web applications.',
    achievements: [
      'Built responsive user interfaces using modern web technologies',
      'Converted design mockups into clean, performant web layouts',
      'Collaborated with backend developers on API integration',
      'Optimized website performance and user experience',
    ],
    color: 'from-secondary to-purple-400',
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-transparent to-card/30" />
      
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
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            My professional journey in design and development
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title + exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} shadow-lg shadow-primary/30`}
                />
              </div>

              {/* Content */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 pl-8 md:pl-0' : 'md:pl-12 pl-8'}`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
                >
                  {/* Header */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${exp.color} text-primary-foreground`}>
                      {exp.type}
                    </span>
                  </div>

                  {/* Title & Company */}
                  <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-primary mb-4">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4">{exp.description}</p>

                  {/* Achievements */}
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className={`w-1.5 h-1.5 rounded-full mt-2 bg-gradient-to-r ${exp.color} flex-shrink-0`} />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
