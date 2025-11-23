'use client';
import { Utensils, Gamepad2, Music, Gift } from "lucide-react";

export default function Index() {
  return (
    
    <div className="min-h-screen bg-white text-gray-900">

      {/* Intro Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent">
              Un Événement Unique
            </h2>
            <p className="text-xl leading-relaxed text-gray-600">
             Préparez-vous pour vivre un moment inoubliable qui relie le Japon et la Corée du Sud. Mangas, Chorées et jeux seront au rendez-vous alors que tu sois fan d&apos;animés ou que tu sois Army, cet événement est fait pour toi, ne te fais pas raconter!
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20" id="planing">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
            Au Programme
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            
            <div className="p-6 rounded-2xl bg-white shadow-sm border-2 border-purple-400 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Nourriture</h3>
              <p className="text-gray-600">
                Nouilles, Onigiri, Attiéké Poulet Mayo...
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white sshadow-sm border-2 border-purple-400 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <Gamepad2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Jeux & Quiz</h3>
              <p className="text-gray-600">
                Jeux vidéo, quiz anime, défis fun !
              </p>
            </div>

             <div className="relative w-[280px] mx-auto mt-6">

               <img
                src="/naruto.png" 
                alt="Naruto "
                className="absolute -top-24 left-1/2 -translate-x-1/2 w-40 z-0 pointer-events-none"
               />
            <div className="p-6 rounded-2xl bg-white shadow-sm border-2 border-purple-400 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <Music className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Animations</h3>
              <p className="text-gray-600">
                Musique, piscine, billard, ambiance !
              </p>
            </div>
              </div>
  
            <div className="p-6 rounded-2xl bg-white shadow-sm border-2 border-purple-400 text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Tombola</h3>
              <p className="text-gray-600">
                Gagne des lots incroyables !
              </p>
            </div>
          </div>
        </div>
      </section>
 
       <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 " >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="/hero-event.png" alt="Hero Event" className="w-full h-96 object-cover" />
          </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                JAPONXCOREE
              </h2>
              <p className="text-xl text-gray-700 mb-6">
                Entre l’âme du Japon et le rythme de la Corée du Sud, découvre une journée où passions et divertissements s’entremêlent. Activités, danse, pop culture et ambiance de folie : tout est réuni pour que tu passes un moment hors du commun !
                
              </p>
              
            </div>
          </div>
        </div>
      </section>
       <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 " >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ne Manquez Pas Cet Événement !
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-600">
            Réservez votre billet maintenant et vivez une journée inoubliable !
          </p>

          <a href="#tickets">
            <button className="px-10 py-4 font-bold bg-purple-600 text-white rounded-xl shadow-xl hover:bg-purple-700 transition">
              Réserver Maintenant
            </button>
          </a>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src="/hero-event1.jpg" alt="Hero Event" className="w-full h-96 object-cover" />
          </div>
          </div>
        </div>
      </section>


    </div>
  );
}
