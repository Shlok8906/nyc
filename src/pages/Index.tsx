import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Search, MapPin, Building2, TrendingUp, Shield, Star,
  ArrowRight, Phone, Mail, Home, HandshakeIcon, KeyRound,
  Instagram, Twitter, Linkedin, ChevronRight, Award, Users, BarChart3
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertyAPI, Property as ApiProperty } from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import { OptimizedImage } from '@/components/OptimizedImage';

const NYC_NEIGHBORHOODS = ['Manhattan', 'Brooklyn', 'Queens', 'Tribeca', 'Harlem', 'SoHo', 'Midtown', 'Upper East Side', 'Williamsburg', 'DUMBO'];

const BOROUGHS = [
  { name: 'Manhattan', emoji: '🗽', desc: 'The heart of NYC', count: '2,500+' },
  { name: 'Brooklyn', emoji: '🌉', desc: 'Culture & character', count: '1,800+' },
  { name: 'Queens', emoji: '✈️', desc: 'Diverse & vibrant', count: '3,200+' },
  { name: 'Bronx', emoji: '🏟️', desc: 'Rich heritage', count: '1,400+' },
  { name: 'Staten Island', emoji: '⛴️', desc: 'Suburban charm', count: '900+' },
];

const PARTNERS = [
  'Related Companies', 'Extell Development', 'Silverstein Properties',
  'Brookfield Properties', 'RXR Realty', 'Vornado Realty', 'Tishman Speyer',
  'SL Green Realty', 'Douglas Elliman', 'Corcoran Group', 'Compass Real Estate', "Sotheby's Realty",
];

const FEATURES = [
  { icon: Shield, title: 'Verified Listings', description: 'Every property is verified by our expert team for authenticity and accuracy.' },
  { icon: TrendingUp, title: 'Market Insights', description: 'Real-time NYC market data and price trends to inform your decisions.' },
  { icon: Award, title: 'Expert Agents', description: 'Licensed NYC real estate professionals guiding you every step.' },
];

