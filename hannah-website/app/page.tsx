import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <header className="border-b border-zinc-200 bg-gray">
        <div className="flex items-center justify-center px-4 py-3 md:py-4">
          <p className="text-xs sm:text-sm md:text-md text-zinc-600 font-bold text-center">
            2802 Brewers Crossing Way, Hanover MD <span className="mx-1 sm:mx-2">|</span> <a href="tel:+14103301741" className="hover:text-zinc-900 underline">+1 (410) 330 1741</a>
          </p>
        </div>
      </header>
      <nav className="bg-white border-b border-zinc-200">
        <div className="flex flex-col md:flex-row items-center justify-between px-4 py-3 md:py-4 gap-4 md:gap-8">
          <Image src="/hannah-logo.png" alt="Furlow Consultation, LLC Logo" width={2000} height={80} className="hidden md:block md:w-32 h-auto" />
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm md:text-lg">
            <a href="/" className="text-gray hover:text-zinc-900">Home</a>
            <a href="/therapists" className="text-gray hover:text-zinc-900">Our Therapists</a>
            <a href="/services" className="text-gray hover:text-zinc-900">Services</a>
            <a href="/contact" className="text-gray hover:text-zinc-900">Contact</a>
          </div>
          <button className="bg-gray text-white px-4 md:px-6 py-2 rounded hover:bg-opacity-90 text-sm md:text-base whitespace-nowrap">
            Schedule Appointment
          </button>
        </div>
      </nav>
      <section className="w-full bg-gray py-12 md:py-16">
        <div className="flex flex-col items-center justify-center gap-6 px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center">
            Healing Found Here
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white text-center max-w-2xl">
            Start your journey to wellness today. Our compassionate therapists are ready to support you.
          </p>
          <button className="bg-white text-primary px-6 md:px-8 py-3 md:py-4 rounded font-semibold hover:bg-zinc-100 transition-colors duration-200 text-base md:text-lg">
            Schedule Appointment
          </button>
        </div>
      </section>
      <section className="w-full py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-zinc-50 rounded-lg shadow-md p-6 md:p-8 hover:shadow-lg transition-shadow duration-200">
              <h3 className="text-2xl font-bold text-primary mb-4">Relationship</h3>
              <p className="text-zinc-700">
                Strengthen your relationships with compassionate guidance. We help couples and individuals navigate communication, conflict resolution, and emotional intimacy.
              </p>
            </div>
            <div className="bg-zinc-50 rounded-lg shadow-md p-6 md:p-8 hover:shadow-lg transition-shadow duration-200">
              <h3 className="text-2xl font-bold text-primary mb-4">Family</h3>
              <p className="text-zinc-700">
                Foster healthy family dynamics and understanding. Our therapists work with families to improve connections, resolve conflicts, and support growth together.
              </p>
            </div>
            <div className="bg-zinc-50 rounded-lg shadow-md p-6 md:p-8 hover:shadow-lg transition-shadow duration-200">
              <h3 className="text-2xl font-bold text-primary mb-4">Youth</h3>
              <p className="text-zinc-700">
                Support young people through challenges and transitions. We provide a safe space for adolescents to explore emotions and build resilience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 bg-zinc-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray">Testimonies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-l-4 border-primary">
              <p className="text-zinc-700 mb-4 italic">"Furlow Consultation has been transformative for me. The therapists are compassionate, professional, and truly invested in my healing journey."</p>
              <p className="font-semibold text-gray">— Sarah M.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-l-4 border-primary">
              <p className="text-zinc-700 mb-4 italic">"I've tried other therapy practices, but Furlow Consultation stands out. The team really listens and helps you find solutions that work for your life."</p>
              <p className="font-semibold text-gray">— Michael J.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-l-4 border-primary">
              <p className="text-zinc-700 mb-4 italic">"Working with my therapist here has improved my relationships and mental health significantly. I'm grateful for the safe space they provide."</p>
              <p className="font-semibold text-gray">— Jessica L.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-l-4 border-primary">
              <p className="text-zinc-700 mb-4 italic">"The family therapy sessions have brought our family closer together. We finally have tools to communicate better."</p>
              <p className="font-semibold text-gray">— David & Emily R.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-l-4 border-primary">
              <p className="text-zinc-700 mb-4 italic">"As a teenager, I was hesitant about therapy, but the therapist made me feel comfortable. I'm doing so much better now."</p>
              <p className="font-semibold text-gray">— Alex T.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8 border-l-4 border-primary">
              <p className="text-zinc-700 mb-4 italic">"Professional, caring, and effective. Furlow Consultation has made a real difference in my life and my family's well-being."</p>
              <p className="font-semibold text-gray">— Patricia W.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-gray">
        <div className="flex items-center justify-center px-4 py-3 md:py-4">
          <p className="text-xs sm:text-sm md:text-md text-zinc-600 text-center">
            &copy; {new Date().getFullYear()} Furlow Consultation, LLC. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
