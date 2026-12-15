import { motion } from "framer-motion";
import { Download, Eye, FileText, CheckCircle2 } from "lucide-react";
import certificationsImg from "@/assets/certifications.png";
import brochurePDF from "@/assets/brochure.pdf";

const Certifications = () => {
  const handleViewBrochure = () => {
    window.open(brochurePDF, "_blank");
  };

  return (
    <section id="certifications" className="py-16 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Quality & Trust
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            International Certifications
          </h2>
        </motion.div>

        {/* Certifications Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-start md:justify-center overflow-x-auto md:overflow-x-visible pb-4 scrollbar-hide snap-x snap-mandatory px-4 md:px-0"
        >
          <div className="bg-white rounded-2xl p-6 shadow-card border border-border hover:shadow-hover transition-all duration-300 w-full min-w-[1000px] md:min-w-0 snap-center">
            <img
              src={certificationsImg}
              alt="Certifications and Accreditations"
              className="w-full h-auto object-contain max-h-64"
            />
          </div>
        </motion.div>

        {/* E-Brochure Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            className="bg-gradient-to-br from-green-400/30 to-emerald-500/30 rounded-3xl p-10 shadow-lg relative overflow-hidden backdrop-blur-sm"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            {/* Background glow effect - subtle */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-green-200/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-green-200/5 rounded-full blur-3xl" />

            <div className="relative z-10">
              {/* Icon and Text Content - Top */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-8"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-3 bg-green-500/20 rounded-full">
                    <FileText className="h-8 w-8 text-green-700" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
                      Download Our Brochure
                    </h3>
                    <p className="text-gray-600 text-sm">Complete product information</p>
                  </div>
                </div>

                <motion.p
                  className="text-gray-700 text-base mb-6 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Get comprehensive information about our premium uPVC windows, doors, and ventilators with complete specifications and features.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { icon: <CheckCircle2 className="h-5 w-5" />, text: "Product catalog & specifications" },
                    { icon: <CheckCircle2 className="h-5 w-5" />, text: "Color & finish options" },
                    { icon: <CheckCircle2 className="h-5 w-5" />, text: "Installation guidelines" }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.25 + index * 0.05 }}
                    >
                      <div className="text-green-600 flex-shrink-0">
                        {item.icon}
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Buttons Section - Bottom with Download Left, View Right */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.a
                  href={brochurePDF}
                  download="New-Verticals-Brochure.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-green-600 hover:bg-green-50 font-bold rounded-xl shadow-md transition-all border border-green-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <Download className="h-5 w-5" />
                  <span>Download PDF</span>
                </motion.a>
                <motion.button
                  onClick={handleViewBrochure}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/60 backdrop-blur border border-green-300 text-green-700 hover:bg-white/80 font-bold rounded-xl transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <Eye className="h-5 w-5" />
                  <span>View Online</span>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
