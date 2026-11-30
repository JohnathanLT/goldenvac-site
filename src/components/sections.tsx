"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Droplets, Factory, Instagram, Mail, MapPin, Menu, MessageCircle, Phone, Play, ShieldCheck, Truck, Wrench, X } from "lucide-react";
import { z } from "zod";
import { BrandIcon } from "@/components/brand-icons";
import { heroBenefits, site, whatsappUrl } from "@/config/site";
import { equipamentos } from "@/data/equipamentos";
import { categorias, galeria } from "@/data/galeria";
import { aboutText, faqs, services, steps } from "@/data/site-content";
import { sobMedida } from "@/data/sob-medida";
import { publicPath } from "@/config/paths";

const gold = "#C9A227";
const nav = [{label:"Equipamentos",href:"#equipamentos"},{label:"Serviços",href:"#servicos"},{label:"Sob medida",href:"#sob-medida"},{label:"Galeria",href:"#galeria"},{label:"Sobre",href:"#sobre"},{label:"Contato",href:"#contato"}];
function imgSet(src:string){
  if(!/\.(jpe?g|png)$/i.test(src)) return undefined;
  const dir=src.slice(0,src.lastIndexOf("/")), name=src.slice(src.lastIndexOf("/")+1).replace(/\.(jpe?g|png)$/i,"");
  return [640,1280,1920].map(w=>`${publicPath(`${dir}/optimized/${name}-${w}.webp`)} ${w}w`).join(", ");
}
function Picture({src,alt,className="",priority=false,sizes}:{src:string;alt:string;className?:string;priority?:boolean;sizes?:string}){
 const srcSet=imgSet(src);
 const fallback=src.replace(/\/(?!.*\/)/,"/optimized/").replace(/\.(jpe?g|png)$/i,"-1920.webp");
 return <picture className={`block ${className}`}>{srcSet&&<source type="image/webp" srcSet={srcSet} sizes={sizes||"(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"}/>}<img src={publicPath(srcSet?fallback:src)} alt={alt} loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} className="h-full w-full object-cover"/></picture>;
}
export function SiteHeader(){
 const [open,setOpen]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 const pathname=usePathname();
 useEffect(()=>{const fn=()=>setScrolled(window.scrollY>30);window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
 useEffect(()=>{
  if(!open)return;
  const previousOverflow=document.body.style.overflow;
  const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};
  const closeOnDesktop=()=>{if(window.matchMedia("(min-width: 1024px)").matches)setOpen(false)};
  document.body.style.overflow="hidden";
  document.addEventListener("keydown",closeOnEscape);
  window.addEventListener("resize",closeOnDesktop);
  return()=>{
   document.body.style.overflow=previousOverflow;
   document.removeEventListener("keydown",closeOnEscape);
   window.removeEventListener("resize",closeOnDesktop);
  };
 },[open]);
 const hrefFor=(href:string)=>pathname==="/"?href:`/${href}`;
 return <>
  <header className={`fixed inset-x-0 top-0 z-50 ${scrolled?"border-b border-white/10 bg-[#1c1c1e]/95 shadow-lg backdrop-blur-xl":"bg-gradient-to-b from-black/70 to-transparent"}`}>
   <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
    <Link href="/" aria-label="Golden-Vac, início" className="flex shrink-0 items-center"><img src={publicPath("/logo-golden-vac.png")} alt="Golden-Vac Equipamentos" width="230" height="48" className="h-[38px] w-[170px] object-contain sm:h-[42px] sm:w-[190px] md:h-[48px] md:w-[230px]"/></Link>
    <nav aria-label="Navegação principal" className="hidden min-w-0 items-center gap-3 lg:flex xl:gap-5 2xl:gap-7">{nav.map(n=><a className="nav-link whitespace-nowrap" href={hrefFor(n.href)} key={n.href}>{n.label}</a>)}</nav>
    <div className="flex shrink-0 items-center gap-2">
     <a className="button-gold hidden min-h-11 items-center justify-center gap-[9px] whitespace-nowrap rounded-[5px] px-[18px] py-[13px] text-[13px] font-bold transition hover:-translate-y-px lg:inline-flex" href={whatsappUrl()} target="_blank" rel="noreferrer">Falar no WhatsApp <WhatsAppIcon size={16}/></a>
     <button type="button" className="grid h-11 w-11 place-items-center rounded-md text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e6c65a] lg:hidden" aria-label={open?"Fechar menu":"Abrir menu"} aria-controls="mobile-navigation" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>{open?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}</button>
    </div>
   </div>
   <nav id="mobile-navigation" aria-label="Navegação móvel" aria-hidden={!open} className={`absolute inset-x-0 top-full z-[60] max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 bg-[#1c1c1e] px-5 py-4 shadow-2xl lg:hidden ${open?"block":"hidden"}`}>
    <div className="grid grid-cols-2 gap-x-4">
     {nav.map(n=><a onClick={()=>setOpen(false)} className="mobile-nav-link flex min-h-11 items-center border-b border-white/10 py-3 text-base font-medium transition" href={hrefFor(n.href)} key={n.href}>{n.label}</a>)}
    </div>
    <a onClick={()=>setOpen(false)} className="button button-gold mt-4 min-h-11 w-full" href={whatsappUrl()} target="_blank" rel="noreferrer">Falar no WhatsApp <WhatsAppIcon size={17}/></a>
   </nav>
  </header>
  {open&&<button type="button" aria-label="Fechar menu" onClick={()=>setOpen(false)} className="fixed inset-0 z-40 bg-black/55 lg:hidden"/>}
 </>;
}

function WhatsAppIcon({size=17}:{size?:number}) {
 return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.967-.94 1.165-.173.198-.347.223-.644.074-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.241-.579-.487-.5-.669-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.8 9.8 0 0 1-4.453-1.213l-.32-.19-3.3.866.88-3.218-.209-.33A8.7 8.7 0 0 1 3.3 12.1c.002-4.8 3.91-8.706 8.713-8.706a8.66 8.66 0 0 1 6.177 2.56 8.66 8.66 0 0 1 2.55 6.183c-.002 4.8-3.91 8.705-8.689 8.705m7.421-16.125A10.42 10.42 0 0 0 12.008 2C6.28 2 1.618 6.66 1.616 12.1c0 1.77.462 3.5 1.34 5.024L1.5 22l5.018-1.316a10.4 10.4 0 0 0 5.49 1.509h.005c5.727 0 10.39-4.66 10.392-10.1a10.37 10.37 0 0 0-3.04-7.433"/></svg>;
}

function Reveal({children,className=""}:{children:ReactNode;className?:string}){const reduce=useReducedMotion();return <motion.div className={className} initial={reduce?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,ease:"easeOut"}}>{children}</motion.div>}
function Eyebrow({children,light=false}:{children:ReactNode;light?:boolean}){return <p className={`eyebrow ${light?"text-[#e6c65a]":""}`}>{children}</p>}
function SectionTitle({label,title,desc,light=false}:{label:string;title:string;desc?:string;light?:boolean}){return <div className="mb-10 max-w-3xl"><Eyebrow light={light}>{label}</Eyebrow><h2 className={`section-title ${light?"text-white":"text-[#202023]"}`}>{title}</h2>{desc&&<p className={`mt-4 max-w-2xl leading-7 ${light?"text-white/65":"text-[#65656a]"}`}>{desc}</p>}</div>}

