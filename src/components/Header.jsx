import React, { useState, useEffect } from "react";

import {

Menu,
X,
Home,
User,
Code,
Briefcase,
Mail

} from "lucide-react";



const Header=()=>{

const[isMenuOpen,setIsMenuOpen]=useState(false);

const[scrolled,setScrolled]=useState(false);



useEffect(()=>{

const handleScroll=()=>{

setScrolled(window.scrollY>40);

};

window.addEventListener("scroll",handleScroll);

return()=>window.removeEventListener("scroll",handleScroll);

},[]);



// NAV ITEMS

const navItems=[

{name:"Home",href:"#home",icon:Home},

{name:"About",href:"#about",icon:User},

{name:"Internships",href:"#internships",icon:Briefcase},

{name:"Skills",href:"#skills",icon:Code},

{name:"Projects",href:"#projects",icon:Briefcase},

{name:"Contact",href:"#contact",icon:Mail}

];



return(

<header

className={`fixed

top-0

w-full

z-50

transition-all

duration-500

${

scrolled

?

"bg-slate-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg"

:

"bg-transparent"

}`}>



<div

className="max-w-7xl

mx-auto

px-6">


<div

className="flex

justify-between

items-center

py-4">


{/* ===== LOGO ===== */}

<a

href="#home"

className="group">

<h1

className="font-black

text-lg md:text-xl

bg-gradient-to-r

from-indigo-400

via-purple-500

to-pink-500

bg-clip-text

text-transparent

group-hover:scale-105

transition

duration-300">

Biswaranjan

</h1>

</a>



{/* ===== DESKTOP NAV ===== */}

<nav

className="hidden md:flex

items-center

gap-6">


{navItems.map((item,index)=>{

const Icon=item.icon;

return(

<a

key={index}

href={item.href}

className="group

flex

items-center

gap-2

text-gray-300

hover:text-white

relative

transition">


<Icon

size={18}

className="group-hover:-translate-y-1

transition"/>



<span

className="font-medium">

{item.name}

</span>



{/* Glow underline */}

<span

className="absolute

bottom-[-6px]

left-0

w-0

h-[2px]

bg-gradient-to-r

from-indigo-400

to-purple-500

group-hover:w-full

transition-all

duration-300"/>

</a>

);

})}

</nav>



{/* ===== MOBILE BUTTON ===== */}

<button

onClick={()=>setIsMenuOpen(!isMenuOpen)}

className="md:hidden

p-2

rounded-lg

hover:bg-white/10

transition">

{

isMenuOpen

?

<X size={24}/>

:

<Menu size={24}/>

}

</button>



</div>

</div>



{/* ===== MOBILE MENU ===== */}

<div

className={`

md:hidden

absolute

top-full

left-0

w-full

transition-all

duration-500

overflow-hidden

${

isMenuOpen

?

"max-h-[500px] opacity-100"

:

"max-h-0 opacity-0"

}`}>



<div

className="bg-slate-900/95

backdrop-blur-xl

border-t

border-white/10">



<nav

className="flex

flex-col

py-5">


{navItems.map((item,index)=>{

const Icon=item.icon;

return(

<a

key={index}

href={item.href}

onClick={()=>setIsMenuOpen(false)}

className="flex

items-center

gap-4

px-6

py-4

text-gray-300

hover:text-white

hover:bg-white/5

transition">


<Icon size={20}/>

{item.name}

</a>

);

})}

</nav>

</div>

</div>

</header>

);

};



export default Header;