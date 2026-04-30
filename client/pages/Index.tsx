import { useState } from "react";

const features = [
  {
    number: "01",
    icon: "🗺️",
    tag: "Navigation & Transport",
    title: "Transport en Temps Réel",
    color: "orange",
    stats: "94,1 %",
    statsLabel: "prêts à utiliser les navettes si position en temps réel",
    items: [
      "Suivi GPS des navettes JOJ avec position exacte en temps réel",
      "Temps d'attente exact à chaque arrêt",
      "Plan interactif des sites : portes d'accès, boutiques Orange, buvettes",
      "Itinéraire optimal depuis la position de l'utilisateur",
      "Alertes de perturbation et suggestions d'alternatives",
    ],
  },
  {
    number: "02",
    icon: "🆘",
    tag: "Sécurité",
    title: "Sécurité & Urgences",
    color: "red",
    stats: "100 %",
    statsLabel: "jugent le SOS utile ou vital pour l'événement",
    items: [
      "Bouton SOS rapide accessible en 1 tap depuis n'importe quel écran",
      "Carte interactive des postes médicaux les plus proches en temps réel",
      "Envoi automatique de la position GPS aux secours en cas d'alerte",
      "Alertes push de sécurité : zones à éviter, consignes d'évacuation",
      "Mode foule : densité des zones en temps réel",
    ],
  },
  {
    number: "03",
    icon: "💳",
    tag: "Paiement Mobile",
    title: "Orange Money Intégré",
    color: "green",
    stats: "93,8 %",
    statsLabel: "jugent utile de payer billets & repas via l'app",
    items: [
      "Achat de billets directement dans l'app via Orange Money",
      "Paiement restauration & boutiques sur les sites sans espèces",
      "Historique des transactions et reçus numériques",
      "QR code de validation à l'entrée des sites",
      "Rechargement rapide du solde Orange Money in-app",
    ],
  },
  {
    number: "04",
    icon: "🤖",
    tag: "IA & Information",
    title: "Chatbot Gindima",
    color: "purple",
    stats: "82,4 %",
    statsLabel: "considèrent Gindima comme une innovation nécessaire",
    items: [
      "Assistant IA bilingue Français / Wolof disponible 24h/7j",
      "Réponses contextuelles : programmes, résultats, horaires, accès",
      "Guide touristique intégré : restaurants, hôtels, lieux à visiter à Dakar",
      "FAQ dynamique mise à jour en temps réel pendant l'événement",
      "Escalade vers un agent humain si la question dépasse l'IA",
    ],
  },
  {
    number: "05",
    icon: "🏃",
    tag: "Gamification",
    title: "Sport-to-Data",
    color: "yellow",
    stats: "100 %",
    statsLabel: "de l'échantillon prêt à participer aux défis",
    items: [
      "Défis sportifs quotidiens (ex : marcher 5 km sur les sites)",
      "Récompenses en bonus Data Orange à débloquer",
      "Classement et badges pour encourager la compétition amicale",
      "Suivi des activités via le podomètre du téléphone",
      "Défis collectifs par équipes ou délégations",
    ],
  },
  {
    number: "06",
    icon: "📿",
    tag: "Accessoire Connecté",
    title: "Bracelet Jambar Band",
    color: "blue",
    stats: "100 %",
    statsLabel: "intéressés par le bracelet connecté",
    items: [
      "Accès rapide NFC : scanner le bracelet pour entrer dans les stades et les navettes",
      "Paiement sans contact 1-clic via Orange Money",
      "Bouton SOS physique envoyant la position GPS aux secours",
      "Synchronisation avec l'app : solde, historique, défis Sport-to-Data",
      "Personnalisable aux couleurs des délégations nationales",
    ],
  },
];

const colorClasses = {
  orange: {
    accent: "text-orange-600",
    border: "border-orange-200",
    bg: "bg-orange-50",
    dot: "bg-orange-400",
  },
  red: {
    accent: "text-red-600",
    border: "border-red-200",
    bg: "bg-red-50",
    dot: "bg-red-400",
  },
  green: {
    accent: "text-green-600",
    border: "border-green-200",
    bg: "bg-green-50",
    dot: "bg-green-400",
  },
  purple: {
    accent: "text-purple-600",
    border: "border-purple-200",
    bg: "bg-purple-50",
    dot: "bg-purple-400",
  },
  yellow: {
    accent: "text-yellow-600",
    border: "border-yellow-200",
    bg: "bg-yellow-50",
    dot: "bg-yellow-400",
  },
  blue: {
    accent: "text-blue-600",
    border: "border-blue-200",
    bg: "bg-blue-50",
    dot: "bg-blue-400",
  },
};

