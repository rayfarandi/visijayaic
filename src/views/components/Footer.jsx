// src/views/components/Footer.js
import React from 'react';
import { motion } from 'framer-motion';
import { companyData } from '../../models/companyData';

const Footer = () => {
  return (
    <footer className="bg-base-300 text-base-content py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-xl font-bold text-primary">VISIJAYA</div>
            <p className="text-base-content/70 text-sm mt-2">
              Leading telecommunications and data communication solutions provider since 2001, delivering innovative infrastructure and network optimization services.
            </p>
            <p className="text-base-content/70 text-sm mt-2">Established: April 28, 2001</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-bold mb-4">Quick Contact</h3>
            <ul className="space-y-2 text-base-content/80">
              <li>{companyData.contact.phone}</li>
              <li>{companyData.contact.mobile}</li>
              {companyData.contact.email.map((email, i) => <li key={i}>{email}</li>)}
              <li>{companyData.contact.address}</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-bold mb-4">Our Services</h3>
            <ul className="space-y-2 text-base-content/80">
              <li>Telecommunications Infrastructure</li>
              <li>Network Optimization</li>
              <li>WiFi & CCTV Solutions</li>
              <li>In Building Coverage</li>
              <li>FTTH Implementation</li>
              <li>Survey & Design Services</li>
            </ul>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-base-content/20 mt-8 pt-6 text-center text-base-content/60 text-sm"
        >
          © 2024 Visijaya Insan Cemerlang. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;