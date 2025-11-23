export default function Hero(){
  return (
    <section className="relative overflow-hidden py-20 pt-40" id="hero">
      <div className="sakura">
  <video autoPlay muted loop playsInline>
    <source src="deb.mp4" type="video/mp4" />
  </video>
</div>

      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div className="">
          <div className="inline-block px-3 py-1 rounded-full bg-jeYellow text-sm font-semibold text-jeLight">Événement • Cosplay • Musique</div>
          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold leading-tight text-jeLight">K-OTA 2025 — Rencontre pop-culture & cosplay</h1>
          <p className="mt-4 text-gray-300 max-w-xl">Plonge dans une expérience exceptionnelle où l’univers japonais rencontre l’énergie coréenne ! Entre traditions, culture pop, animations et bonne ambiance, cet événement te promet des moments mémorables.</p>

          <div className="mt-6 flex gap-3">
            <a href="#tickets" className="px-5 py-3 rounded-full bg-jeRed text-white font-semibold shadow-md">Acheter un billet</a>
            <a href="#programme" className="px-5 py-3 rounded-full border border-gray-200 text-gray-400">Voir le programme</a>
          </div>
        </div>

       
      </div>

      <div className="sakura" aria-hidden />
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent z-10"></div>

    </section>
  );
}