const FeatureCard = ({ feature }: { feature: (typeof features)[0] }) => {
  const colors = colorClasses[feature.color as keyof typeof colorClasses];

  return (
    <div
      className={`relative p-6 md:p-8 rounded-xl border-2 ${colors.border} ${colors.bg} hover:shadow-lg transition-all duration-300 h-full`}
      style={{
        borderTop: `4px solid hsl(${feature.color === "orange" ? "25 95 53" : feature.color === "red" ? "0 84 60" : feature.color === "green" ? "153 100 25" : feature.color === "purple" ? "280 85 50" : feature.color === "yellow" ? "40 90 50" : "210 100 50"})`,
      }}
    >
      <div className="absolute top-4 right-4 text-3xl md:text-6xl font-fraunces font-black text-gray-100 opacity-40">
        {feature.number}
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{feature.icon}</span>
          <span className={`text-xs font-bold tracking-widest uppercase ${colors.accent}`}>
            {feature.tag}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-fraunces font-bold text-gray-900 mb-4">
          {feature.title}
        </h3>

        <ul className="space-y-2.5 mb-6">
          {feature.items.map((item, idx) => (
            <li key={idx} className="flex gap-2 text-sm text-gray-700">
              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} flex-shrink-0 mt-1.5`}></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-gray-200">
          <div className={`font-fraunces font-bold text-xl md:text-2xl ${colors.accent} mb-1`}>
            {feature.stats}
          </div>
          <p className="text-xs text-gray-600">{feature.statsLabel}</p>
        </div>
      </div>
    </div>
  );
};

export default function Index() {
  const [hoveredBracelet, setHoveredBracelet] = useState<string | null>(null);
  const [showQRModal, setShowQRModal] = useState(false);

  const bracelets = [
    { name: "Vert", color: "bg-emerald-700", label: "Délégation" },
    { name: "Or", color: "bg-yellow-500", label: "Sponsor" },
    { name: "Noir", color: "bg-gray-900", label: "Staff" },
    { name: "Rouge", color: "bg-red-600", label: "Médico" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fbe5d48c261c04173bc881826a23c5844%2Fe966df70877e408b960d7705215f198c?format=webp&width=800&height=1200"
              alt="Dakar'Connect"
              className="h-10 w-auto"
            />
          </div>
          <nav className="flex gap-6 text-sm font-medium text-gray-700">
            <a href="#features" className="hover:text-dakar-green transition-colors">
              Fonctionnalités
            </a>
            <a href="#bracelet" className="hover:text-dakar-green transition-colors">
              Jambar Band
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-gray-50 pt-16 md:pt-24 pb-12 md:pb-20">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-dakar-green/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-dakar-orange/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 md:space-y-8">
              <div>
                <div className="inline-block mb-4 px-3 py-1 bg-dakar-green/10 rounded-full text-xs font-bold text-dakar-green uppercase tracking-wider">
                  🎯 JOJ 2026 - Dakar
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-fraunces font-black text-gray-900 leading-tight">
                  L'App Officielle <span className="text-dakar-orange">des Jeux</span>
                </h1>
              </div>

              <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-xl">
                Découvrez une plateforme complète qui fusionne navigation, sécurité, paiement, IA, gamification et un bracelet connecté pour une expérience JOJ inédite.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => setShowQRModal(true)}
                  className="px-6 md:px-8 py-3 md:py-4 bg-dakar-green text-white font-semibold rounded-lg hover:bg-emerald-800 transition-colors shadow-md hover:shadow-lg"
                >
                  Télécharger l'App
                </button>
                <button className="px-6 md:px-8 py-3 md:py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-dakar-green hover:text-dakar-green transition-colors">
                  En Savoir Plus
                </button>
              </div>

              <div className="flex items-center gap-8 pt-4 text-sm font-semibold text-gray-700">
                <div>
                  <div className="text-2xl font-fraunces text-dakar-green">94%</div>
                  <p className="text-xs text-gray-500">Prêts à utiliser</p>
                </div>
                <div>
                  <div className="text-2xl font-fraunces text-dakar-green">100%</div>
                  <p className="text-xs text-gray-500">Intéressés</p>
                </div>
              </div>
            </div>

            {/* Bracelet Showcase */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full aspect-square flex items-center justify-center">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-dakar-green/5 to-dakar-orange/5 rounded-full blur-2xl"></div>

                {/* Bracelet Image */}
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fbe5d48c261c04173bc881826a23c5844%2F8dd36f69525747bcbc9008dc61194f1f?format=webp&width=800&height=1200"
                  alt="Jambar Band Bracelet"
                  className="w-full h-full object-contain drop-shadow-2xl animate-fade-up"
                />

                {/* Badge */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-lg px-4 py-2 text-center">
                  <p className="text-xs font-bold text-dakar-green uppercase tracking-wider">Jambar Band</p>
                  <p className="text-xs text-gray-600">Bracelet Connecté</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="mb-12 md:mb-16">
            <div className="inline-block mb-4 px-3 py-1 bg-dakar-orange/10 rounded-full text-xs font-bold text-dakar-orange uppercase tracking-wider">
              ✨ Fonctionnalités
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-fraunces font-black text-gray-900 mb-4">
              6 Modules Clés
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl">
              Définis à partir des résultats de notre étude terrain (n=17), classés par priorité d'usage et validation utilisateur.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <FeatureCard key={idx} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Bracelet Section */}
      <section id="bracelet" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="mb-12 md:mb-16 text-center">
            <div className="inline-block mb-4 px-3 py-1 bg-dakar-green/10 rounded-full text-xs font-bold text-dakar-green uppercase tracking-wider">
              🎨 Personnalisation
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-fraunces font-black text-gray-900 mb-4">
              Jambar Band - 4 Coloris
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Un bracelet aux couleurs de votre délégation, avec accès NFC, paiement sans contact et bouton SOS.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bracelets.map((bracelet, idx) => (
              <div
                key={idx}
                className="group text-center cursor-pointer"
                onMouseEnter={() => setHoveredBracelet(bracelet.name)}
                onMouseLeave={() => setHoveredBracelet(null)}
              >
                <div className="mb-4 flex justify-center">
                  <div
                    className={`w-24 h-24 ${bracelet.color} rounded-full shadow-lg transform transition-transform group-hover:scale-110`}
                  ></div>
                </div>
                <h3 className="font-fraunces font-bold text-lg text-gray-900">{bracelet.name}</h3>
                <p className="text-sm text-gray-600 font-medium">{bracelet.label}</p>
                {hoveredBracelet === bracelet.name && (
                  <p className="text-xs text-gray-500 mt-2 animate-fade-up">Synchronisation automatique</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8 bg-white rounded-xl p-8 md:p-12 border border-gray-200">
            <div className="space-y-4">
              <h3 className="font-fraunces font-bold text-xl text-gray-900">Accès & Entrée</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex gap-2">
                  <span className="text-dakar-green font-bold">✓</span>
                  <span>Scan NFC sans contact</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-dakar-green font-bold">✓</span>
                  <span>Accès rapide aux stades</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-dakar-green font-bold">✓</span>
                  <span>Entrée navettes</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-fraunces font-bold text-xl text-gray-900">Paiement & Sécurité</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex gap-2">
                  <span className="text-dakar-green font-bold">✓</span>
                  <span>Paiement 1-clic Orange Money</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-dakar-green font-bold">✓</span>
                  <span>Bouton SOS physique</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-dakar-green font-bold">✓</span>
                  <span>Position GPS automatique</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-dakar-green to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 md:px-6 space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-fraunces font-black">
            Prêt à Rejoindre l'Expérience JOJ?
          </h2>
          <p className="text-base md:text-lg opacity-95 max-w-2xl mx-auto">
            Téléchargez l'app Dakar'Connect pour accéder à l'intégralité des services et vivre les Jeux comme jamais auparavant.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowQRModal(true)}
              className="px-8 py-4 bg-white text-dakar-green font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Télécharger Gratuitement
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
              En Savoir Plus
            </button>
          </div>
        </div>
      </section>

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fade-up">
            <button
              onClick={() => setShowQRModal(false)}
              className="absolute top-4 right-4 p-1 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 text-2xl font-bold"
            >
              ✕
            </button>

            <div className="text-center space-y-4">
              <h3 className="text-2xl font-fraunces font-bold text-gray-900">
                Télécharger l'App
              </h3>
              <p className="text-gray-600">
                Scannez ce code QR avec votre téléphone pour télécharger Dakar'Connect
              </p>

              <div className="flex justify-center p-4 bg-gray-50 rounded-xl">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fbe5d48c261c04173bc881826a23c5844%2Fc439af96563440ce9645892420a5a1ee?format=webp&width=800&height=1200"
                  alt="QR Code Dakar'Connect"
                  className="w-48 h-48"
                />
              </div>

              <div className="space-y-2 pt-4">
                <p className="text-sm font-medium text-gray-900">Disponible sur</p>
                <div className="flex gap-3 justify-center">
                  <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    App Store
                  </button>
                  <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors text-sm">
                    Play Store
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">Dakar'Connect</h3>
              <p className="text-sm">L'app officielle des Jeux Olympiques de la Jeunesse 2026</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Fonctionnalités</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Navigation</a></li>
                <li><a href="#" className="hover:text-white transition">Sécurité</a></li>
                <li><a href="#" className="hover:text-white transition">Paiement</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Ressources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
                <li><a href="#" className="hover:text-white transition">Politique</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Réseaux</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition">Facebook</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 JOJ Dakar. Tous droits réservés.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition">Conditions</a>
              <a href="#" className="hover:text-white transition">Confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
