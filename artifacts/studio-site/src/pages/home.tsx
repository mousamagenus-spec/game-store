import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, ChevronRight, Play, Shield, Skull, Sword, Sparkles, Twitter, Disc, Github } from "lucide-react";

import heroBg from "@/assets/images/hero-bg.png";
import ashenbladeCover from "@/assets/images/ashenblade.png";
import fallenGodsCover from "@/assets/images/fallen-gods.png";
import ironcladCover from "@/assets/images/ironclad.png";
import shadowriftCover from "@/assets/images/shadowrift.png";
import voidbornCover from "@/assets/images/voidborn.png";
import studioBg from "@/assets/images/studio.png";
import characterArt from "@/assets/images/character.png";

const games = [
  {
    title: "Ashenblade: The Eternal War",
    desc: "A dark-fantasy hack-and-slash set in a world consumed by eternal flame.",
    cover: ashenbladeCover,
  },
  {
    title: "Realm of the Fallen Gods",
    desc: "Mythic RPG where you play a cursed demigod.",
    cover: fallenGodsCover,
  },
  {
    title: "Ironclad Chronicles",
    desc: "A gritty medieval RPG with brutal tactical combat.",
    cover: ironcladCover,
  },
  {
    title: "Shadowrift",
    desc: "A gothic action RPG set in a dying world torn between shadows and light.",
    cover: shadowriftCover,
  },
  {
    title: "Voidborn Legacy",
    desc: "Sci-fantasy action RPG, humanity's last stand against cosmic horrors.",
    cover: voidbornCover,
  },
];

