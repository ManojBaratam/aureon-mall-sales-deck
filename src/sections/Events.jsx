import { motion } from "framer-motion";

export default function Events() {
  return (
   <section
  id="events"
  className="bg-gradient-to-b from-[#0B0B0F] to-[#111118] py-28 px-6 text-center"
>

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-semibold mb-6"
        >
          A Global Stage for Events & Experiences
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-lg mb-10"
        >
          Aureon Mall hosts world-class concerts, brand activations, and
          immersive events that attract millions of visitors every year.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row justify-center gap-6"
        >
         <button
  onClick={() => {
    document.getElementById("booking").scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="bg-[#C9A96E] text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition duration-300"
>
  Book an Event
</button>

          <button
  onClick={() => {
    document.getElementById("booking").scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="border border-[#C9A96E] text-[#C9A96E] px-8 py-3 rounded-full hover:bg-[#C9A96E] hover:text-black transition duration-300"
>
  Partner With Us
</button>
        </motion.div>

      </div>
    </section>
  );
}