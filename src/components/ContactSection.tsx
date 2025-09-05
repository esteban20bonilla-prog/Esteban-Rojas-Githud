import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MessageCircle, MapPin, Clock, Send, Shield, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Using Formspree to send email to esteban20bonilla@gmail.com
      const response = await fetch('https://formspree.io/f/xpznvkqr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        alert('¡Mensaje enviado exitosamente! Te contactaremos pronto.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Error al enviar el mensaje');
      }
    } catch (error) {
      alert('Error al enviar el mensaje. Por favor, intenta nuevamente o usa el enlace directo de Gmail.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleGmailDirect = () => {
    const subject = encodeURIComponent('Consulta de Soporte Técnico');
    const body = encodeURIComponent(`Hola,\n\nMe gustaría solicitar información sobre sus servicios de soporte técnico.\n\nSaludos cordiales.`);
    window.open(`mailto:esteban20bonilla@gmail.com?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="contacto" className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent glitch-text" 
            style={{ fontFamily: 'Orbitron, monospace' }}
            data-text="Contáctanos"
          >
            Contáctanos
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Estamos listos para ayudarte con soporte remoto y presencial
          </p>
        </div>

        {/* Main Contact Form */}
        <Card className="cyber-border bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-cyan-500/30 hover-cyber transition-all duration-300 mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-white flex items-center justify-center gap-2">
              <Send className="w-6 h-6 text-cyan-400 pulse-glow" />
              Envíanos tu Consulta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nombre Completo
                </label>
                <Input
                  name="name"
                  placeholder="Tu nombre completo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-gray-800/50 border-cyan-500/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Correo Electrónico
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-gray-800/50 border-cyan-500/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Mensaje
                </label>
                <Textarea
                  name="message"
                  placeholder="Describe tu problema o consulta de soporte técnico..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="bg-gray-800/50 border-cyan-500/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 resize-none transition-all duration-300"
                />
              </div>
              
              <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full cyber-button py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5 mr-2" />
                {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Direct Gmail Contact */}
        <div className="text-center">
          <div className="cyber-border rounded-xl p-6 bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border-blue-500/30 hover-cyber transition-all duration-300">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center justify-center gap-2">
              <Mail className="w-5 h-5 text-blue-400 pulse-glow" />
              ¿Prefieres escribir directamente?
            </h3>
            <p className="text-gray-300 mb-6">
              También puedes contactarnos directamente a través de Gmail
            </p>
            <Button 
              onClick={handleGmailDirect}
              className="cyber-button-outline bg-gradient-to-r from-blue-600/20 to-cyan-600/20 hover:from-blue-500 hover:to-cyan-500 border-blue-400 text-blue-300 hover:text-black px-8 py-3"
            >
              <Mail className="w-5 h-5 mr-2" />
              Escríbenos directamente por Gmail
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
            <p className="text-sm text-gray-400 mt-3">
              esteban20bonilla@gmail.com
            </p>
          </div>
        </div>

        {/* Quick Contact Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="cyber-border bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-green-500/30 text-center">
            <CardContent className="p-6">
              <MessageCircle className="w-8 h-8 text-green-400 mx-auto mb-3 pulse-glow" />
              <h4 className="text-white font-semibold mb-2">WhatsApp</h4>
              <p className="text-gray-300 text-sm">Soporte inmediato</p>
            </CardContent>
          </Card>

          <Card className="cyber-border bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-cyan-500/30 text-center">
            <CardContent className="p-6">
              <Mail className="w-8 h-8 text-cyan-400 mx-auto mb-3 pulse-glow" />
              <h4 className="text-white font-semibold mb-2">Email</h4>
              <p className="text-gray-300 text-sm">Respuesta en 24h</p>
            </CardContent>
          </Card>

          <Card className="cyber-border bg-gradient-to-br from-gray-800/30 to-gray-900/30 border-blue-500/30 text-center">
            <CardContent className="p-6">
              <Clock className="w-8 h-8 text-blue-400 mx-auto mb-3 pulse-glow" />
              <h4 className="text-white font-semibold mb-2">Disponibilidad</h4>
              <p className="text-green-400 text-sm font-semibold">24/7 Emergencias</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}