const transactionTypes = [
  { name: 'Buy', icon: Home, value: 'sell' },
  { name: 'Rent', icon: KeyRound, value: 'rent' },
  { name: 'Lease', icon: HandshakeIcon, value: 'lease' },
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showRecs, setShowRecs] = useState(false);
  const [propertyCount, setPropertyCount] = useState(0);
  const [topProjects, setTopProjects] = useState<ApiProperty[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await propertyAPI.list({ page: 1, limit: 8, fields: 'card' });
        setPropertyCount(res.total);
        setTopProjects(res.items);
      } catch {}
    };
    fetch();
    const iv = setInterval(fetch, 30000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const auto = setInterval(() => {
      if (!isHovered) scroll('right', false);
    }, 3000);
    return () => clearInterval(auto);
  }, [isHovered]);

  const scroll = (dir: 'left' | 'right', manual = true) => {
    const el = carouselRef.current;
    if (!el) return;
    const card = el.querySelector('[data-project-card]') as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : el.clientWidth;
    const max = el.scrollWidth - el.clientWidth;
    if (dir === 'right') {
      el.scrollLeft + step >= max ? el.scrollTo({ left: 0, behavior: 'smooth' }) : el.scrollBy({ left: step, behavior: 'smooth' });
    } else {
      el.scrollLeft - step <= 0 ? el.scrollTo({ left: max, behavior: 'smooth' }) : el.scrollBy({ left: -step, behavior: 'smooth' });
    }
    if (manual) { setIsHovered(true); setTimeout(() => setIsHovered(false), 3500); }
  };

  const filtered = NYC_NEIGHBORHOODS.filter(n => n.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <Layout>

      {/* ═══════════════════════════════════════════
          HERO — dark navy, bold editorial
      ═══════════════════════════════════════════ */}
      <section className="relative min-h-[88vh] flex items-center bg-[hsl(220,85%,10%)] overflow-hidden">
        {/* Background texture grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(hsl(220,15%,80%) 1px, transparent 1px), linear-gradient(90deg, hsl(220,15%,80%) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        {/* Red accent shape */}
        <div className="absolute top-0 right-0 w-[42%] h-full bg-[hsl(4,90%,48%)] opacity-[0.06] skew-x-[-8deg] translate-x-16" />
        {/* Amber dot accent */}
        <div className="absolute bottom-20 left-12 w-3 h-3 rounded-full bg-[hsl(38,100%,50%)]" />
        <div className="absolute top-24 right-24 w-2 h-2 rounded-full bg-[hsl(4,90%,58%)]" />

        <div className="container relative z-10 py-20 md:py-28">
          <div className="max-w-5xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6 animate-fadeIn">
              <div className="h-[2px] w-10 bg-[hsl(4,90%,48%)]" />
              <span className="text-[hsl(38,100%,60%)] text-xs font-bold tracking-[0.25em] uppercase mono-font">New York City Real Estate</span>
            </div>

            {/* Headline */}
            <h1 className="display-font text-[clamp(3rem,10vw,7.5rem)] leading-[0.92] text-white mb-6 animate-fadeIn animation-delay-100">
              YOUR NEXT<br />
              <span className="text-[hsl(4,90%,55%)]">HOME</span>{' '}
              <span className="text-[hsl(38,100%,55%)]">IS</span><br />
              IN NEW YORK
            </h1>

            <p className="text-[hsl(220,15%,65%)] text-lg max-w-xl leading-relaxed mb-10 animate-fadeIn animation-delay-200">
              The most comprehensive platform for NYC real estate. Verified listings across all five boroughs — from studio apartments to luxury penthouses.
            </p>

            {/* Search bar */}
            <div className="relative max-w-2xl animate-fadeIn animation-delay-300">
              <div className="flex gap-0 rounded overflow-hidden border-2 border-white/10 focus-within:border-[hsl(38,100%,50%)] transition-colors shadow-2xl">
                <div className="relative flex-1 bg-white">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(220,85%,20%)]" />
                  <input
                    type="text"
                    placeholder="Neighborhood, borough, or address..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onFocus={() => setShowRecs(true)}
                    onBlur={() => setTimeout(() => setShowRecs(false), 150)}
                    onKeyDown={e => e.key === 'Enter' && searchQuery.trim() && navigate(`/properties?location=${encodeURIComponent(searchQuery.trim())}`)}
                    className="w-full h-14 pl-11 pr-4 text-[hsl(220,25%,8%)] text-sm font-medium placeholder:text-[hsl(220,12%,55%)] outline-none bg-transparent"
                  />
                  {showRecs && filtered.length > 0 && (
                    <div className="absolute top-full left-0 right-0 bg-white border border-border shadow-elevated z-50 rounded-b overflow-hidden">
                      {filtered.slice(0, 6).map(n => (
                        <button key={n} type="button" onMouseDown={() => { setSearchQuery(n); navigate(`/properties?location=${encodeURIComponent(n)}`); }}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-foreground hover:bg-[hsl(220,85%,20%)] hover:text-white transition-colors flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 opacity-50" />{n}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => searchQuery.trim() && navigate(`/properties?location=${encodeURIComponent(searchQuery.trim())}`)}
                  className="h-14 px-8 bg-[hsl(4,90%,48%)] hover:bg-[hsl(4,90%,42%)] text-white font-bold text-sm flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>

              {/* Type chips */}
              <div className="flex gap-2 mt-3">
                {transactionTypes.map(t => (
                  <button key={t.value} onClick={() => navigate(`/properties?type=${t.value}`)}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border border-white/20 text-white/70 hover:border-[hsl(38,100%,50%)] hover:text-[hsl(38,100%,60%)] transition-colors">
                    <t.icon className="h-3 w-3" />{t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {[
                { val: `${propertyCount}+`, label: 'Active Listings' },
                { val: '500+', label: 'Verified Developers' },
                { val: '2,500+', label: 'Clients Served' },
                { val: '50+', label: 'Neighborhoods' },
              ].map((s, i) => (
                <div key={i} className="px-6 py-5 text-center">
                  <div className="text-2xl font-black text-white">{s.val}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          BOROUGHS
      ═══════════════════════════════════════════ */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[hsl(4,90%,48%)] text-xs font-bold tracking-[0.25em] uppercase mono-font mb-2">Explore by Borough</p>
              <h2 className="text-4xl font-black text-foreground tracking-tight">Five Boroughs.<br />Endless Possibilities.</h2>
            </div>
            <Link to="/properties" className="hidden md:flex items-center gap-2 text-sm font-bold text-[hsl(220,85%,20%)] hover:text-[hsl(4,90%,48%)] transition-colors">
              All Properties <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {BOROUGHS.map((b, i) => (
              <Link key={b.name} to={`/properties?location=${encodeURIComponent(b.name)}`}
                className={`group relative overflow-hidden rounded border border-border hover:border-[hsl(220,85%,20%)] transition-all duration-200 hover:shadow-elevated bg-white hover-lift ${i === 0 ? 'lg:col-span-2 lg:row-span-1' : ''}`}>
                <div className="p-6">
                  <div className="text-4xl mb-4">{b.emoji}</div>
                  <div className="font-black text-lg text-foreground group-hover:text-[hsl(220,85%,20%)] transition-colors">{b.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">{b.desc}</div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="mono-font text-xs font-bold text-[hsl(4,90%,48%)]">{b.count} listings</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-[hsl(220,85%,20%)] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
                {/* Accent line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[hsl(220,85%,20%)] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TOP PROJECTS CAROUSEL
      ═══════════════════════════════════════════ */}
      <section className="py-20 bg-[hsl(220,15%,97%)] border-y border-border">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[hsl(4,90%,48%)] text-xs font-bold tracking-[0.25em] uppercase mono-font mb-2">Featured</p>
              <h2 className="text-4xl font-black text-foreground tracking-tight">Top Projects in <span className="text-[hsl(220,85%,20%)]">New York</span></h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => scroll('left')} className="w-9 h-9 rounded border border-border bg-white hover:border-[hsl(220,85%,20%)] hover:bg-[hsl(220,85%,20%)] hover:text-white flex items-center justify-center transition-all text-muted-foreground">
                ←
              </button>
              <button onClick={() => scroll('right')} className="w-9 h-9 rounded border border-border bg-white hover:border-[hsl(220,85%,20%)] hover:bg-[hsl(220,85%,20%)] hover:text-white flex items-center justify-center transition-all text-muted-foreground">
                →
              </button>
              <Link to="/properties" className="ml-2 flex items-center gap-1.5 px-4 py-2 bg-[hsl(220,85%,20%)] text-white text-sm font-bold rounded hover:bg-[hsl(220,85%,15%)] transition-colors">
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div ref={carouselRef}
            onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
            className="flex gap-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-proximity no-scrollbar">
            {topProjects.length === 0 ? (
              <div className="w-full border-2 border-dashed border-border rounded p-12 text-center text-muted-foreground">
                Loading properties...
              </div>
            ) : topProjects.map(p => {
              const img = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : p.image_url || null;
              const title = p.projectName || p.title;
              const id = p._id || p.id;
              return (
                <Link key={id || title} to={id ? `/properties/${id}` : '/properties'} target="_blank"
                  data-project-card className="group min-w-[280px] sm:min-w-[320px] snap-start flex-shrink-0">
                  <div className="bg-white border border-border rounded overflow-hidden hover:border-[hsl(220,85%,20%)] hover:shadow-elevated transition-all duration-200">
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      {img ? (
                        <OptimizedImage src={img} alt={title} loading="lazy" fetchPriority="low"
                          className="transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[hsl(220,15%,93%)]">
                          <Building2 className="h-10 w-10 text-muted-foreground/30" />
                        </div>
                      )}
                      {p.bhk && (
                        <span className="absolute top-3 left-3 bg-[hsl(220,85%,20%)] text-white text-[10px] font-bold px-2 py-1 rounded">
                          {p.bhk}
                        </span>
                      )}
                      <span className="absolute top-3 right-3 bg-[hsl(4,90%,48%)] text-white text-[10px] font-bold px-2 py-1 rounded">
                        {p.purpose || 'For Sale'}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-black text-base text-foreground group-hover:text-[hsl(220,85%,20%)] transition-colors truncate mb-1">{title}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                        <MapPin className="h-3 w-3 text-[hsl(4,90%,48%)]" />
                        <span className="truncate">{p.location}</span>
                      </div>
                      <div className="flex items-end justify-between pt-3 border-t border-border">
                        <div>
                          <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground font-bold mb-0.5">Starting From</p>
                          <p className="text-xl font-black text-foreground">{formatPrice(p.price)}</p>
                        </div>
                        <span className="flex items-center gap-1 text-[hsl(220,85%,20%)] font-bold text-xs">
                          Explore <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          WHY NEXREALTY — bold callout strip
      ═══════════════════════════════════════════ */}
      <section className="py-20 bg-[hsl(220,85%,20%)]">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded bg-white/10 flex items-center justify-center flex-shrink-0">
                  <f.icon className="h-6 w-6 text-[hsl(38,100%,55%)]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          PARTNERS TICKER
      ═══════════════════════════════════════════ */}
      <section className="py-14 bg-background border-y border-border overflow-hidden">
        <div className="container mb-6">
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-muted-foreground mono-font text-center">Trusted Partners & Developers</p>
        </div>
        <div className="flex gap-12 animate-ticker whitespace-nowrap">
          {[...PARTNERS, ...PARTNERS].map((name, i) => (
            <span key={i} className="text-sm font-bold text-muted-foreground/60 hover:text-foreground transition-colors inline-flex items-center gap-3 flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(4,90%,48%)]" />
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════════ */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="bg-[hsl(220,85%,10%)] rounded overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[hsl(4,90%,48%)] opacity-10 skew-x-[-6deg] translate-x-8" />
            <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <p className="text-[hsl(38,100%,55%)] text-xs font-bold tracking-[0.25em] uppercase mono-font mb-3">Ready to Start?</p>
                <h2 className="display-font text-5xl text-white leading-tight">FIND YOUR DREAM<br />NYC HOME TODAY</h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <Link to="/properties" className="px-7 py-3.5 bg-[hsl(4,90%,48%)] hover:bg-[hsl(4,90%,42%)] text-white font-bold text-sm rounded transition-colors flex items-center gap-2">
                  Browse Listings <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="px-7 py-3.5 border border-white/20 text-white font-bold text-sm rounded hover:bg-white/10 transition-colors">
                  Contact an Agent
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════ */}
      <footer className="bg-[hsl(220,25%,8%)] text-white">
        {/* Top accent */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[hsl(220,85%,20%)] via-[hsl(4,90%,48%)] to-[hsl(38,100%,50%)]" />

        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">

            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded bg-[hsl(4,90%,48%)] flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-black text-base leading-none">NexRealty</div>
                  <div className="text-[10px] text-[hsl(38,100%,55%)] font-bold tracking-[0.2em] uppercase mono-font">New York City</div>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                NYC's premier real estate platform. Verified, transparent, simplified.
              </p>
              <div className="flex gap-3">
                {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Properties */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mono-font mb-4">Browse</h4>
              <ul className="space-y-3 text-sm text-white/60">
                {['Buy a Home', 'Rent an Apartment', 'Manhattan Listings', 'Brooklyn Listings', 'New Developments'].map(l => (
                  <li key={l}><Link to="/properties" className="hover:text-white transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mono-font mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-white/60">
                {['About Us', 'Our Agents', 'Press', 'Careers', 'Privacy Policy', 'Terms of Service'].map(l => (
                  <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mono-font mb-4">Contact</h4>
              <div className="space-y-4 text-sm text-white/60">
                <a href="tel:+12125550100" className="flex items-start gap-3 hover:text-white transition-colors group">
                  <div className="w-8 h-8 rounded bg-white/8 flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(4,90%,48%)] transition-colors">
                    <Phone className="h-3.5 w-3.5" />
                  </div>
                  <div><div className="text-[10px] text-white/30 uppercase tracking-wide mono-font mb-0.5">Phone</div>+1 (212) 555-0100</div>
                </a>
                <a href="mailto:contact@nexrealtynyc.com" className="flex items-start gap-3 hover:text-white transition-colors group">
                  <div className="w-8 h-8 rounded bg-white/8 flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(4,90%,48%)] transition-colors">
                    <Mail className="h-3.5 w-3.5" />
                  </div>
                  <div><div className="text-[10px] text-white/30 uppercase tracking-wide mono-font mb-0.5">Email</div>contact@nexrealtynyc.com</div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded bg-white/8 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-3.5 w-3.5" />
                  </div>
                  <div><div className="text-[10px] text-white/30 uppercase tracking-wide mono-font mb-0.5">Office</div>350 Fifth Avenue, Suite 4200<br />New York, NY 10118</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs mono-font">© 2026 NexRealty NYC. All rights reserved.</p>
            <div className="flex items-center gap-1 text-white/20 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(38,100%,50%)]" />
              <span className="mono-font">Crafted for New York</span>
            </div>
          </div>
        </div>
      </footer>
    </Layout>
  );
}
