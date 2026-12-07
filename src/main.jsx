import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BrickWall, ChevronDown, Hammer, MapPin, Menu, MessageCircle, Paintbrush, Star, Wrench, X } from "lucide-react";
import { storeConfig, whatsappLink } from "./config.js";
import "./styles.css";

const categories = [
  { title: "Bahan bangunan", label: "01 / MATERIAL", icon: BrickWall, color: "sand", message: "Halo Aneka Sakti, saya ingin bertanya tentang bahan bangunan." },
  { title: "Perkakas", label: "02 / TOOLS", icon: Hammer, color: "yellow", message: "Halo Aneka Sakti, saya ingin bertanya tentang perkakas." },
  { title: "Cat & finishing", label: "03 / FINISHING", icon: Paintbrush, color: "blue", message: "Halo Aneka Sakti, saya ingin bertanya tentang cat dan finishing." },
  { title: "Pipa & kebutuhan rumah", label: "04 / PLUMBING", icon: Wrench, color: "pink", message: "Halo Aneka Sakti, saya ingin bertanya tentang pipa dan kebutuhan rumah." },
];

function Reveal({ children, className = "", delay = 0 }) {
  const [visible, setVisible] = useState(false);
  const element = React.useRef(null);
  useEffect(() => {
    const el = element.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={element} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms` }}>{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const review = storeConfig.reviews[reviewIndex];
  useEffect(() => {
    if (!photoOpen) return;
    const closeOnEscape = (event) => { if (event.key === "Escape") setPhotoOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [photoOpen]);
  const copyAddress = async () => {
    await navigator.clipboard.writeText(`${storeConfig.address}, ${storeConfig.addressDetails}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return <>
    <header className="topbar">
      <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">TB</span><span>TB. ANEKA<span className="brand-light"> SAKTI</span><small>TOKO BAHAN BANGUNAN · KELAPA GADING</small></span></a>
      <button className="menu-toggle" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#pilihan" onClick={closeMenu}>Yang tersedia</a><a href="#cerita" onClick={closeMenu}>Tentang kami</a><a href="#lokasi" onClick={closeMenu}>Lokasi</a>
        <a className="nav-cta" href={whatsappLink("Halo Aneka Sakti, saya ingin bertanya.")} target="_blank" rel="noreferrer" onClick={closeMenu}>Tanya via WhatsApp <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <Reveal><div className="eyebrow"><span className="pulse"/> TOKO BANGUNAN KELAPA GADING</div></Reveal>
          <Reveal delay={100}><h1>Bangun yang<br/><span>kamu</span> bayangkan<span className="period">.</span></h1></Reveal>
          <Reveal delay={220}><p className="hero-sub">Kebutuhan bangunan dan perkakas, dilayani oleh toko keluarga yang sudah menemani Kelapa Gading sejak {storeConfig.sinceYear}.</p></Reveal>
          <Reveal delay={320}><div className="hero-actions"><a className="button button-dark" href="#pilihan">Jelajahi kebutuhan <ArrowDown size={16}/></a><a className="text-link" href={whatsappLink()} target="_blank" rel="noreferrer">Tanya dulu <ArrowUpRight size={15}/></a></div></Reveal>
          <div className="hero-note"><span className="note-line"/>KELAPA GADING, JAKARTA UTARA <span className="hero-years">· SEJAK {storeConfig.sinceYear}</span></div>
        </div>
        <div className="hero-photo-wrap"><button className="hero-photo" onClick={() => setPhotoOpen(true)} aria-label="Perbesar foto asli TB. Aneka Sakti"><img src={storeConfig.storefrontPhoto} alt="Foto asli etalase TB. Aneka Sakti dengan papan nama toko dan material bangunan"/><span className="photo-zoom"><ArrowUpRight size={17}/></span><span className="photo-caption"><span>INILAH TOKONYA</span><strong>TB. ANEKA SAKTI</strong><small>KELAPA GADING · JAKARTA UTARA</small></span></button><div className="since-stamp"><span>EST.</span><strong>{storeConfig.sinceYear}</strong><small>BUILT ON TRUST</small></div><div className="hero-photo-index">FOTO TOKO ASLI <span>↗</span></div></div>
        <a href="#pilihan" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></a>
      </section>

      <section className="legacy-ribbon" aria-label="Informasi toko"><div><strong>2006</strong><span>TAHUN MULAI</span></div><i/><div><strong>KELAPA GADING</strong><span>JAKARTA UTARA</span></div><i/><div><strong>TB. ANEKA SAKTI</strong><span>TOKO BAHAN BANGUNAN</span></div></section>

      <section className="categories section-pad" id="pilihan">
        <Reveal><div className="section-heading"><div><span className="eyebrow muted">01 / TEMUKAN YANG KAMU CARI</span><h2>Mulai dari<br/>kebutuhanmu<span className="period">.</span></h2></div><p>Belum yakin harus cari apa? Pilih kategori untuk mulai bertanya langsung ke kami.</p></div></Reveal>
        <div className="category-grid">{categories.map(({ title, label, icon: Icon, color, message }, i) => <Reveal key={title} delay={i * 90}><a className={`category-card ${color}`} href={whatsappLink(message)} target="_blank" rel="noreferrer"><span className="card-label">{label}</span><span className="category-icon"><Icon size={28} strokeWidth={1.7}/></span><span className="category-bottom"><strong>{title}</strong><span className="circle-arrow"><ArrowUpRight size={18}/></span></span></a></Reveal>)}</div>
        <div className="catalog-note"><span className="note-dot"/>Kategori ini membantu memulai percakapan. Tanyakan ketersediaan barang melalui WhatsApp.</div>
      </section>

      <section className="story-band" id="cerita"><div className="story-photo"><img src={storeConfig.storefrontPhoto} alt="Papan nama dan bagian depan toko TB. Aneka Sakti"/><span className="story-photo-tag">TOKO KAMI, DARI DEKAT</span></div><div className="story-copy"><Reveal><span className="eyebrow">02 / CERITA KAMI</span><h2>Tetangga bangun<br/>rumah sejak<br/><em>{storeConfig.sinceYear}.</em></h2><p>TB. Aneka Sakti tumbuh bersama lingkungan Kelapa Gading. Dari kebutuhan renovasi kecil sampai rencana bangun rumah, kami senang jadi tempatmu mulai bertanya.</p><div className="story-years"><strong>{new Date().getFullYear() - storeConfig.sinceYear}+</strong><span>TAHUN MENEMANI<br/>KELAPA GADING</span></div></Reveal></div></section>

      <section className="reviews section-pad" id="ulasan"><Reveal><div className="reviews-heading"><div><span className="eyebrow muted">03 / KATA PELANGGAN</span><h2>Dipercaya<br/>tetangga<span className="period">.</span></h2></div><div className="rating-summary"><div className="rating-stars">{Array.from({length:5},(_,i)=><Star key={i} size={15} fill="currentColor"/>)}</div><strong>{storeConfig.googleRating}<span> / 5</span></strong><small>{storeConfig.googleReviewCount} ULASAN GOOGLE MAPS</small></div></div></Reveal><div className="review-carousel"><div className="review-card" key={review.author}><div className="review-mark">“</div><div className="rating-stars small-stars">{Array.from({length:5},(_,i)=><Star key={i} size={13} fill="currentColor"/>)}</div><blockquote>{review.text}</blockquote><div className="review-byline"><span className="review-avatar">{review.author.slice(0,1)}</span><span><strong>{review.author}</strong><small>ULASAN GOOGLE MAPS · TB. ANEKA SAKTI</small></span></div></div><div className="review-controls"><div className="review-dots">{storeConfig.reviews.map((item,i)=><button key={item.author} className={i===reviewIndex?"active":""} aria-label={`Lihat ulasan ${item.author}`} onClick={()=>setReviewIndex(i)}/>)}</div><div className="review-arrows"><button aria-label="Ulasan sebelumnya" onClick={()=>setReviewIndex((reviewIndex+storeConfig.reviews.length-1)%storeConfig.reviews.length)}><ArrowLeft size={17}/></button><button aria-label="Ulasan berikutnya" onClick={()=>setReviewIndex((reviewIndex+1)%storeConfig.reviews.length)}><ArrowRight size={17}/></button></div></div></div><a className="maps-reviews-link" href={storeConfig.mapsUrl} target="_blank" rel="noreferrer">LIHAT PROFIL TB. ANEKA SAKTI DI GOOGLE MAPS <ArrowUpRight size={14}/></a><p className="review-disclaimer">Rating dan ulasan dirangkum dari listing publik. Buka Google Maps untuk informasi terbaru.</p></section>

      <section className="location section-pad" id="lokasi"><Reveal><div className="location-top"><span className="eyebrow muted">04 / DATANG KE TOKO</span><span className="location-pin"><MapPin size={18}/></span></div><div className="location-content"><div><h2>Pintu kami<br/>di Kelapa Gading<span className="period">.</span></h2><div className="address-label"><MapPin size={15}/> ALAMAT TOKO TB. ANEKA SAKTI</div><address>{storeConfig.address}<span>{storeConfig.addressDetails}</span></address><button className="copy-address" onClick={copyAddress}>{copied?"ALAMAT TERSALIN":"SALIN ALAMAT"} <ArrowUpRight size={13}/></button></div><div className="location-aside"><a className="map-card photo-map" href={storeConfig.mapsUrl} target="_blank" rel="noreferrer"><img src={storeConfig.storefrontPhoto} alt="Foto toko TB. Aneka Sakti"/><span><MapPin size={15}/> TB. ANEKA SAKTI</span><small>JL. RAYA KELAPA GADING PERMAI</small></a><a className="button button-outline" href={storeConfig.mapsUrl} target="_blank" rel="noreferrer">Buka lokasi & ulasan di Google Maps <ArrowUpRight size={16}/></a></div></div></Reveal></section>

      <section className="closing"><Reveal><span className="eyebrow">PUNYA RENCANA?</span><h2>Yuk, mulai<br/>dari <em>sekarang.</em></h2><a className="button button-light" href={whatsappLink("Halo TB. Aneka Sakti, saya ingin bertanya tentang kebutuhan bangunan.")} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Hubungi kami di WhatsApp <ArrowUpRight size={15}/></a><span className="closing-scribble">halo, Aneka!</span></Reveal></section>
    </main>

    <footer><a href="#home" className="brand footer-brand"><span className="brand-mark">TB</span><span>TB. ANEKA<span className="brand-light"> SAKTI</span><small>TOKO BAHAN BANGUNAN</small></span></a><span className="footer-address"><MapPin size={14}/> {storeConfig.address}, Kelapa Gading, Jakarta Utara</span><span className="copyright">© {new Date().getFullYear()} TB. ANEKA SAKTI</span></footer>
    <a className="whatsapp-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Hubungi TB. Aneka Sakti melalui WhatsApp Messenger"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/></svg><span className="wa-tooltip">WhatsApp Messenger</span></a>
    {photoOpen&&<div className="photo-lightbox" role="dialog" aria-modal="true" aria-label="Foto toko TB. Aneka Sakti" onClick={()=>setPhotoOpen(false)}><button className="lightbox-close" aria-label="Tutup foto" onClick={()=>setPhotoOpen(false)}><X size={23}/></button><img src={storeConfig.storefrontPhoto} alt="Foto asli etalase dan papan nama TB. Aneka Sakti"/><span>FOTO ASLI TB. ANEKA SAKTI · KELAPA GADING</span></div>}
  </>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
