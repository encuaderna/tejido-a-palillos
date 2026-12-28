import React from "react";
import PageHeader from "@/components/PageHeader";

const SHARE_LINKS = [
  {
    name: "WhatsApp",
    color: "bg-green-700",
    icon: "💬",
    getUrl: (text) => `https://wa.me/?text=${encodeURIComponent(text)}`,
  },
  {
    name: "Facebook",
    color: "bg-blue-600",
    icon: "📘",
    getUrl: (text) => `https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(text)}`,
  },
  {
    name: "Pinterest",
    color: "bg-red-600",
    icon: "📌",
    getUrl: (text) => `https://pinterest.com/pin/create/button/?description=${encodeURIComponent(text)}`,
  },
  {
    name: "Instagram",
    color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
    icon: "📸",
    getUrl: () => "https://instagram.com",
  },
];

export default function SharePage() {
  const shareText = "🧶 Estoy aprendiendo tejido a palillos con la app Tejido a Palillos. ¡Es genial para principiantes!";

  function handleNativeShare() {
    if (navigator.share) {
      navigator.share({ title: "Tejido a Palillos", text: shareText, url: window.location.origin });
    }
  }

  return (
    <div>
      <PageHeader title="Compartir" subtitle="Comparte tu pasión por el tejido" />

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="bg-card rounded-2xl p-5 border border-border text-center">
          <p className="text-4xl mb-3">🧶</p>
          <p className="text-sm text-muted-foreground leading-relaxed">{shareText}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {SHARE_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.getUrl(shareText)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 ${link.color} text-white py-3 rounded-xl font-medium text-sm hover:opacity-90 transition-opacity`}
            >
              <span className="text-lg">{link.icon}</span>
              {link.name}
            </a>
          ))}
        </div>

        {typeof navigator.share === "function" && (
          <button
            onClick={handleNativeShare}
            className="w-full py-3 bg-stone-800 text-white rounded-xl font-medium text-sm hover:bg-stone-900 transition-colors"
          >
            📤 Compartir con otras apps
          </button>
        )}

        <div className="bg-amber-50 dark:bg-amber-950/40 rounded-2xl p-4 border border-amber-100 dark:border-amber-900">
          <p className="text-xs text-amber-800 dark:text-amber-300">
            <strong>📸 Instagram:</strong> Como Instagram no permite compartir texto directo, se abrirá la app. 
            Puedes copiar el texto y pegarlo en tu historia o publicación.
          </p>
        </div>
      </div>
    </div>
  );
}