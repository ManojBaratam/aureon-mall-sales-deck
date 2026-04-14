import { motion } from "framer-motion";

// Import images
import img1 from "../assets/images/retail1.jpg";
import img2 from "../assets/images/retail2.jpg";
import img3 from "../assets/images/retail3.jpg";
import img4 from "../assets/images/retail4.jpg";

const brands = [
  { title: "Luxury Fashion", image: img1 },
  { title: "Global Retail", image: img2 },
  { title: "Flagship Stores", image: img3 },
  { title: "Premium Boutiques", image: img4 },
];

export default function Retail() {
  return (
   <section id="retail" className="bg-gradient-to-b from-[#14141A] to-[#0B0B0F] py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-semibold mb-12"
        >
          A Global Retail Powerhouse
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {brands.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative overflow-hidden rounded-xl group cursor-pointer"
            >
              
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition duration-300"></div>

              {/* Text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-xl md:text-2xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>

            </motion.div>
          ))}

        </div>
      </div>
      <div className="h-10 bg-gradient-to-b from-[#0B0B0F] to-transparent"></div>
    </section>
  );
}