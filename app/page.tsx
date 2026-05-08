import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Phone, Mail, Shield, Sparkles, Moon, Users } from "lucide-react";

export default function ProfessionalCuddlerWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-sky-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-slate-900">Lwandle Mucavel</h1>
              <p className="text-xs text-slate-500">Professional Cuddling Services</p>
            </div>
          </div>
          <Button asChild className="bg-sky-500 hover:bg-sky-600 text-white">
            <a href="#contact">Book a Session</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-100/50 via-transparent to-blue-100/30" />
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Safe • Respectful • Comforting
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Professional Platonic Cuddling
            </h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
              Sometimes we all need connection and comfort. I provide a safe,
              supportive, and judgment-free space where you can relax, feel heard,
              and experience human connection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-sky-500 hover:bg-sky-600 text-white">
                <a href="#contact">Contact Me</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-sky-200 text-sky-700 hover:bg-sky-50">
                <a href="#services">View Services</a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative Element */}
        <div className="absolute top-20 right-10 md:right-20 opacity-10">
          <Heart className="w-64 h-64 text-sky-500" />
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-sky-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            You Deserve Comfort and Care
          </h3>
          <p className="text-sky-100 text-lg max-w-2xl mx-auto">
            Every session is fully platonic and based on trust, boundaries, and
            your comfort.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Benefits of Cuddling
            </h3>
            <p className="text-slate-600 max-w-xl mx-auto">
              Research shows that human touch and platonic cuddling have numerous health benefits
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: "Reduces stress & anxiety", color: "bg-amber-100 text-amber-600" },
              { icon: Heart, title: "Boosts mood & well-being", color: "bg-rose-100 text-rose-600" },
              { icon: Users, title: "Promotes safety & connection", color: "bg-sky-100 text-sky-600" },
              { icon: Moon, title: "Improves relaxation & sleep", color: "bg-indigo-100 text-indigo-600" },
            ].map((benefit) => (
              <Card key={benefit.title} className="border-0 shadow-sm hover:shadow-md transition-shadow bg-slate-50">
                <CardContent className="p-6 text-center">
                  <div className={`w-14 h-14 rounded-full ${benefit.color} flex items-center justify-center mx-auto mb-4`}>
                    <benefit.icon className="w-7 h-7" />
                  </div>
                  <p className="font-medium text-slate-800">{benefit.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              My Services
            </h3>
            <p className="text-slate-600 max-w-xl mx-auto">
              Tailored services designed to meet your unique needs for comfort and connection
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Platonic Cuddling",
                desc: "Relax and unwind with professional, platonic cuddling in a comfortable and safe setting.",
                icon: Heart,
                color: "bg-sky-500",
              },
              {
                title: "Emotional Support",
                desc: "A calm, non-judgmental space to feel heard and supported through conversation and presence.",
                icon: Users,
                color: "bg-sky-500",
              },
              {
                title: "Customized Sessions",
                desc: "Sessions tailored to your comfort level and needs, ensuring a personalized experience.",
                icon: Sparkles,
                color: "bg-sky-500",
              },
            ].map((service) => (
              <Card key={service.title} className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-white">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-12 h-12 text-sky-400 mx-auto mb-6" />
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Professional. Confidential. Respectful.
          </h3>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
            All sessions are platonic and boundaries are always respected. Your
            safety and comfort are my top priorities. Every interaction is held in
            strict confidence.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-sky-50 to-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Let&apos;s Connect
            </h3>
            <p className="text-slate-600 text-lg">
              Ready to book a session or ask a question?
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Phone</h4>
                    <a 
                      href="tel:0733781365" 
                      className="text-sky-600 hover:text-sky-700 font-medium text-lg"
                    >
                      073 378 1365
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Email</h4>
                    <a 
                      href="mailto:lwandlemucavel08@gmail.com" 
                      className="text-sky-600 hover:text-sky-700 font-medium break-all"
                    >
                      lwandlemucavel08@gmail.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-0 shadow-sm bg-sky-50">
            <CardContent className="p-6 text-center">
              <p className="text-slate-600">
                Sessions take place at the client&apos;s location in a safe and
                respectful environment.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <span className="font-medium text-white">Lwandle Mucavel</span>
          </div>
          <p className="text-sm">
            © 2026 Lwandle Mucavel Professional Cuddling Services. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