const news = [
  {
    date: "OCTOBER 15, 2024",
    title: "Ashenblade: Awakening Expansion Announced",
    summary: "The eternal flame spreads further. Uncover the lost kingdom of Pyroth in our massive new expansion coming next spring.",
  },
  {
    date: "SEPTEMBER 02, 2024",
    title: "Patch 2.4 - The Bloodied Steel Update",
    summary: "Ironclad Chronicles receives a massive combat overhaul, introducing dual-wielding stances and visceral execution animations.",
  },
  {
    date: "AUGUST 12, 2024",
    title: "IronForge Studios Opens New Montreal Branch",
    summary: "Expanding our ranks to forge even darker worlds. We are hiring across all disciplines for an unannounced mythic RPG project.",
  }
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="scanline" />
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-background/90 backdrop-blur-md border-border py-4' : 'bg-transparent border-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <Sword className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform" />
            <span className="font-serif font-bold text-2xl tracking-widest text-white">IRONFORGE</span>
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#games" className="text-sm font-medium hover:text-primary transition-colors tracking-widest uppercase">Games</a>
            <a href="#studio" className="text-sm font-medium hover:text-primary transition-colors tracking-widest uppercase">Studio</a>
            <a href="#news" className="text-sm font-medium hover:text-primary transition-colors tracking-widest uppercase">Updates</a>
            <a href="#community" className="text-sm font-medium hover:text-primary transition-colors tracking-widest uppercase">Community</a>
          </div>
          <Button variant="outline" className="hidden md:flex border-primary text-primary hover:bg-primary hover:text-white rounded-none uppercase tracking-widest">
            Join the Legion
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img src={heroBg} alt="Dark Fantasy World" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <h1 className="font-serif text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase drop-shadow-2xl">
            Worlds on the <br/> <span className="text-gradient">Edge of Oblivion</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mb-10 font-light">
            We forge dark, cinematic, and visceral action RPGs. Brace yourself for brutal combat and deep mythic lore.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Button size="lg" className="bg-primary text-white hover:bg-primary/90 text-lg px-8 rounded-none h-14 uppercase tracking-widest">
              Explore Our Games
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 rounded-none h-14 uppercase tracking-widest backdrop-blur-sm">
              <Play className="w-5 h-5 mr-2" /> Watch Showreel
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Game */}
      <section className="py-24 bg-background relative border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <h2 className="text-primary text-sm font-bold tracking-[0.3em] mb-4">LATEST RELEASE</h2>
              <h3 className="font-serif text-4xl md:text-6xl text-white mb-6 uppercase leading-none">Ashenblade:<br/>The Eternal War</h3>
              <p className="text-gray-400 text-lg mb-8">
                The world is consumed by the Eternal Flame. Take up the Ashenblade and carve your path through hordes of corrupted monstrosities in our most critically acclaimed dark-fantasy hack-and-slash to date.
              </p>
              <div className="flex gap-4">
                <Button className="bg-white text-black hover:bg-gray-200 rounded-none h-12 px-8 uppercase tracking-widest font-bold">
                  Play Now
                </Button>
                <Button variant="outline" className="border-border text-white hover:bg-white/5 rounded-none h-12 px-8 uppercase tracking-widest">
                  View Trailer
                </Button>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full group-hover:bg-primary/30 transition-all duration-700"></div>
              <img src={ashenbladeCover} alt="Ashenblade Cover" className="relative z-10 w-full max-w-md mx-auto rounded-sm border border-border shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
          </div>
        </div>
      </section>

      {/* Games Showcase */}
      <section id="games" className="py-24 bg-[#050505] relative">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-primary text-sm font-bold tracking-[0.3em] mb-4">OUR LEGACY</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-white uppercase">The Forge</h3>
            </div>
            <Button variant="link" className="text-white hover:text-primary p-0 hidden md:flex uppercase tracking-widest">
              View All Titles <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {games.slice(1).map((game, i) => (
              <div key={i} className="group relative cursor-pointer">
                <div className="overflow-hidden border border-border rounded-sm bg-card aspect-[3/4] relative">
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-6">
                    <h4 className="font-serif text-xl text-white mb-2 uppercase">{game.title}</h4>
                    <p className="text-sm text-gray-300">{game.desc}</p>
                  </div>
                  <img src={game.cover} alt={game.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Studio */}
      <section id="studio" className="relative py-32 border-t border-border">
        <div className="absolute inset-0 z-0">
          <img src={studioBg} alt="Studio Workspace" className="w-full h-full object-cover opacity-20 grayscale" />
          <div className="absolute inset-0 bg-background/90"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img src={characterArt} alt="Dark character concept" className="w-full max-w-lg mx-auto rounded-sm border border-border shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700" />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary/20 blur-3xl z-0"></div>
            </div>
            <div>
              <h2 className="text-primary text-sm font-bold tracking-[0.3em] mb-4">WHO WE ARE</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-white uppercase mb-8">Forged in Darkness</h3>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Founded in 2009 in Montreal, Canada, IronForge Studios was built on a singular vision: to create uncompromising, visceral action RPGs that respect the player's skill and intelligence.
              </p>
              <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                We don't hold hands. We craft deep lore, brutal combat mechanics, and hauntingly beautiful environments. Our games are trials to be overcome and worlds to get lost in.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                <div>
                  <div className="font-serif text-4xl text-primary mb-2">2009</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Founded</div>
                </div>
                <div>
                  <div className="font-serif text-4xl text-white mb-2">7</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Games Shipped</div>
                </div>
                <div>
                  <div className="font-serif text-4xl text-white mb-2">12</div>
                  <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Awards</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section id="news" className="py-24 bg-[#050505] border-t border-border">
        <div className="container mx-auto px-6">
          <h2 className="text-primary text-sm font-bold tracking-[0.3em] mb-4 text-center">LATEST DISPATCHES</h2>
          <h3 className="font-serif text-4xl md:text-5xl text-white uppercase text-center mb-16">Studio News</h3>
          
          <div className="max-w-4xl mx-auto space-y-8">
            {news.map((item, i) => (
              <Card key={i} className="bg-card border-border rounded-sm hover:border-primary/50 transition-colors cursor-pointer group rounded-none">
                <CardContent className="p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="w-full md:w-1/4 text-sm text-primary font-bold tracking-widest shrink-0">
                    {item.date}
                  </div>
                  <div className="w-full md:w-3/4">
                    <h4 className="font-serif text-2xl text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{item.summary}</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-primary shrink-0 transform group-hover:translate-x-2 transition-all hidden md:block" />
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="border-border text-white hover:bg-white/5 rounded-none h-12 px-8 uppercase tracking-widest">
              Read All News
            </Button>
          </div>
        </div>
      </section>

      {/* Community / CTA */}
      <section id="community" className="py-32 relative border-t border-b border-border overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <Skull className="w-16 h-16 text-primary mx-auto mb-8" />
          <h2 className="font-serif text-5xl md:text-7xl text-white uppercase mb-6 tracking-tighter">Join The Legion</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Sign up for the IronForge newsletter to get exclusive behind-the-scenes access, beta keys, and cryptic lore drops straight to your inbox.
          </p>
          
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 mb-16">
            <Input 
              type="email" 
              placeholder="ENTER YOUR EMAIL" 
              className="bg-black/50 border-border h-14 rounded-none text-center sm:text-left text-white focus-visible:ring-primary uppercase tracking-widest font-medium"
            />
            <Button className="bg-primary text-white hover:bg-primary/90 h-14 px-8 rounded-none uppercase tracking-widest shrink-0 font-bold">
              Subscribe
            </Button>
          </form>

          <div className="flex justify-center gap-6">
            <Button variant="outline" size="icon" className="w-12 h-12 rounded-none border-border text-gray-400 hover:text-white hover:border-white transition-colors">
              <Twitter className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" className="w-12 h-12 rounded-none border-border text-gray-400 hover:text-white hover:border-white transition-colors">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" className="w-12 h-12 rounded-none border-border text-gray-400 hover:text-white hover:border-white transition-colors">
              <Disc className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Sword className="w-6 h-6 text-primary" />
              <span className="font-serif font-bold text-xl tracking-widest text-white">IRONFORGE</span>
            </div>
            
            <div className="flex gap-6 text-sm font-medium tracking-widest uppercase text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Press</a>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
            </div>
            
            <div className="text-gray-600 text-sm">
              &copy; {new Date().getFullYear()} IronForge Studios. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
