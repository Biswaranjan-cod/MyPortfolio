import React, { useRef } from "react";

import { Mail, Download } from "lucide-react";

import AnimatedBackground from "./AnimatedBackground";
import TypewriterEffect from "./TypewriterEffect";



const Hero = () => {

const btn1 = useRef(null);
const btn2 = useRef(null);


// ===== Magnetic Button =====

const moveBtn=(ref,e)=>{

const rect=ref.current.getBoundingClientRect();

const x=e.clientX-rect.left-rect.width/2;

const y=e.clientY-rect.top-rect.height/2;

ref.current.style.transform=

`translate(${x*0.25}px , ${y*0.25}px)`;

};

const resetBtn=(ref)=>{

ref.current.style.transform="translate(0,0)";

};



return(

<section

id="home"

className="relative

min-h-screen

flex items-center justify-center

overflow-hidden

bg-black

text-white">


{/* Animated Background */}

<AnimatedBackground/>



<div className="relative z-10

max-w-7xl

mx-auto

px-6

text-center">


<div className="flex flex-col items-center gap-10">


{/* ===== PROFILE IMAGE ===== */}

<div

className="relative group">

<div

className="absolute inset-0

rounded-full

bg-gradient-to-r

from-indigo-500

via-purple-600

to-pink-600

blur-2xl

opacity-60

animate-pulse"></div>



<div

className="relative

w-44 h-44 md:w-60 md:h-60 lg:w-72 lg:h-72

rounded-full

overflow-hidden

border-[4px]

border-white/20

transition duration-500

group-hover:scale-105

group-hover:rotate-2

shadow-[0_0_50px_rgba(168,85,247,0.6)]">


<img

src="./passport photo copy.jpg"

alt="Biswaranjan"

className="w-full h-full object-cover"

/>

</div>



{/* Online Dot */}

<div

className="absolute

bottom-3 right-3

w-6 h-6

bg-emerald-400

rounded-full

border-4 border-black

animate-pulse">

</div>

</div>



{/* ===== TEXT CONTENT ===== */}

<div className="space-y-5 max-w-4xl">


<h1

className="text-4xl md:text-6xl

font-black

tracking-wide">

Hi I'm{" "}

<span

className="bg-gradient-to-r

from-indigo-400

via-purple-400

to-pink-500

bg-clip-text

text-transparent

drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">

Biswaranjan Sahoo

</span>

</h1>



<h2

className="text-xl md:text-3xl

font-semibold

text-gray-300

flex justify-center">

<TypewriterEffect/>

</h2>



<p

className="text-gray-400

text-lg

leading-relaxed">

Passionate MERN Stack Developer building scalable,

high-performance web applications using modern

technologies and clean architecture.

</p>

</div>



{/* ===== BUTTONS ===== */}

<div className="flex flex-col sm:flex-row gap-6">


{/* Contact */}

<a

href="#contact"

ref={btn1}

onMouseMove={(e)=>moveBtn(btn1,e)}

onMouseLeave={()=>resetBtn(btn1)}

className="group

flex items-center gap-3

px-8 py-4

rounded-full

font-bold

bg-gradient-to-r

from-indigo-500

via-purple-600

to-pink-600

hover:shadow-[0_0_40px_rgba(168,85,247,0.9)]

transition duration-300">


<Mail

className="group-hover:translate-x-1 transition"/>

Get In Touch

</a>



{/* CV */}

<a

href="/Biswaranjan_Sahoo_CV.pdf"

download

ref={btn2}

onMouseMove={(e)=>moveBtn(btn2,e)}

onMouseLeave={()=>resetBtn(btn2)}

className="group

flex items-center gap-3

px-8 py-4

rounded-full

border border-white/20

hover:bg-white/10

hover:border-white

transition duration-300">


<Download

className="group-hover:-translate-y-1 transition"/>

Download CV

</a>

</div>



</div>

</div>

</section>

);

};



export default Hero;