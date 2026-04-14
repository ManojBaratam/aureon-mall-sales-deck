export default function Booking() {
  return (
    <section id="booking" className="bg-[#0F0F14] py-24 px-6 text-center">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-semibold mb-6">
          Book Your Event at Aureon
        </h2>

        <p className="text-gray-400 mb-10">
          Host unforgettable experiences at one of the world's most dynamic destinations.
        </p>

        <form className="space-y-6 text-left">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 bg-black border border-gray-700 rounded-lg text-white"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 bg-black border border-gray-700 rounded-lg text-white"
          />

          <input
            type="text"
            placeholder="Event Type (Concert, Launch, etc.)"
            className="w-full p-3 bg-black border border-gray-700 rounded-lg text-white"
          />

          <textarea
            placeholder="Event Details"
            className="w-full p-3 bg-black border border-gray-700 rounded-lg text-white"
            rows="4"
          ></textarea>

          <button className="w-full bg-[#C9A96E] text-black py-3 rounded-full font-semibold hover:scale-105 transition">
            Submit Inquiry
          </button>

        </form>
      </div>
    </section>
  );
}