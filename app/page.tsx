'use client'
import {useRef,useState} from 'react'
import {Swiper,SwiperSlide} from 'swiper/react'
import type {Swiper as Slider} from 'swiper'
import {EffectFade} from 'swiper/modules'
import {ArrowRight,ArrowLeft,ArrowUpRight,ArrowDown,Menu,X,ArrowUp} from 'lucide-react'
import {motion,useReducedMotion} from 'motion/react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'

gsap.registerPlugin(ScrollTrigger,useGSAP)
const stories=[
 {area:'Education',title:['A brighter future','starts in school'],place:'Udaipur, Rajasthan',short:'Neighbourhood reading circles give children a place to practise after school.',story:'The courtyard library opens at four. Meera spreads a mat beneath the neem tree while her friends choose books from a tin trunk. Today, she has picked a story about a runaway kite. Last summer she listened from the back of the circle. This afternoon she reads the opening line.',end:'A local teacher started the circle when families asked for books children could take home. Now older students pair up with younger readers, and the trunk moves between three courtyards each week.'},
 {area:'Livelihoods',title:['Growing more','on less land'],place:'Wardha, Maharashtra',short:'Women farmers share seeds, compare harvests and sell their produce together.',story:'When the first rains arrived, Savita planted pigeon peas between rows of millet. She had seen the two crops grow side by side on a neighbour’s plot. This season she set aside a strip of her own land to try it.',end:'At the end of every month the women bring notebooks to the village meeting. They compare what they spent on seed and water, decide which varieties to keep and organise a shared trip to market.'},
 {area:'Water',title:['A river and the','lives it sustains'],place:'Wayanad, Kerala',short:'Village water committees restore springs and track the health of local streams.',story:'Before the monsoon, a group of neighbours walks the stream from the valley floor to its source. They mark the places where the bank has slipped and where sediment has blocked the smaller channels.',end:'Their hand-drawn map guides the work that follows. Families plant native grasses to hold the soil. Every month, a volunteer returns to the same bend in the stream to record the water level.'}
]
const links=['About us','Our work','Field stories']
function Brand(){return <a className="brand flex items-center" href="#home"><svg viewBox="0 0 60 60" aria-hidden="true">{Array.from({length:16},(_,i)=><rect key={i} x="27.6" y="1" width="4.8" height="19" rx="2.4" transform={'rotate('+i*22.5+' 30 30)'}/>)}</svg><span>Aangan<small>Foundation</small></span></a>}
export default function Home(){
 const slider=useRef<Slider|null>(null), smooth=useRef<Lenis|null>(null),dialog=useRef<HTMLDialogElement>(null)
 const [active,set]=useState(0),[menu,toggle]=useState(false),[selected,select]=useState(0)
 const reduced=useReducedMotion()
 useGSAP(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const lenis=new Lenis({duration:1.4,smoothWheel:true,wheelMultiplier:1,anchors:true})
  smooth.current=lenis
  const tick=(t:number)=>lenis.raf(t*1000)
  lenis.on('scroll',ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.to('.backdrop',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
  gsap.utils.toArray<HTMLElement>('.reveal').forEach(group=>{
   gsap.from(group.children,{opacity:0,y:42,stagger:.1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:group,start:'top 90%',once:true}})
  })
  gsap.from('.river img',{scale:1.24,ease:'none',scrollTrigger:{trigger:'.river',start:'top bottom',end:'bottom top',scrub:true}})
  return ()=>{gsap.ticker.remove(tick);lenis.destroy();smooth.current=null}
 },[])
 function open(i:number){toggle(false);select(i);dialog.current?.showModal();smooth.current?.stop()}
 const item=stories[selected]
 return <main>
 <section id="home" className="hero relative overflow-hidden text-white">
 <div className="backdrop absolute inset-0">
 <Swiper modules={[EffectFade]} effect="fade" fadeEffect={{crossFade:true}} rewind speed={reduced?0:1200} onSwiper={s=>slider.current=s} onSlideChange={s=>set(s.activeIndex)}>
 {stories.map((s,i)=><SwiperSlide key={s.area}><img fetchPriority={i===0?'high':'auto'} src={'/'+i+'.webp'} alt=""/></SwiperSlide>)}
 </Swiper></div>
 <header className="flex items-center justify-between"><Brand/>
 <nav className={menu?'shown':''}>{links.map((label,i)=><a key={label} href={'#section'+i} onClick={()=>toggle(false)}>{label}</a>)}</nav>
 <button className="outlineBtn flex items-center gap-4" onClick={()=>open(3)}>Get involved <ArrowUpRight size={19}/></button>
 <button className="mobile" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button>
 </header>
 <div className="copy" aria-live="polite">
 <motion.div key={active} initial={reduced?false:{opacity:0,y:26}} animate={{opacity:1,y:0}} transition={{duration:.85,ease:[.2,.7,.2,1]}}>
 <h1>{stories[active].title[0]}<br/>{stories[active].title[1]}<em>.</em></h1>
 <button className="cta" onClick={()=>open(active)}>Read the story <ArrowUpRight size={21}/></button>
 </motion.div></div>
 <div className="controls flex items-center justify-between">
 <div className="flex gap-4 items-center">0{active+1}<div className="track">{stories.map((s,i)=><button key={i} aria-label={'Show '+s.area} aria-pressed={active===i} onClick={()=>slider.current?.slideTo(i)}/>)}</div>03</div>
 <a className="scroll flex gap-2 items-center" href="#section0"><ArrowDown size={17}/> Scroll to explore</a>
 <div className="flex gap-3">{[ArrowLeft,ArrowRight].map((Icon,i)=><button key={i} className="circle" aria-label={i?'Next story':'Previous story'} onClick={()=>i?slider.current?.slideNext():slider.current?.slidePrev()}><Icon strokeWidth={1.5}/></button>)}</div>
 </div></section>
 <section className="intro pad reveal" id="section0"><h2>About us</h2><div><h3>Aangan means courtyard. It’s where we come together.</h3><p>We work alongside families in rural India to help children read, support small farms and protect the water they share. Every project begins with a conversation in the neighbourhood.</p></div></section>
 <section className="pad work" id="section1"><h2>Our work</h2><div className="cards grid md:grid-cols-3 reveal">{stories.map((s,i)=><button key={i} className="text-left" onClick={()=>open(i)}><div className="overflow-hidden"><img src={'/'+i+'.webp'} alt=""/></div><h3 className="flex items-center justify-between">{s.area}<ArrowUpRight/></h3><p>{s.short}</p></button>)}</div></section>
 <section id="section2" className="river overflow-hidden relative text-white"><img src="/2.webp" alt=""/><div className="relative reveal"><h2>Field stories</h2>{stories.map((s,i)=><button className="flex items-center justify-between w-full text-left" key={i} onClick={()=>open(i)}>{s.place}<ArrowUpRight/></button>)}</div></section>
 <footer className="flex flex-wrap justify-between items-center gap-8 text-white"><Brand/><button className="cta" onClick={()=>open(3)}>Get involved <ArrowUpRight/></button><a href="#home" aria-label="Back to top" className="circle"><ArrowUp/></a><small className="w-full">Aangan Foundation is fictional. This demo uses illustrative stories and AI-generated images.</small></footer>
 <dialog ref={dialog} data-lenis-prevent="" onClose={()=>smooth.current?.start()} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} aria-labelledby="title">
 <article><button className="close circle" aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button>
 {item?<><img src={'/'+selected+'.webp'} alt=""/><div><b>{item.area} · {item.place}</b><h3 id="title">{item.title.join(' ')}</h3><p>{item.story}</p><p>{item.end}</p></div></>:<div><h3 id="title">Get involved</h3><p>Explore three ways to help in your own neighbourhood. This fictional foundation doesn’t collect applications or donations.</p>{['Start a reading circle','Organise a seed exchange','Map a local stream'].map((t,i)=><details key={t}><summary>{t}</summary><p>{['Ask your local library about hosting a weekly story hour. Invite families to choose books in the languages they speak at home.','Partner with a growers’ group to bring local gardeners together. Label each seed packet with its variety and planting season.','Join a local watershed group and help record seasonal changes from established public paths.'][i]}</p></details>)}</div>}</article></dialog>
 </main>
}
