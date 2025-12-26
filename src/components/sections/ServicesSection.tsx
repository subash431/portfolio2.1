import { motion } from 'framer-motion';
import { 
  Globe, Search, Share2, TrendingUp, 
  Code2, ShoppingCart, Palette, Rocket
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Custom websites tailored to your needs, from landing pages to complex web applications.',
    features: ['Dynamic Websites', 'E-commerce Solutions', 'Custom Business Sites', 'API Integration'],
    color: 'from-primary to-cyan-400',
    price: 'From $500',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Boost your online visibility and rank higher on search engines with proven strategies.',
    features: ['On-Page SEO', 'Keyword Research', 'Technical SEO', 'Ranking Strategy'],
    color: 'from-secondary to-purple-400',
    price: 'From $200/mo',
  },
  {
    icon: Share2,
    title: 'Social Media',
    description: 'Grow your brand presence with strategic content and community management.',
    features: ['Content Strategy', 'Social Management', 'Analytics Reports', 'Engagement Growth'],
    color: 'from-pink-500 to-rose-400',
    price: 'From $300/mo',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Comprehensive marketing solutions to grow your business and reach target audiences.',
    features: ['Brand Strategy', 'Ad Campaigns', 'Email Marketing', 'Conversion Optimization'],
    color: 'from-orange-500 to-amber-400',
    price: 'Custom Quote',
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
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-card/30">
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
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive digital solutions to help your business thrive in the online world
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Glow effect on hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl`} />
              
              <div className="relative glass-card rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300">
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} shadow-lg mb-6`}>
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>

                {/* Features */}
                <ul className="grid grid-cols-2 gap-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                  <span className="text-xl font-bold gradient-text">{service.price}</span>
                  <Button variant="hero-outline" size="sm" asChild>
                    <a href="#contact">Get Started</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
