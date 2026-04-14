import { motion } from "framer-motion";
import luxuryImg from "../assets/images/luxury.jpg";// replace later with better image

export default function Luxury() {
  return (
   <section id="luxury" className="bg-[#0B0B0F] py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-xl"
        >
          <img
            src={luxuryImg}
            alt="Luxury Experience"
            className="w-full h-[400px] object-cover hover:scale-105 transition duration-500"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">
            A Curated Luxury Experience
          </h2>

          <p className="text-gray-400 text-lg mb-6">
            Aureon Mall redefines luxury retail with an exclusive collection of
            global fashion houses, designer boutiques, and bespoke experiences
            crafted for discerning audiences.
          </p>

          <button
  onClick={() => {
    const section = document.getElementById("luxury");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
  className="text-[#C9A96E] border border-[#C9A96E] px-6 py-3 rounded-full hover:bg-[#C9A96E] hover:text-black transition duration-300"
>
  Explore Luxury
</button>
        </motion.div>

      </div>
    </section>
  );
}