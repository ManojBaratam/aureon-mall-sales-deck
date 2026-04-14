import { motion } from "framer-motion";
import entertainmentImg from "../assets/images/entertainment.jpg";

export default function Entertainment() {
  return (
   <section id="entertainment" className="relative h-[80vh] w-full overflow-hidden">

      {/* Background Image */}
      <img
        src={entertainmentImg}
        alt="Entertainment"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Entertainment Beyond Expectations
          </h2>

          <p className="text-lg md:text-xl text-gray-300 mb-8">
            From immersive attractions to world-class events, Aureon Mall is a global stage for unforgettable experiences.
          </p>
        </motion.div>

      </div>
    </section>
  );
}