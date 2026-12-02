import React from 'react'

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-white shadow border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-16 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Home Systems Platform</h1>
            <nav>
              <ul className="flex gap-6">
                <li><a href="#leistungen" className="text-gray-600 hover:text-blue-600 transition-col">Leistungen</a></li>
                <li><a href="#homelab" className="text-gray-600 hover:text-blue-600 transition-col">Homelab</a></li>
                <li><a href="#smart-home" className="text-gray-600 hover:text-blue-600 transition-col">Smart Home</a></li>
                <li><a href="#netzwerke" className="text-gray-600 hover:text-blue-600 transition-col">Netzwerke</a></li>
                <li><a href="#ki-automatisierung" className="text-gray-600 hover:text-blue-600 transition-col">KI & Automation</a></li>
                <li><a href "#hardware" className="text-gray-600 hover:text-blue-600 transition-col">Hardware</a></li>
                <li><a href="#kontakt" className="text-gray-600 hover:text-blue-600 transition-col">Kontakt</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <section id="willkommen" className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Willkommen</h2>
          <p className="text-lg leading-relaxed">
            Eine professionelle Plattform für Homelab-Systeme, Home Server, NAS, Docker,
            Proxmox, Smart Home, Home Assistant, Netzwerkplanung, Netzwerksicherheit,
            Automatisierung, lokale KI und KI-Agenten.
          </p>
        </section>

        <section id="leistungen" className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Leistungen</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Homelab-Systeme</li>
            <li>Home Server</li>
            <li>NAS und private Cloud</li>
            <li>Docker und Proxmox</li>
            <li>Smart Home und Home Assistant</li>
            <li>Netzwerkplanung und Netzwerksicherheit</li>
            <li>Automatisierung</li>
            <li>Lokale KI und KI-Agenten</li>
            <li>Hardwareplanung und Hardwareverkauf</li>
            <li>Automatisierte Installation und Konfiguration</li>
            <li>Automatisierte Wartung und Support</li>
          </ul>
        </section>

        <section id="homelab" className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Homelab</h2>
          <p className="text-lg leading-relaxed">
            Wir unterstützen Sie bei der Planung, Einrichtung und Wartung Ihres Homelabs.
            Von einfachen Setups bis hin zu komplexen Multi-Host-Konfigurationen mit Proxmox.
          </p>
        </section>

        <section id="smart-home" className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Smart Home</h2>
          <p className="text-lg leading-relaxed">
            Integration von Smart-Home-Systemen, insbesondere Home Assistant, mit
            individuellen Automatisierungen und Sprachsteuerung.
          </p>
        </section>

        <section id="netzwerke" className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Netzwerke</h2>
          <p className="text-lg leading-relaxed">
            Professionelle Netzwerkplanung, Sicherheitskonzepte und Umsetzung für
            Heimnetze und kleine Büros.
          </p>
        </section>

        <section id="ki-automatisierung" className="mb-12">
          <h2 className="text-3xl font-bold mb-4">KI & Automation</h2>
          <p className="text-lg leading-relaxed">
            Lokale KI-Modelle über Ollama, agente-basierte Automatisierung und
            wiederkehrende Aufgabenoptimierung.
          </p>
        </section>

        <section id="hardware" className="mb-12">
          <h2 className="text-3xl font-bold mb-4">Hardware</h2>
          <p className="text-lg leading-relaxed">
            Hardwarebeschaffung, -bewertung und -verkauf für Ihre individuelle
            Infrastruktur.
          </p>
        </section>
      </main>

      <footer className="bg-white shadow border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; 2024 Home Systems Platform. Alle Rechte vorbehalten.</p>
            <div className="flex gap-4">
              <a href="/impressum" className="hover:text-gray-700">Impressum</a>
              <a href="/datenschutz" className="hover:text-gray-700">Datenschutz</a>
              <a href="/agb" className="hover:text-gray-700">AGB</a>
              <a href="/widerruf" className="hover:text-gray-700">Widerruf</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App