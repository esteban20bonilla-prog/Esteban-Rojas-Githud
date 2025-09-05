import { Button } from '@/components/ui/button';
import { Shield, Zap, Globe, Lock, Cpu, Wifi } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-blue-900 pt-20">
      {/* Enhanced Animated Cybernetic Background */}
      <div className="absolute inset-0 cyber-grid opacity-30"></div>
      <div className="absolute inset-0 matrix-rain"></div>
      
      {/* Enhanced Floating Elements */}
      <div className="absolute top-32 left-10 float-animation">
        <Shield className="w-8 h-8 text-cyan-400 pulse-glow" />
      </div>
      <div className="absolute top-52 right-20 float-animation" style={{ animationDelay: '1s' }}>
        <Zap className="w-6 h-6 text-green-400 pulse-glow" />
      </div>
      <div className="absolute bottom-32 left-20 float-animation" style={{ animationDelay: '2s' }}>
        <Globe className="w-10 h-10 text-cyan-300 pulse-glow" />
      </div>
      <div className="absolute top-72 left-1/4 float-animation" style={{ animationDelay: '0.5s' }}>
        <Lock className="w-7 h-7 text-green-300 pulse-glow" />
      </div>
      <div className="absolute bottom-40 right-1/4 float-animation" style={{ animationDelay: '1.5s' }}>
        <Cpu className="w-9 h-9 text-cyan-500 pulse-glow" />
      </div>
      <div className="absolute top-44 right-1/3 float-animation" style={{ animationDelay: '2.5s' }}>
        <Wifi className="w-6 h-6 text-green-500 pulse-glow" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-green-400 to-cyan-300 bg-clip-text text-transparent glitch-text" 
          style={{ fontFamily: 'Orbitron, monospace' }}
          data-text="CYBERSUPPORT PRO"
        >
          CYBERSUPPORT PRO
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-4 neon-text">
          Soporte de Sistemas – Remoto y Presencial
        </p>
        
        <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
          Con Seguridad Total y Tecnología Avanzada
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <Button 
            onClick={() => scrollToSection('contacto')}
            size="lg" 
            className="cyber-button px-8 py-4 text-lg min-w-[250px]"
          >
            Solicitar Soporte Ahora
          </Button>
          
          <Button 
            onClick={() => scrollToSection('servicios')}
            variant="outline" 
            size="lg"
            className="cyber-button-outline px-8 py-4 text-lg min-w-[200px]"
          >
            Conocer Servicios
          </Button>
        </div>

        {/* Enhanced Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="cyber-border rounded-lg p-6 hover-cyber transition-all duration-300 data-flow">
            <div className="text-4xl font-bold text-cyan-400 mb-2 neon-text">24/7</div>
            <div className="text-gray-300 font-semibold">Soporte Disponible</div>
            <div className="cyber-loading mt-3"></div>
          </div>
          <div className="cyber-border rounded-lg p-6 hover-cyber transition-all duration-300 data-flow">
            <div className="text-4xl font-bold text-green-400 mb-2 neon-text">99.9%</div>
            <div className="text-gray-300 font-semibold">Tiempo de Actividad</div>
            <div className="cyber-loading mt-3"></div>
          </div>
          <div className="cyber-border rounded-lg p-6 hover-cyber transition-all duration-300 data-flow">
            <div className="text-4xl font-bold text-cyan-400 mb-2 neon-text">500+</div>
            <div className="text-gray-300 font-semibold">Clientes Satisfechos</div>
            <div className="cyber-loading mt-3"></div>
          </div>
        </div>

        {/* Security Badge */}
        <div className="mt-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 cyber-border rounded-full bg-gradient-to-r from-gray-900/80 to-black/80">
            <Shield className="w-5 h-5 text-green-400 pulse-glow" />
            <span className="text-green-400 font-semibold text-sm">CERTIFICADO EN CIBERSEGURIDAD</span>
            <Lock className="w-5 h-5 text-cyan-400 pulse-glow" />
          </div>
        </div>
      </div>
    </section>
  );
}