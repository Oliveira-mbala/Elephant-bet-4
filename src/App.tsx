/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  UserPlus, 
  Wallet, 
  Trophy, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap,
  Smartphone,
  ChevronRight,
  Gift
} from 'lucide-react';

const REGISTER_LINK = "https://www.elephantbet.co.ao/affiliates/?btag=2359963";

const TeamCard = ({ name, image, delay = 0 }: { name: string, image: string, delay?: number }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [0, -15, 0] }}
    transition={{ 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay 
    }}
    className="relative group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col items-center justify-center"
  >
    <div className="w-32 h-32 mb-4 relative z-10">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="text-center relative z-10">
      <h3 className="text-white font-bold text-xl">{name}</h3>
      <p className="text-pink-400 text-xs uppercase tracking-wider font-bold mt-1">Próximo Jogo</p>
    </div>
    
    {/* Background Glow */}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/5 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="absolute top-4 right-4 bg-pink-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.5)]">
      LIVE
    </div>
  </motion.div>
);

const Step = ({ number, title, description, icon: Icon }: { number: string, title: string, description: string, icon: any }) => (
  <div className="flex flex-col items-center text-center p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-pink-500/30 transition-colors group">
    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500/20 to-blue-500/20 flex items-center justify-center mb-6 text-pink-500 group-hover:text-pink-400 transition-colors">
      <Icon size={32} />
    </div>
    <span className="text-blue-400 font-mono text-sm mb-2 font-bold">PASSO {number}</span>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-white/60 text-sm leading-relaxed">{description}</p>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-pink-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-bottom border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/20">
              <Trophy className="text-white" size={20} />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">Elephant <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500">Bet</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#como-jogar" className="hover:text-pink-500 transition-colors">Como Jogar</a>
            <a href="#equipes" className="hover:text-pink-500 transition-colors">Equipes</a>
            <a href="#vantagens" className="hover:text-pink-500 transition-colors">Vantagens</a>
          </div>
          <a 
            href={REGISTER_LINK}
            className="bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-500 hover:to-blue-500 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(236,72,153,0.3)]"
          >
            CADASTRAR AGORA
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold mb-6 uppercase tracking-widest">
              <Zap size={14} /> A Casa de Apostas Nº 1 em Angola
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase italic">
              Sua Vitória <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">Começa Aqui.</span>
            </h1>
            <p className="text-xl text-white/60 mb-10 max-w-lg leading-relaxed">
              Junte-se à Elephant Bet e tenha acesso às melhores odds, bónus exclusivos e levantamentos instantâneos. O jogo mudou.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={REGISTER_LINK}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-500 hover:to-blue-500 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(236,72,153,0.4)]"
              >
                CADASTRAR AGORA <ArrowRight size={20} />
              </a>
              <div className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/user${i}/40/40`} className="w-10 h-10 rounded-full border-2 border-black" referrerPolicy="no-referrer" />
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-bold">+50k Jogadores</p>
                  <p className="text-white/40 text-xs">Ativos hoje</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div id="equipes" className="grid grid-cols-2 gap-6 relative">
            <div className="space-y-6 pt-12">
              <TeamCard 
                name="Real Madrid" 
                image="https://images.fotmob.com/image_resources/logo/teamlogo/8633.png" 
                delay={0}
              />
              <TeamCard 
                name="Man City" 
                image="https://images.fotmob.com/image_resources/logo/teamlogo/8456.png" 
                delay={1}
              />
            </div>
            <div className="space-y-6">
              <TeamCard 
                name="Barcelona" 
                image="https://images.fotmob.com/image_resources/logo/teamlogo/8634.png" 
                delay={0.5}
              />
              <div className="bg-gradient-to-br from-pink-600 to-blue-600 rounded-3xl p-8 flex flex-col justify-end aspect-[4/5] relative overflow-hidden group shadow-[0_0_30px_rgba(37,99,235,0.3)]">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-150 transition-transform duration-700">
                  <Trophy size={120} className="text-white" />
                </div>
                <h4 className="text-white text-3xl font-black italic uppercase leading-none mb-4">Odds <br />Imbatíveis</h4>
                <p className="text-white/90 text-sm font-bold">Aproveite as maiores cotações do mercado angolano.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="como-jogar" className="py-32 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-4">Como Começar a <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500">Ganhar</span></h2>
            <p className="text-white/50 max-w-2xl mx-auto">Siga estes passos simples e comece sua jornada na Elephant Bet em menos de 2 minutos.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Step 
              number="01"
              title="Cadastrar"
              description="Clique no botão de cadastro e preencha seus dados básicos de forma rápida e segura."
              icon={UserPlus}
            />
            <Step 
              number="02"
              title="Depositar"
              description="Escolha seu método preferido (Multicaixa Express, Voucher) e adicione saldo à sua conta."
              icon={Wallet}
            />
            <Step 
              number="03"
              title="Apostar"
              description="Navegue pelos milhares de eventos esportivos e escolha seus palpites vencedores."
              icon={Smartphone}
            />
            <Step 
              number="04"
              title="Ganhar"
              description="Receba seus ganhos diretamente na sua conta com levantamentos rápidos e sem burocracia."
              icon={Trophy}
            />
          </div>

          <div className="mt-20 text-center">
            <a 
              href={REGISTER_LINK}
              className="inline-flex items-center gap-3 text-pink-500 font-bold hover:gap-5 transition-all hover:text-blue-500"
            >
              COMEÇAR AGORA <ChevronRight />
            </a>
          </div>
        </div>
      </section>

    {/* Bonus Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto relative group">
          {/* Decorative Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-blue-600 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
          
          <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden">
            {/* Inner Glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-pink-500/20 rounded-full blur-[80px]" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />

            <div className="relative z-10 flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-400 text-xs font-bold mb-6 uppercase tracking-wider">
                <Gift size={14} /> Oferta Especial
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-4">
                100% de Bônus <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500">Até R$500</span>
              </h2>
              <p className="text-white/70 text-lg max-w-lg mx-auto md:mx-0">
                Dobre seu primeiro depósito e comece com o dobro de chances de lucrar. Cadastre-se, deposite e aproveite esta oferta exclusiva para novos jogadores!
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <a 
                href={REGISTER_LINK}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-blue-600 hover:from-pink-500 hover:to-blue-500 text-white px-8 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(236,72,153,0.4)] whitespace-nowrap"
              >
                QUERO MEU BÔNUS <Gift size={20} />
              </a>
              <p className="text-center text-xs text-white/40 mt-4">*Aplicam-se T&C. Oferta válida para o 1º depósito.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="vantagens" className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div className="flex gap-6">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-pink-500">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">100% Seguro</h4>
              <p className="text-white/50 text-sm">Licenciada e regulamentada para garantir a segurança total dos seus dados e fundos.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-blue-500">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Suporte 24/7</h4>
              <p className="text-white/50 text-sm">Nossa equipe está sempre pronta para ajudar você em qualquer momento do dia ou da noite.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-pink-500">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Bónus de Boas-vindas</h4>
              <p className="text-white/50 text-sm">Comece com o pé direito com bónus exclusivos no seu primeiro depósito.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Trophy className="text-white" size={18} />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase italic">Elephant <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500">Bet</span></span>
            </div>
            <div className="flex gap-8 text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">Termos e Condições</a>
              <a href="#" className="hover:text-white transition-colors">Jogo Responsável</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            </div>
          </div>
          <div className="text-center text-xs text-white/20">
            <p>© 2024 Elephant Bet. Todos os direitos reservados. Apostar pode ser viciante, jogue com responsabilidade.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
