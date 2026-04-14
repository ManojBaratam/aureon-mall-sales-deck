import { motion } from "framer-motion";

const stats = [
  { number: "100M+", label: "Annual Visitors" },
  { number: "1200+", label: "Global Brands" },
  { number: "5M+", label: "Sq. Ft. Retail Space" },
];

export default function Stats() {
  return (
   <section
  id="stats"
  className="bg-gradient-to-b from-[#0B0B0F] to-[#111118] py-24 px-6"
>
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-semibold mb-12"
        >
          A Destination of Unmatched Scale
        </motion.h2>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="border border-[#27272A] rounded-xl p-8 hover:scale-105 transition"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-[#C9A96E] mb-4">
                {item.number}
              </h3>
              <p className="text-gray-400 text-lg">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}