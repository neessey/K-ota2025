export default function Header() {
  return (
    <header className="bg-transparent absolute top-0 left-0 w-full z-50 ">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="flex items-center gap-4">
        
        </div>

        <nav className="flex items-center gap-3">
          <a href="#accueil" className="text-sm px-4 py-2 font-medium text-white transition-colors hover:text-pink-600">
            Accueil
          </a>

          <a href="#tickets" className="text-sm px-4 py-2 font-medium text-white transition-colors hover:text-pink-600">
            Billets
          </a>

          <a href="#planing" className="text-sm px-4 py-2 font-medium text-white transition-colors hover:text-pink-600">
            Programme
          </a>

          <a href="#contact" className="text-sm px-4 py-2 font-medium text-white transition-colors hover:text-pink-600">
            Contact
          </a>

          <a
            href="#tickets"
            className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-white font-bold px-3 py-2 rounded-lg transition"
          >
            Réserver
          </a>
        </nav>

      </div>
    </header>
  );
}
