
import React from 'react';
import { motion } from 'framer-motion';

const SectionContainer = ({ 
  children, 
  className = '', 
  animate = true,
  delay = 0,
  id = ''
}) => {
  const content = (
    <section id={id} className={`py-20 lg:py-24 ${className}`}>
      <div className="section-container">
        {children}
      </div>
    </section>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, delay }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
};

export default SectionContainer;
