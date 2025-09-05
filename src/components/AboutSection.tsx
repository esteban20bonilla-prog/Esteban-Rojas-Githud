import { Card, CardContent } from '@/components/ui/card';
import { Shield, Zap, Users, Award, Clock, CheckCircle } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Seguridad Total',
    description: 'Protección máxima en cada servicio que brindamos'
  },
  {
    icon: Zap,
    title: 'Rapidez',
    description: 'Respuesta inmediata y soluciones eficientes'
  },
  {
    icon: Users,
    title: 'Confianza',
    description: 'Relaciones duraderas basadas en resultados'
  },
  {
    icon: Award,
    title: 'Innovación',
    description: 'Tecnología de vanguardia y mejores prácticas'
  }
];

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, monospace' }}>
              Sobre Nosotros
            </h2>
            
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Somos especialistas en soporte técnico y ciberseguridad, comprometidos con 
              proteger y optimizar la tecnología de nuestros clientes. Nuestra misión es 
              brindar soluciones seguras, rápidas y confiables tanto de forma remota como presencial.
            </p>

            <p className="text-gray-400 mb-8 leading-relaxed">
              Con años de experiencia en el sector tecnológico, nos especializamos en crear 
              entornos digitales seguros y eficientes que permitan a las empresas concentrarse 
              en su crecimiento mientras nosotros nos encargamos de su infraestructura tecnológica.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2">5+</div>
                <div className="text-gray-300">Años de Experiencia</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">24h</div>
                <div className="text-gray-300">Tiempo de Respuesta</div>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-500/30">
                ISO 27001
              </span>
              <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm border border-green-500/30">
                CompTIA Security+
              </span>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-500/30">
                Microsoft Certified
              </span>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card 
                key={index} 
                className="cyber-border hover-cyber transition-all duration-300 bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-green-500/30"
              >
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 p-3 rounded-full bg-gradient-to-r from-green-500/20 to-cyan-500/20 w-fit">
                    <value.icon className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-16">
          <Card className="cyber-border bg-gradient-to-r from-gray-800/20 to-gray-900/20 border-cyan-500/30">
            <CardContent className="p-8 text-center">
              <Clock className="w-12 h-12 text-cyan-400 mx-auto mb-4 pulse-glow" />
              <h3 className="text-2xl font-bold text-white mb-4">
                Nuestra Promesa
              </h3>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                "Garantizamos la seguridad y continuidad de sus sistemas tecnológicos 
                con soporte profesional 24/7, utilizando las mejores prácticas de 
                ciberseguridad y tecnología de vanguardia."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}