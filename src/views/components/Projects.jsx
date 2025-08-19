// src/views/components/Projects.js
import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../models/companyData';

const Projects = () => {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="py-20 bg-base-100"
    >
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-4"
        >
          Project Highlights
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-base-content/70 mb-12 max-w-3xl mx-auto"
        >
          A showcase of our successful collaborations and completed projects.
        </motion.p>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`card bg-base-200 shadow-xl ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}
            >
              <div className="card-body">
                <h3 className="card-title text-primary">{project.title}</h3>
                <p className="text-sm text-base-content/70">Client: {project.client}</p>
                <div className="py-2">
                  <span className="badge badge-outline mr-2 mb-2">{project.category}</span>
                  {project.services.map((service, i) => (
                    <span key={i} className="badge badge-primary badge-outline mr-2 mb-2">{service}</span>
                  ))}
                </div>
                <div className="card-actions justify-end">
                  <div className="badge badge-secondary">{project.status}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Projects;