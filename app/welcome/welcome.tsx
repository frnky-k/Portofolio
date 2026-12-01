import { IoIosArrowDown, IoMdReturnRight } from "react-icons/io";
import { BsGithub } from "react-icons/bs";
import { FaStackOverflow } from "react-icons/fa";
import { SiKaggle } from "react-icons/si";
import { CiLink } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

import { useRef, useState, useEffect } from "react";

 const Project = [
    {
      id: "card_1",
      title: "MonTrack - Expenses Tracker",
      description: "Simple money tracker synced via Telegram. MonTrack lets you log income and expenses by sending a short message to a Telegram bot, then view and manage your transactions on a web dashboard.",
      image:"/MonTrack.png",
      link:"https://mon-track.vercel.app/"
    },
    {
      id: "card_2",
      title: "BFCxK - Clothing Brand Demo",
      description: "A full-stack demo e-commerce site for a fictional premium clothing brand. It features is Product browsing with a variant system (size, color, etc.), Account registration and login, Address management [in progress], Order creation flow [in progress]",
      image:"/bfcxk.png",
      link:"https://github.com/frnky-k/WeatherWeb"

    },
    {
      id: "card_3",
      title: "Weatherweb",
      description: "A simple weather widget built with React and Vite. It's a personal project to practice fetching and displaying data from a public API.",
      image:"/weather.png",
      link:"https://github.com/frnky-k/BFCxK---Clothing-Brand-Demo"
    }
  ];
  
  const stack_postition = [
    {x:0, y:64, scale:1, z:40},
    {x:0, y:32, scale:0.97, z:30},
    {x:0, y:0, scale:0.94, z:10},
  ];

