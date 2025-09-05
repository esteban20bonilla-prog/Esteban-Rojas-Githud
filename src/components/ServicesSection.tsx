import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Monitor, Shield, Wrench, Server, Wifi, Lock, HardDrive, Smartphone } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Soporte Remoto',
    description: 'Conexiones seguras y asistencia técnica rápida desde cualquier lugar.',
    features: ['Acceso seguro VPN', 'Resolución inmediata', 'Sin interrupciones']
  },
  {
    icon: Wrench,
    title: 'Soporte Presencial',
    description: 'Configuración y mantenimiento de equipos, redes y servidores en sitio.',
    features: ['Instalación de equipos', 'Configuración de redes', 'Mantenimiento preventivo']
  },
  {
    icon: Shield,
    title: 'Seguridad Informática',
    description: 'Protección integral con antivirus, firewalls y sistemas de backup.',
    features: ['Antivirus empresarial', 'Firewall avanzado', 'Backup automático']
  },
  {
    icon: Server,
    title: 'Optimización de Sistemas',
    description: 'Mantenimiento preventivo y correctivo para máximo rendimiento.',
    features: ['Limpieza de sistema', 'Actualización de software', 'Monitoreo continuo']
  },
  {
    icon: Wifi,
    title: 'Redes y Conectividad',
    description: 'Diseño, implementación y mantenimiento de infraestructura de red.',
    features: ['Diseño de red', 'WiFi empresarial', 'Monitoreo de red']
  },
  {
    icon: Lock,
    title: 'Ciberseguridad Avanzada',
    description: 'Auditorías de seguridad y protección contra amenazas cibernéticas.',
    features: ['Auditorías de seguridad', 'Protección anti-malware', 'Capacitación en seguridad']
  }
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, monospace' }}>
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluciones tecnológicas integrales con los más altos estándares de seguridad y profesionalismo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="cyber-border hover-cyber transition-all duration-300 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-cyan-500/30"
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-4 rounded-full bg-gradient-to-r from-cyan-500/20 to-green-500/20 w-fit">
                  <service.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <CardTitle className="text-xl font-bold text-white mb-2">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-300">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3 pulse-glow"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services Banner */}
        <div className="mt-16 text-center">
          <div className="cyber-border rounded-xl p-8 bg-gradient-to-r from-cyan-900/20 to-green-900/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Necesitas algo más específico?
            </h3>
            <p className="text-gray-300 mb-6">
              Ofrecemos soluciones personalizadas para cada necesidad tecnológica
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/30">
                Consultoría IT
              </span>
              <span className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full border border-green-500/30">
                Migración a la Nube
              </span>
              <span className="px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/30">
                Recuperación de Datos
              </span>
              <span className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full border border-green-500/30">
                Automatización
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}