export function Hero(){return <section className="hero relative flex min-h-[760px] items-center overflow-hidden bg-[#1c1c1e] pt-24 text-white"><div className="absolute inset-0"><Picture src="/galeria/trabalho-05.jpg" alt="Caminhão combinado Golden-Vac vermelho em frente à fábrica" priority sizes="100vw"/><div className="absolute inset-0 bg-gradient-to-r from-[#171719] via-[#171719]/90 to-[#171719]/48"/><div className="absolute inset-0 bg-gradient-to-t from-[#171719] via-transparent to-black/20"/></div><div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8"><div className="max-w-3xl"><Eyebrow light>ENGENHARIA PARA SANEAMENTO</Eyebrow><h1 className="display-title mt-4">{site.slogan}</h1><p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg md:leading-8">Fabricação, reforma e manutenção de caminhões combinados, sistemas de sucção e hidrojateamento para saneamento e limpeza urbana, direto da fábrica em Goiânia.</p><div className="mt-8 flex flex-wrap gap-3"><a className="button button-gold" href={whatsappUrl()} target="_blank" rel="noreferrer"><span className="hidden md:inline">Falar no WhatsApp</span><span className="md:hidden">Falar no WhatsApp</span><WhatsAppIcon size={17}/></a><a className="button button-outline" href="#equipamentos">Ver equipamentos <ArrowDown size={16}/></a></div></div><div className="hidden lg:block"><div className="ml-auto max-w-[390px] border-l border-[#c9a227]/70 py-2 pl-7"><span className="text-xs font-bold tracking-[.18em] text-[#e6c65a]">DIRETO DA FÁBRICA</span><p className="mt-3 text-2xl font-semibold leading-snug">Soluções construídas para manter sua operação em movimento.</p><p className="mt-4 text-sm leading-6 text-white/55">Conheça nossos equipamentos e fale com nosso time comercial.</p></div></div></div><div className="hero-benefits relative mx-auto grid w-full max-w-7xl grid-cols-2 gap-4 px-5 pb-10 sm:grid-cols-4 lg:px-8">{heroBenefits.map((b,i)=><div className="flex items-start gap-3 border-t border-white/20 pt-4" key={b}><span className="text-[#d4b13b]">{[<Factory key="f"/>,<Truck key="t"/>,<Wrench key="w"/>,<ShieldCheck key="s"/>][i]}</span><span className="text-xs leading-5 text-white/70">{b}</span></div>)}</div></section>}

