"use client";
import { useRef, useState } from "react";

export default function TicketForm(){
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState<string>("Standard");
  const [loading, setLoading] = useState<boolean>(false);

  const price = type === "VIP" ? 5000 : 3000;

 async function handleGenerate() {
  const name = nameRef.current?.value?.trim();
  const email = emailRef.current?.value?.trim();
  if (!name || !email) {
    alert("Remplis ton nom et email.");
    return;
  }

  setLoading(true);

  try {
    const res = await fetch("http://localhost/kota2025-backend/create_ticket.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, type, amount: price }),
    });

    if (!res.ok) throw new Error("Erreur serveur");

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `ticket-${Date.now()}.pdf`;
    link.click();

    alert("✔️ Ticket généré !");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    alert("❌ Erreur : " + err.message);
  } finally {
    setLoading(false);
  }
}


  return (
    <div className="text-center">
            <h2 className="text-4xl md:text-4xl font-bold mt-15 bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent">
              Réservez votre pass !
            </h2>
    <section
      id="tickets"
      className="max-w-6xl mx-auto px-6 mt-20 mb-20 grid md:grid-cols-2 gap-8"
    >
      <div className="card-je p-6">
        <h3 className="text-xl font-semibold mb-3">Acheter un billet</h3>
        <p className="text-sm text-gray-600 mb-4">
          Sélectionne ton type de billet et paie en ligne. Tu recevras ton ticket par email.
        </p>

        <div className="space-y-3">
          <input
            ref={nameRef}
            placeholder="Nom complet"
            className="w-full p-3 rounded-lg border"
          />
          <input
            ref={emailRef}
            placeholder="Email"
            className="w-full p-3 rounded-lg border"
          />
          <select
            title="ticket"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-3 rounded-lg border"
          >
            <option>Standard</option>
            <option>VIP</option>
          </select>

          <div className="flex items-center justify-between mt-2">
            <div className="text-gray-700">
              Montant: <span className="font-bold">{price.toLocaleString("fr-FR")} F</span>
            </div>
            <div className="flex gap-2">
              <a
                className="px-4 py-2 rounded-full bg-yellow-400 text-jeDark font-semibold"
                target="_blank"
                rel="noreferrer"
                href={`https://pay.wave.com/m/M_ci_waw-9EveeQZb/c/ci/?amount=6`}
              >
                Payer
              </a>
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="px-4 py-2 rounded-full bg-jeRed text-white"
              >
                {loading ? "Envoi..." : "Générer Ticket"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="card-je p-6">
          <h4 className="font-semibold">Aperçu</h4>
          <p className="text-sm text-gray-600 mt-2">
            Après paiement, nous t&apos;enverrons le ticket PDF par e-mail avec un QR code pour l&apos;entrée.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3">
            <div className="p-5 rounded-xl border border-gray-300 shadow-sm relative overflow-hidden bg-white">
  
  {/* Ligne décorative */}
  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-purple-600"></div>

  {/* HEADER */}
  <div className="text-center mt-2">
    <h3 className="text-lg font-bold text-gray-800">🎫 Ticket d’Entrée — K-OTA 2025</h3>
    <p className="text-xs text-gray-500 mt-1">Événement Pop-Culture & Cosplay</p>
  </div>

  {/* BODY */}
  <div className="mt-4 space-y-2">
    <div className="text-sm">
      <span className="font-semibold">Ticket ID :</span>{" "}
      <span className="font-mono text-gray-700">
        KOTA2025-XXXX
      </span>
    </div>

    <div className="text-sm">
      <span className="font-semibold">Nom :</span>{" "}
      <span className="text-gray-800">
        {nameRef.current?.value || "Nom du participant"}
      </span>
    </div>

    <div className="text-sm">
      <span className="font-semibold">Type :</span>{" "}
      <span className="text-gray-800">{type}</span>
    </div>

    <div className="text-sm">
      <span className="font-semibold">Prix :</span>{" "}
      <span className="text-gray-800">
        {price.toLocaleString("fr-FR")} F
      </span>
    </div>
  </div>

  {/* QR CODE Placeholder */}
  <div className="mt-4 flex justify-center">
    <div className="w-24 h-24 bg-gray-200 border rounded-lg flex items-center justify-center text-gray-500 text-xs">
      QR CODE
    </div>
  </div>

  {/* FOOTER */}
  <div className="mt-4 border-t pt-3 text-xs text-gray-500 leading-4">
    <p>🎟 Ticket non remboursable (sauf annulation de l’événement).</p>
    <p>📍 Contact : 01 02 03 04 05 — k-ota2025@event.com</p>
  </div>
</div>

          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