export function Mypage(){
  const toHome = useRef<HTMLElement>(null);
  const toAbout = useRef<HTMLElement>(null);
  const toPortofolio = useRef<HTMLElement>(null);
  const toContact = useRef<HTMLElement>(null);
  const arrow_1 = useRef<HTMLElement>(null);
  const arrow_2 = useRef<HTMLElement>(null);
  const [isHome, setIsHome] = useState(true);
  const [isAbout, setIsAbout] = useState(false);
  const [isPortofolio, setIsportofolio] = useState(false);
  const [isContact, setIsContact] = useState(false);

  const [order, setOrder] = useState([2, 1, 0]);
  const [direction, setIsDirection] = useState<"next" | "prev" | null>(null);
  const cardRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if(!direction) return;

    const animation: Animation[] = [];
    const total = order.length;

    order.forEach((projectIndex, slideIndex) => {
      const el = cardRef.current[projectIndex];
      if (!el) return;

      const current = stack_postition[slideIndex];

      if (direction == 'next'){
        const nextSlide = (slideIndex - 1 + total) % total;
        const target = stack_postition[nextSlide]

        if (slideIndex === 0){
          animation.push(
            el.animate(
              [
                {transform: `translate(${current.x}px, ${current.y}px) scale(${current.scale})`, zIndex: 40, offset: 0},
                {transform: `translate(220px, ${current.y}px) scale(1.02) rotate(4deg)`, zIndex: 40, offset: 0.45},
                {transform: `translate(220px, ${target.y}px) scale(0.96) rotate(4deg)`, zIndex: 5, offset: 0.5},
                {transform: `translate(${target.x}px, ${target.y}px) scale(${target.scale})`, zIndex: 5, offset: 1},
              ],
              {duration:600, easing:'cubic-bezier(0.25, 1, 0.5, 1)', fill:'forwards'}
            )
          );
        }
        else{
          animation.push(
            el.animate(
              [
                {transform:`translate(${current.x}px, ${current.y}px) scale(${current.scale})`, zIndex: current.z},
                {transform:`translate(${target.x}px, ${target.y}px) scale(${target.scale})`, zIndex: target.z},
              ],
              {duration:600, easing:'cubic-bezier(0.25, 1, 0.5, 1)', fill:'forwards'}
            )
          );
        }
      }
      else if(direction == 'prev'){
        const prevSlide = (slideIndex + 1) % total;
        const target = stack_postition[prevSlide];

        if(slideIndex === total - 1){
          animation.push(
            el.animate(
              [
                {transform: `translate(${current.x}px, ${current.y}px) scale(${current.scale})`, zIndex: 5, offset: 0},
                {transform: `translate(-220px, ${current.y}px) scale(${current.scale}) rotate(4deg)`, zIndex: 5, offset: 0.45},
                {transform: `translate(-220px, ${target.y}px) scale(${target.scale}) rotate(4deg)`, zIndex: 40, offset: 0.5},
                {transform: `translate(${target.x}px, ${target.y}px) scale(${target.scale})`, zIndex: 40, offset: 1},
              ],
              {duration:600, easing:'cubic-bezier(0.25, 1, 0.5, 1)', fill:'forwards'}
            )
          );
        }
        else{
          animation.push(
            el.animate([
              {transform: `translate(${current.x}px, ${current.y}px) scale(${current.scale})`, zIndex: current.z, offset: 0},
              {transform: `translate(${target.x}px, ${target.y}px) scale(${target.scale})`, zIndex: target.z, offset: 1}
            ],
            {duration:600, easing:'cubic-bezier(0.25,1,0.5, 1)', fill:'forwards'}
            )
          )
        }
      }
    });
    Promise.all(animation.map((a)=>a.finished)).then(()=>{
      animation.forEach((a)=> a.cancel());
      setOrder((prev)=>
      direction === 'next' ? [...prev.slice(1), prev[0]] : [prev[prev.length - 1], ...prev.slice(0, -1)]);
      setIsDirection(null);
    });

    return() => animation.forEach((a)=>a.cancel());

  },[direction, order])

  
  const scrolltohome = () =>{
    setIsHome(true);
    setIsAbout(false);
    setIsportofolio(false);
    setIsContact(false);
    toHome.current?.scrollIntoView({behavior:"smooth"})
  }
  const scrolltoabout = ()=>{
    setIsHome(false);
    setIsAbout(true);
    setIsportofolio(false);
    setIsContact(false);
    toAbout.current?.scrollIntoView({behavior:"smooth",})
  }
  const scrolltoporto = () => {
    setIsHome(false);
    setIsAbout(false);
    setIsportofolio(true);
    setIsContact(false);
    toPortofolio.current?.scrollIntoView({behavior:"smooth"})
  }

  const scrolltocontact = () => {
    setIsHome(false);
    setIsAbout(false);
    setIsportofolio(false);
    setIsContact(true);
    toContact.current?.scrollIntoView({behavior:"smooth"})
  }
    useEffect(() => {
      const el = arrow_1.current;
      if (!el) return;
      if (isHome) {
      const animation = el.animate(
        [
          {opacity: 0},
          {opacity: 1},
          {opacity: 0},
        ],
        {
          duration:1000,
          iterations:Infinity,
          easing:'ease-in-out'
        }
      );

      return ()=> animation.cancel();
    }
    },[])
  
    useEffect(() => {
      const el = arrow_2.current;
      if (!el) return;
      
      if (isHome) {
      const animation = el.animate(
        [
          {opacity: 1},
          {opacity: 0},
          {opacity: 1},
        ],
        {
          duration:1000,
          iterations:Infinity,
          easing:'ease-in-out'
        }
      );

      return ()=> animation.cancel();
    }
    },[])
  
  function openGmail({to, subject, body}: {to:string, subject:string, body:string}){
    const params = new URLSearchParams({
      view:'cm',
      fs:'1',
      to,
      su: subject,
      body,
    });

    const gmailUrl = `https://mail.google.com?${params.toString()}`;
    window.open(gmailUrl, "_blank", "noopener noreferrer");
  }


  
  
 return (
  <>
  <div className="mx-15">
    <nav className="flex flex-row justify-between py-5 text-white sticky top-0 z-50">
      <h1 className="font-bold">Frangky Kusuma</h1>
      <ul className="flex flex-row gap-10 cursor-pointer">
        <li onClick={scrolltohome}>Home</li>
        <li onClick={scrolltoabout}>About</li>
        <li onClick={scrolltoporto}>Project</li>
        <li onClick={scrolltocontact}>Contact</li>
      </ul>
    </nav>
    <section ref={toHome} onClick={scrolltoabout} className="cursor-pointer scroll-mt-20"  id="home">
      <div className={`flex flex-col min-h-screen  items-center justify-center text-center transition-all duration-700 ease-out ${isHome ? "translate-y-0 opacity-100":"-translate-y-6 opacity-100"}`}>
        <p className="text-[var(--text-grey)] font-mono">Hello! I'm</p>
        <h1 className="text-white text-8xl ">Frangky Kusuma</h1>
        <div className="py-15 text-white">
          <span id="arrow_1" ref={arrow_1}><IoIosArrowDown /></span>
          <span id="arrow_2" ref={arrow_2}><IoIosArrowDown /></span>
        </div>
      </div>
    </section>

    <section ref={toAbout} className="text-white text-center py-40" id="about">
      <div className={`grid grid-cols-2 transition-all duration-700 ease-out ${isAbout ? "translate-y-0 opacity-100": "translate-y-10"}`}>
        <div className="mx-auto w-[340px] h-[340px] relative">
          <div className="-rotate-10 top-4 left-10 absolute rounded-xl w-50 h-80 bg-[#1a1a1a]" id="box-1"></div>
          <div className="absolute top-10 rounded-xl left-25 w-50 h-70 rotate-15 top-10 right-55 bg-[#333333]" id="box-2"></div>
          <img src="/profile-enhance.png" alt="profile" className="absolute bottom-0 inset-x-0 mx-auto w-82 max-w-none h-auto object-contain z-10" id="profile"/>
        </div>

        <div className="flex flex-col items-start justify-start gap-10">
          <h1 className="text-7xl">About Me</h1>
          <div className="text-start flex flex-col items-start justify-start gap-4">
            <p className="text-[var(--text-grey)]">        
            Mahasiswa sistem informasi dengan minat kuat dibidang pemrograman. Memiliki pengalaman full-stack melalui pengembangan proyek mandiri dengan menggunakan React,  Next.js, FastAPI, dan PostgreSQL
          </p>
            <a href="#" download='#'>
              <button className=" px-10 py-2 bg-[#333333] rounded-md font-bold cursor-pointer">Download CV</button>
            </a>
            <div className="flex flex-col items-start gap-0">
              <p>For business inquries please send email to </p>
              <p className="text-[#009DFF] underline cursor-pointer" onClick={() => openGmail({to:"frangkykusuma08@gmail.com", subject:"", body:""})}>@frangkykusuma08@gmail.com</p>
            </div>
            <div className="flex flex-row gap-10 ">
              <a href="https://github.com/frnky-k" target="_blank" rel="noopener noreferrer"><BsGithub className="w-8 h-8 cursor-pointer"/></a>
              <a href="hhttps://www.linkedin.com/in/frangky-kusuma-448676404/" target="_blank" rel="noopener noreferrer"><FaLinkedin className="w-8 h-8 cursor-pointer" /></a> 
              <a href="https://www.kaggle.com/" target="_blank" rel="noopener noreferrer"><SiKaggle className="w-8 h-8 cursor-pointer" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section ref={toPortofolio} id="portofolio">
      <div className={`grid grid-cols-2 text-white items-center py-35 transition-all duration-700 ease-out ${isPortofolio ? "-translate-y-10 opacity-100": "translate-y-0" }`}>
      <p className="text-7xl font-bold text-center">Project</p>
      <div className="relative px-10">
        <IoIosArrowDown onClick={()=> !direction && setIsDirection('next')} className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rotate-270 cursor-pointer" id="slide_prev"/>
        <IoIosArrowDown onClick={()=> !direction && setIsDirection('prev')}className="absolute left-2 top-1/2 -translate-y-1/2 w-5 h-5 rotate-90 cursor-pointer" id="slide_next"/>





        <div className="relative w-150 h-125">
          {Project.map((project, index) => {
            const slotIndex = order.indexOf(index);
            const slot = stack_postition[slotIndex];

            return (
              <div
              key={project.id}
              id={project.id}
              ref={(el)=> {cardRef.current[index] = el}}
              style={{
                transform:`translate(${slot.x}px, ${slot.y}px) scale(${slot.scale})`, zIndex:slot.z
              }} className="absolute top-0 left-0 z-10 flex flex-col items-start justify-start text-start gap-5 p-5 bg-[#1a1a1a] w-150 min-h-135 rounded-xl">
                <div className="bg-[#fcba03] w-full h-80 shrink-0 rounded-md overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover"/>
                </div>
                <div className="py-2">
                  <p className="text-4xl py-2">{project.title}</p>
                  <p className="text-sm text-[var(--text-grey)]">{project.description}</p>
                </div>
                <a href={project.link}>
                <button className="rounded-md w-40 h-10 text-start px-6 relative bg-[#333333] cursor-pointer">
                  <p>Learn More</p>
                  <CiLink className="absolute inset-0 left-28 w-7 h-10" />  
                </button>
                </a>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>

    <footer ref={toContact} id="contact" className="">
      <div className={`grid grid-rows-2 gap-5 py-20 translate-all duration-700 ease-out ${isContact? "translate-y-0":"translate-y-10"}`}>
      <div className="flex flex-row items-center justify-center gap-5 text-white">
        <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer"><FaFacebook className="w-10 h-10 cursor-pointer"/></a>
        <a href="https://www.instagram.com/frangkykusuma25/" target="_blank" rel="noopener noreferrer"><FaInstagram className="w-10 h-10 cursor-pointer"/></a>
        <a href="https://x.com/?lang=en" target="_blank" rel="noopener noreferrer"><FaXTwitter className="w-10 h-10 cursor-pointer"/></a>
      </div>
      <div className="flex flex-col items-center text-center justify-center text-white gap-3">
        <p className="font-bold text-2xl">Contact Me</p>
        <p className="text-md cursor-pointer" onClick={()=>openGmail({to:"frangkykusuma08@gmail.com", subject:"", body:""})}>frangkykusuma08@gmail.com</p>
        <p className="text-md">+62 812-1239-6774</p>
      </div>
      </div>
    </footer>

  </div>
  </>
  ) 
}
 


