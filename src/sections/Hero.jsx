import { motion } from "framer-motion";
import heroImg from "../assets/images/hero.jpg";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-[#0B0B0F]">

      {/* Background Image */}
      <img
  src={heroImg}
  alt="Luxury Mall"
  className="absolute top-0 left-0 w-full h-full object-cover"
/>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Gradient Overlay (extra premium feel) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.25, 0.1, 0.25, 1.0]
          }}
          className="max-w-3xl"
        >
          {/* Staggered text reveal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 0.8,
              ease: [0.25, 0.1, 0.25, 1.0]
            }}
            className="text-5xl md:text-7xl font-bold leading-none tracking-tight mb-4 bg-gradient-to-r from-white to-gray-100 bg-clip-text text-transparent"
          >
            More Than a Mall.<br />A Global Destination.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5,
              duration: 0.8,
              ease: [0.25, 0.1, 0.25, 1.0]
            }}
            className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed tracking-wider"
          >
            Where retail, entertainment, and culture converge.
          </motion.p>

         <button
  onClick={() => {
    document.getElementById("stats").scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="bg-[#C9A96E] text-black px-8 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-lg transition duration-300"
>
  Explore Experience
</button>
        </motion.div>

      </div>
    </section>
  );
}