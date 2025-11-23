
    import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-purple-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
              K-OTA2025
            </h3>
            <p className="text-gray-300 mb-4">
              Un événement inoubliable qui relie le Japon et la Corée du Sud. 
              Manga, chorégraphie, jeux et bien plus encore !
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-pink-400 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-pink-400 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-pink-400 transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Informations</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="mt-1 text-pink-400" />
                <span>Angré Pharmacie des allés, Abidjan</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-pink-400" />
                <span>+225 05 95 67 13 70</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#hero" className="hover:text-pink-400 transition-colors">Accueil</a>
              </li>
              <li>
                <a href="#programme" className="hover:text-pink-400 transition-colors">Programme</a>
              </li>
              <li>
                <a href="#tickets" className="hover:text-pink-400 transition-colors">Billets</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-pink-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 K-OTA2025. Tous droits réservés.</p>
        </div>
      </div>
    </footer>

  );
}