export function EquipmentSection() {
  return (
    <section className="section-pad bg-white" id="equipamentos">
      <div className="container">
        <SectionTitle
          label="NOSSO PORTFÓLIO"
          title="Equipamentos para o trabalho de cada dia"
          desc="Soluções para saneamento, limpeza urbana e operações industriais. Consulte nossa equipe para especificações e configuração sob medida."
        />
        <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {equipamentos.map((e) => (
            <Reveal key={e.slug} className="h-full">
              <article className="product-card group flex h-full flex-col">
                <Link
                  href={`/equipamentos/${e.slug}/`}
                  className="relative block aspect-[4/3] overflow-hidden bg-[#252528]"
                >
                  <Picture
                    src={e.fotos[0] || "/placeholders/equipment.svg"}
                    alt={`Placeholder: ${e.nome}`}
                    className="h-full transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    {e.categoria}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-bold text-[#202023]">{e.nome}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-[#69696d]">{e.resumo}</p>
                  {e.specs.length > 0 && (
                    <div className="mt-auto mb-5 grid grid-cols-3 gap-2 border-y border-[#ececea] py-3">
                      {e.specs.slice(0, 3).map((s) => (
                        <div key={s.rotulo}>
                          <small className="block text-[10px] uppercase tracking-wide text-[#89898d]">{s.rotulo}</small>
                          <span className="mt-1 block text-xs font-semibold text-[#333337]">{s.valor}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                      className="min-h-11 inline-flex items-center text-sm font-semibold text-[#775d0f] hover:text-[#b18b16]"
                      href={`/equipamentos/${e.slug}/`}
                    >
                      Ver detalhes <ArrowUpRight className="ml-1 inline" size={14} />
                    </Link>
                    <a
                      className="button button-dark w-full px-3 py-2 text-xs sm:w-auto"
                      href={whatsappUrl(undefined, `Olá! Tenho interesse no ${e.nome}.`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Pedir orçamento
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection(){return <section id="servicos" className="section-pad bg-[#f4f4f2]"><div className="container"><SectionTitle label="O QUE FAZEMOS" title="Do projeto ao pós-venda" desc="Apoio próximo para sua operação, desde a escolha da solução até a manutenção da frota."/><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{services.map(({title,copy,icon})=><Reveal key={title}><article className="service-card"><span className="service-icon"><BrandIcon name={icon} size={25}/></span><h3 className="mt-6 font-display text-2xl font-bold text-[#252528]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#66666b]">{copy}</p></article></Reveal>)}</div></div></section>}

export function SobMedidaSection(){
 const [playing,setPlaying]=useState(false);
 const videoRef=useRef<HTMLVideoElement>(null);
 function playVideo(){setPlaying(true);requestAnimationFrame(()=>{void videoRef.current?.play()})}
 return <section id="sob-medida" className="section-pad bg-white"><div className="container grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
  <div className="flex justify-center lg:justify-start"><div className="sob-medida-video"><video ref={videoRef} controls={playing} playsInline preload="none" poster={publicPath(sobMedida.poster)} aria-label="Vídeo sobre projetos sob medida da Golden-Vac"><source src={publicPath(sobMedida.video)} type="video/mp4"/><track kind="captions" src={publicPath(sobMedida.captions)} srcLang="pt-BR" label="Português" default/></video>{!playing&&<button className="sob-medida-play" type="button" onClick={playVideo} aria-label="Reproduzir vídeo com narração"><span><Play size={27} fill="currentColor"/></span></button>}</div></div>
  <div><Eyebrow>{sobMedida.label}</Eyebrow><h2 className="section-title max-w-3xl">{sobMedida.title}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-[#65656a]">{sobMedida.description}</p><h3 className="mt-8 text-xs font-bold uppercase tracking-[.13em] text-[#36363a]">{sobMedida.subtitle}</h3><div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5">{sobMedida.items.map(item=><div className="flex items-start gap-3" key={item.title}><span className="mt-0.5 shrink-0 text-[#a8821e]"><BrandIcon name={item.icon} size={22}/></span><div><h4 className="text-sm font-bold text-[#29292d]">{item.title}</h4><p className="mt-1 text-xs leading-5 text-[#69696d]">{item.copy}</p></div></div>)}</div><p className="mt-7 border-l-2 border-[#c9a227] pl-4 text-sm font-semibold leading-6 text-[#333337]">{sobMedida.closing}</p><a className="button button-gold mt-6" href="#orcamento" onClick={()=>window.dispatchEvent(new Event("goldenvac:sob-medida"))}>{sobMedida.cta}<ArrowUpRight size={16}/></a></div>
 </div></section>
}

export function GallerySection(){
 const [filter,setFilter]=useState<string>("Todos"),[visible,setVisible]=useState(12),[active,setActive]=useState<number|null>(null),touchX=useRef<number|null>(null);
 const filtered=useMemo(()=>galeria.filter(x=>filter==="Todos"||x.categoria===filter),[filter]);
 const items=filtered.slice(0,visible);
 const current=active===null?null:filtered[active]||null;
 const move=(n:number)=>setActive(v=>v===null?null:(v+n+filtered.length)%filtered.length);
 useEffect(()=>{if(active===null)return;const previous=document.activeElement as HTMLElement|null;const dialog=document.querySelector<HTMLElement>(".lightbox");const focusables=()=>Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],video[controls]')||[]);focusables()[0]?.focus();const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){setActive(null);return}if(e.key==="ArrowRight"){move(1);return}if(e.key==="ArrowLeft"){move(-1);return}if(e.key==="Tab"){const list=focusables();if(!list.length)return;const first=list[0],last=list[list.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};document.addEventListener("keydown",key);document.body.style.overflow="hidden";return()=>{document.removeEventListener("keydown",key);document.body.style.overflow="";previous?.focus()}},[active,filtered.length]);
 const counts=(cat:string)=>cat==="Todos"?galeria.length:galeria.filter(i=>i.categoria===cat).length;
 return <section id="galeria" className="section-pad bg-white"><div className="container"><SectionTitle label="TRABALHOS REALIZADOS" title="Equipamentos entregues e serviços executados" desc="Cada equipamento que sai da nossa fábrica é registrado. Veja alguns trabalhos."/><div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar galeria">{categorias.map(c=><button onClick={()=>{setFilter(c);setVisible(12)}} className={`filter-chip ${filter===c?"active":""}`} key={c}>{c}<span>{counts(c)}</span></button>)}</div><div className="gallery-columns">{items.map((item,index)=><button className="gallery-item group" key={`${item.src}-${index}`} onClick={()=>setActive(index)} aria-label={`Abrir ${item.tipo==="video"?"vídeo":"imagem"}: ${item.equipamento}${item.local?`, ${item.local}`:""}`}>{item.tipo==="video"?<video className="h-full w-full object-cover" src={publicPath(item.src)} poster={publicPath(item.poster||"/placeholders/equipment.svg")} muted playsInline preload="none"/>:<Picture src={item.src} alt={item.alt}/>}<span className="gallery-caption"><strong>{item.equipamento}</strong><span>{item.local||item.categoria}</span></span>{item.tipo==="video"&&<Play className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white"/>}</button>)}</div>{visible<filtered.length&&<div className="mt-9 text-center"><button className="button button-light" onClick={()=>setVisible(v=>v+12)}>Ver mais trabalhos <ArrowDown size={16}/></button></div>}<div className="mt-9 text-center"><a className="button button-outline-dark" target="_blank" rel="noreferrer" href={site.instagram}><Instagram size={17}/> Acompanhe no Instagram</a></div></div>{current&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Visualização da galeria" onClick={()=>setActive(null)} onTouchStart={e=>touchX.current=e.touches[0].clientX} onTouchEnd={e=>{if(touchX.current===null)return;const delta=e.changedTouches[0].clientX-touchX.current;if(Math.abs(delta)>45)move(delta<0?1:-1);touchX.current=null}}><button className="lightbox-close" onClick={()=>setActive(null)} aria-label="Fechar"><X/></button><button className="lightbox-arrow left-4" onClick={e=>{e.stopPropagation();move(-1)}} aria-label="Foto anterior"><ChevronLeft/></button><div className="lightbox-content" onClick={e=>e.stopPropagation()}>{current.tipo==="video"?<video controls autoPlay={current.src!==sobMedida.video} className="max-h-[76vh] max-w-full" poster={publicPath(current.poster||"/placeholders/equipment.svg")} src={publicPath(current.src)}>{current.captions&&<track kind="captions" src={publicPath(current.captions)} srcLang="pt-BR" label="Português" default/>}</video>:<Picture src={current.src} alt={current.alt} className="max-h-[76vh] max-w-[92vw]"/>}<div className="mt-4 text-center text-white"><p className="font-semibold">{current.equipamento}{current.local?` · ${current.local}`:""}</p><p className="mt-1 text-xs text-white/60">{current.categoria} · {(active??0)+1} de {filtered.length}</p></div></div><button className="lightbox-arrow right-4" onClick={e=>{e.stopPropagation();move(1)}} aria-label="Próxima foto"><ChevronRight/></button></div>}</section>
}

export function ProcessSection(){return <section className="section-pad bg-[#f4f4f2]"><div className="container"><SectionTitle label="SIMPLES E TRANSPARENTE" title="Como funciona o pedido" desc="Acompanhamento próximo em cada etapa, do primeiro contato à assistência."/><ol className="process-list">{steps.map((s,i)=><li key={s}><span className="step-number">{String(i+1).padStart(2,"0")}</span><p>{s}</p></li>)}</ol></div></section>}

export function FinameSection(){if(!site.finame)return null;return <section className="bg-[#222225] py-14 text-white"><div className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><Eyebrow light>CRÉDITO PARA EQUIPAMENTOS</Eyebrow><h2 className="mt-2 font-display text-3xl font-bold">Financie pelo FINAME/BNDES</h2><p className="mt-2 text-sm text-white/65">Converse com nosso comercial para consultar as condições disponíveis para sua operação.</p></div><a className="button button-gold" href={whatsappUrl()}>Simular com nosso comercial <ArrowUpRight size={16}/></a></div></section>}

export function AboutSection(){return <section id="sobre" className="section-pad bg-white"><div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16"><Reveal><div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#222225]"><Picture src="/galeria/trabalho-05.jpg" alt="Equipamento combinado na área da fábrica Golden-Vac" sizes="(max-width: 1024px) 100vw, 50vw"/><span className="absolute bottom-4 left-4 rounded bg-black/60 px-3 py-2 text-xs text-white">{site.city}</span></div></Reveal><div><SectionTitle label="SOBRE A GOLDEN-VAC" title="Fabricação próxima de quem faz o trabalho acontecer"/><p className="leading-7 text-[#65656a]">{aboutText}</p><div className="mt-7 grid gap-3 sm:grid-cols-3">{["Fabricação própria","Atendimento direto com a fábrica","Pós-venda de verdade"].map(v=><div className="flex items-center gap-2 border-t border-[#e8e8e4] pt-3 text-xs font-semibold text-[#3e3e42]" key={v}><Check size={15} color={gold}/>{v}</div>)}</div></div></div></section>}

export function FaqSection(){const [open,setOpen]=useState<number|null>(0);return <section className="section-pad bg-[#f4f4f2]"><div className="container grid gap-10 lg:grid-cols-[.75fr_1.25fr]"><div><SectionTitle label="DÚVIDAS FREQUENTES" title="Respostas diretas para seguir em frente" desc="Não encontrou sua dúvida? Nossa equipe pode ajudar."/><a className="text-sm font-semibold text-[#775d0f]" href={whatsappUrl()}>Fale com nosso time <ArrowUpRight className="inline" size={15}/></a></div><div className="divide-y divide-[#deded9] border-y border-[#deded9]">{faqs.map((f,i)=><div key={f.q}><h3><button className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-[#2b2b2f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#c9a227]" aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{f.q}<ChevronDown size={18} className={`shrink-0 transition ${open===i?"rotate-180 text-[#977611]":""}`}/></button></h3>{open===i&&<p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-[#65656a]">{f.a}</p>}</div>)}</div></div></section>}

export function QuoteSection(){const [requestType,setRequestType]=useState("");useEffect(()=>{const selectRequest=()=>setRequestType("Equipamento novo");window.addEventListener("goldenvac:sob-medida",selectRequest);return()=>window.removeEventListener("goldenvac:sob-medida",selectRequest)},[]);const [state,setState]=useState<"idle"|"sending"|"success"|"error">("idle");const [error,setError]=useState("");const [waHref,setWaHref]=useState("");async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const form=e.currentTarget;setState("sending");setError("");const d=new FormData(form);const fields={nome:String(d.get("nome")||""),empresa:String(d.get("empresa")||""),cidade:String(d.get("cidade")||""),whatsapp:String(d.get("whatsapp")||""),email:String(d.get("email")||""),solicitacao:String(d.get("solicitacao")||""),aplicacao:String(d.get("aplicacao")||""),equipamento:String(d.get("equipamento")||""),chassi:String(d.get("chassi")||""),mensagem:String(d.get("mensagem")||"")};const schema=z.object({nome:z.string().trim().min(2,"Informe seu nome."),empresa:z.string().trim().min(2,"Informe a empresa ou órgão."),cidade:z.string().trim().min(2,"Informe a cidade e UF."),whatsapp:z.string().trim().min(8,"Informe um WhatsApp válido."),email:z.string().email("E-mail inválido.").or(z.literal("")),solicitacao:z.string().min(1,"Escolha o tipo de solicitação.")});const parsed=schema.safeParse(fields);if(!parsed.success){setState("error");setError(parsed.error.issues[0]?.message||"Confira os campos obrigatórios.");return}if(!d.get("lgpd")){setState("error");setError("Aceite o aviso de privacidade para continuar.");return}const text=["Olá, Golden-Vac! Gostaria de solicitar um orçamento.","",`Nome: ${fields.nome}`,`Empresa/órgão: ${fields.empresa}`,`Cidade/UF: ${fields.cidade}`,`WhatsApp: ${fields.whatsapp}`,`E-mail: ${fields.email||"Não informado"}`,`Solicitação: ${fields.solicitacao}`,`Aplicação principal: ${fields.aplicacao||"Não informada"}`,`Equipamento: ${fields.equipamento||"A definir"}`,`Possui chassi: ${fields.chassi||"Não informado"}`,`Mensagem: ${fields.mensagem||"—"}`].join("\n");const target=whatsappUrl(undefined,text);setWaHref(target);const popup=window.open("about:blank","_blank");if(popup)popup.opener=null;try{if(site.formspreeId){const response=await fetch(`https://formspree.io/f/${site.formspreeId}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(fields)});if(!response.ok)throw new Error("Não foi possível registrar o formulário. Tente novamente ou fale pelo WhatsApp.")}if(popup)popup.location.href=target;setState("success");form.reset();setRequestType("")}catch(err){popup?.close();setState("error");setError(err instanceof Error?err.message:"Não foi possível enviar. Tente novamente.")}}
 return <section id="orcamento" className="section-pad bg-[#222225] text-white"><div className="container grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]"><div className="pt-4"><Eyebrow light>VAMOS CONVERSAR</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">Conte o que sua operação precisa.</h2><p className="mt-5 max-w-md leading-7 text-white/65">Preencha os dados para organizar seu pedido. Nossa equipe recebe sua mensagem pelo WhatsApp.</p><div className="mt-8 flex items-center gap-3 text-sm text-white/75"><MessageCircle className="text-[#d4b13b]"/> Resposta direta com nosso time comercial</div><div className="mt-3 flex items-center gap-3 text-sm text-white/75"><ShieldCheck className="text-[#d4b13b]"/> Seus dados são tratados conforme a LGPD</div></div><form onSubmit={submit} className="quote-card" noValidate><div className="grid gap-4 sm:grid-cols-2">{[["nome","Nome completo *","text"],["empresa","Empresa ou órgão *","text"],["cidade","Cidade / UF *","text"],["whatsapp","WhatsApp *","tel"],["email","E-mail","email"]].map(([name,label,type])=><label className={`form-field ${name==="email"?"sm:col-span-2":""}`} key={name}>{label}<input name={name} type={type} autoComplete={name==="nome"?"name":name==="email"?"email":name==="whatsapp"?"tel":"organization"} required={name!=="email"} placeholder={name==="whatsapp"?"(00) 00000-0000":""}/></label>)}<label className="form-field">Tipo de solicitação *<select name="solicitacao" required value={requestType} onChange={e=>setRequestType(e.target.value)}><option value="" disabled>Selecione</option>{["Equipamento novo","Reforma","Manutenção","Peças"].map(x=><option key={x}>{x}</option>)}</select></label><label className="form-field">Aplicação principal<select name="aplicacao" defaultValue=""><option value="">Selecione (opcional)</option>{["Urbana","Industrial","Emergencial","Outra"].map(x=><option key={x}>{x}</option>)}</select></label><label className="form-field">Equipamento de interesse<select name="equipamento" defaultValue=""><option value="">Selecione ou outro</option>{equipamentos.map(x=><option key={x.slug}>{x.nome}</option>)}<option>Outro</option></select></label><label className="form-field">Já possui chassi?<select name="chassi" defaultValue="Não sei"><option>Sim</option><option>Não</option><option>Não sei</option></select></label><label className="form-field sm:col-span-2">Mensagem<textarea name="mensagem" rows={3} placeholder="Conte mais sobre sua necessidade..."/></label></div><label className="mt-5 flex items-start gap-3 text-xs leading-5 text-[#626267]"><input name="lgpd" type="checkbox" className="mt-1 accent-[#a8821e]" required/><span>Li e concordo com o aviso de privacidade e o tratamento dos meus dados para retorno desta solicitação. <Link className="font-semibold text-[#775d0f] underline" href="/politica-de-privacidade/">Política de Privacidade</Link>.</span></label>{state==="error"&&<p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}{state==="success"&&<p role="status" className="mt-3 text-sm font-medium text-green-800">Pedido organizado. Se o WhatsApp não abrir automaticamente, <a className="underline" href={waHref} target="_blank" rel="noreferrer">toque aqui para continuar</a>.</p>}<button disabled={state==="sending"} className="button button-gold mt-5 w-full sm:w-auto" type="submit">{state==="sending"?"Enviando…":"Enviar pedido pelo WhatsApp"} <ArrowUpRight size={16}/></button></form></div></section>}

export function ContactSection(){return <section id="contato" className="section-pad bg-white"><div className="container"><SectionTitle label="FALE CONOSCO" title="Nossa equipe está à disposição" desc="Converse com a Golden-Vac sobre equipamentos e projetos sob medida."/><div className="grid gap-7 lg:grid-cols-2 lg:items-start"><div className="grid gap-3">{site.phones.map(p=><article className="contact-tile" key={p.number}><span className="contact-icon"><Phone size={19}/></span><span className="min-w-0 flex-1"><small>{p.label}</small><a href={`tel:+${p.number}`}><strong>{p.display}</strong></a></span><a className="button button-gold px-3 py-2 text-xs" href={`https://wa.me/${p.number}`} target="_blank" rel="noopener noreferrer" aria-label={`Chamar ${p.label} no WhatsApp`}><MessageCircle size={16}/> WhatsApp</a></article>)}{site.emails.map(email=><a className="contact-tile" key={email.address} href={`mailto:${email.address}`}><span className="contact-icon"><Mail size={19}/></span><span><small>{email.label}</small><strong className="break-all">{email.address}</strong></span></a>)}<div className="grid gap-3 sm:grid-cols-2"><div className="contact-tile"><span className="contact-icon"><MapPin size={19}/></span><span><small>Localização</small><strong>{site.city}</strong></span></div><div className="contact-tile"><span className="contact-icon"><Clock3 size={19}/></span><span><small>Horário de funcionamento</small><strong>{site.hours}</strong></span></div></div></div><div><div className="map-frame"><iframe src={site.mapsEmbedUrl} loading="lazy" title="Localização da Golden-Vac" referrerPolicy="no-referrer-when-downgrade"/></div><a className="button button-gold mt-4" href={site.mapsLink} target="_blank" rel="noopener noreferrer">Como chegar <MapPin size={16}/></a></div></div></div></section>}

export function FinalCta(){return <section className="relative overflow-hidden bg-[#29292c] py-14 text-white"><div className="absolute inset-y-0 left-0 w-1 bg-[#c9a227]"/><div className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><Eyebrow light>SEU PRÓXIMO PROJETO COMEÇA AQUI</Eyebrow><h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Precisa de um equipamento que não pare?</h2></div><a className="button button-gold" href={whatsappUrl()}>Falar com a Golden-Vac no WhatsApp <ArrowUpRight size={16}/></a></div></section>}

export function SiteFooter(){const year=new Date().getFullYear();return <footer className="bg-[#171719] py-12 text-white"><div className="container"><div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 xl:grid-cols-4"><div><Link href="/" className="flex items-center gap-3"><img src={publicPath("/logo-golden-vac.png")} alt="Golden-Vac Equipamentos" width="230" height="48" className="h-[48px] w-[230px] object-contain"/></Link><p className="mt-4 max-w-xs text-sm leading-6 text-white/65">{site.slogan}</p><div className="mt-5 flex gap-3">{site.instagram&&<a className="social-link" aria-label="Instagram Golden-Vac" href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={17}/></a>}</div></div><div><h3 className="footer-heading">Navegação</h3>{nav.map(n=><a className="footer-link" href={`/${n.href}`} key={n.href}>{n.label}</a>)}<Link className="footer-link" href="/politica-de-privacidade/">Política de privacidade</Link><a className="footer-link" href={site.mapsLink} target="_blank" rel="noopener noreferrer">Ver no mapa</a></div><div><h3 className="footer-heading">Fale com a equipe</h3>{site.phones.map(p=><div className="mt-3" key={p.number}><span className="block text-xs font-semibold text-white">{p.label}</span><a className="footer-link mt-1" href={`tel:+${p.number}`}>{p.display}</a><a className="footer-link mt-1 text-[#e3c14d]" href={`https://wa.me/${p.number}`} target="_blank" rel="noopener noreferrer">WhatsApp {p.label}</a></div>)}{site.emails.map(email=><div className="mt-3" key={email.address}><span className="block text-xs font-semibold text-white">{email.label}</span><a className="footer-link mt-1 break-all" href={`mailto:${email.address}`}>{email.address}</a></div>)}</div><div><h3 className="footer-heading">Localização e horário</h3><p className="text-sm leading-6 text-white/75">{site.city}</p><p className="mt-3 text-sm leading-6 text-white/75">{site.hours}</p><p className="mt-5 text-sm leading-6 text-white/55">{site.legalName}<br/>CNPJ {site.cnpj}</p></div></div><div className="flex flex-col gap-2 pt-5 text-xs text-white/50 sm:flex-row sm:justify-between"><p>© {year} {site.legalName} Todos os direitos reservados.</p><p>Construindo um país mais limpo e independente.</p></div></div></footer>}

export function FloatingWhatsApp(){return <a className="floating-button fixed bottom-5 right-5 z-40" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Falar com Carlos pelo WhatsApp"><MessageCircle size={24}/></a>}

export function EquipmentDetails({slug}:{slug:string}){
 const e=equipamentos.find(x=>x.slug===slug);
 if(!e)return null;
 return <main className="pt-20"><section className="bg-[#1c1c1e] py-12 text-white"><div className="container"><Link href="/#equipamentos" className="text-xs text-white/55 hover:text-white">← Equipamentos</Link><div className="mt-8 grid items-center gap-10 lg:grid-cols-2"><div><Eyebrow light>{e.categoria}</Eyebrow><h1 className="display-title mt-3 text-5xl">{e.nome}</h1><p className="mt-4 max-w-xl leading-7 text-white/65">{e.resumo}</p><a className="button button-gold mt-7" href={whatsappUrl(undefined,`Olá! Tenho interesse no ${e.nome}.`)} target="_blank" rel="noreferrer">Solicitar orçamento <ArrowUpRight size={16}/></a></div><div className="aspect-[4/3] overflow-hidden rounded-xl"><Picture src={e.fotos[0]||"/placeholders/equipment.svg"} alt={e.nome} priority sizes="(max-width: 1024px) 100vw, 50vw"/></div></div></div></section>
  {(e.specs.length>0||e.aplicacoes.length>0)&&<section className="section-pad bg-white"><div className="container grid gap-12 lg:grid-cols-2">
   {e.specs.length>0&&<div><Eyebrow>FICHA TÉCNICA</Eyebrow><h2 className="section-title">Especificações</h2><dl className="mt-6 divide-y divide-[#e7e7e3] border-y border-[#e7e7e3]">{e.specs.map(s=><div className="flex justify-between gap-4 py-4 text-sm" key={s.rotulo}><dt className="text-[#69696d]">{s.rotulo}</dt><dd className="font-semibold text-[#29292d]">{s.valor}</dd></div>)}</dl></div>}
   {e.aplicacoes.length>0&&<div><Eyebrow>APLICAÇÕES</Eyebrow><h2 className="section-title">Onde pode ser usado</h2><ul className="mt-6 space-y-3">{e.aplicacoes.map(a=><li key={a} className="flex gap-3 text-sm text-[#55555a]"><Check size={17} color={gold}/>{a}</li>)}</ul></div>}
  </div></section>}
  <section className="section-pad bg-[#f4f4f2]"><div className="container"><div className="rounded-xl bg-white p-6 md:p-8"><p className="font-display text-2xl font-bold">Quer conhecer a configuração ideal?</p><p className="mt-2 text-sm leading-6 text-[#66666b]">Fale diretamente com a equipe da Golden-Vac.</p><a className="button button-dark mt-5" href={whatsappUrl(undefined,`Olá! Tenho interesse no ${e.nome}.`)} target="_blank" rel="noreferrer">Pedir orçamento <ArrowUpRight size={15}/></a></div><div className="mt-12"><SectionTitle label="CONHEÇA TAMBÉM" title="Outros equipamentos"/><div className="grid gap-4 md:grid-cols-3">{equipamentos.filter(x=>x.slug!==slug).map(x=><Link className="rounded-xl border border-[#e8e8e4] bg-white p-5 hover:shadow-md" href={`/equipamentos/${x.slug}/`} key={x.slug}><span className="text-xs uppercase tracking-wider text-[#8a6b12]">{x.categoria}</span><h3 className="mt-2 font-display text-2xl font-bold">{x.nome}</h3><span className="mt-5 inline-block text-sm font-semibold">Ver detalhes →</span></Link>)}</div></div></div></section></main>
}
