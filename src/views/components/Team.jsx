// src/views/components/Team.js
import React from 'react';
import { motion } from 'framer-motion';
import { teamMembers } from '../../models/companyData';

const Team = () => {
  return (
    <motion.section
      id="team"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="py-20 bg-base-200"
    >
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center mb-4"
        >
          Our Team
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-base-content/70 mb-12 max-w-3xl mx-auto"
        >
          A strong and dedicated team of professionals driving Visijaya's success.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-base-100 p-6 rounded-lg shadow-md text-center"
            >
              <div className="avatar placeholder mb-4">
                <div className="bg-neutral-focus text-neutral-content rounded-full w-16">
                  <span className="text-xl">{member.count}</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold">{member.role}</h3>
              <p className="text-base-content/80 mt-2">{member.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Team;