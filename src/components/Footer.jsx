import React from "react";
import { Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {

const quickLinks =[

{ name:"Home", href:"#home"},

{ name:"About", href:"#about"},

{ name:"Skills", href:"#skills"},

{ name:"Projects", href:"#projects"},

{ name:"Contact", href:"#contact"}

];

const socialLinks =[

{

icon:Github,

url:"https://github.com/Biswaranjan-cod"

},

{

icon:Linkedin,

url:"https://www.linkedin.com/in/biswaranjan-sahoo-69b319335/"

},

{

icon:Mail,

url:"mailto:sbiswaranjan914@gmail.com"

}

];

return(

<footer className="bg-slate-900 border-t border-slate-800">

<div className="max-w-7xl mx-auto px-6 py-14">

<div className="grid md:grid-cols-3 gap-12">


{/* BRAND SECTION */}

<div className="space-y-5">

{/* STRONG HEADER STYLE NAME */}

<h2
className="
text-3xl md:text-4xl
font-extrabold
tracking-wider

bg-gradient-to-r
from-orange-400
via-red-500
to-pink-600

bg-clip-text
text-transparent

drop-shadow-[0_0_12px_rgba(255,100,120,0.9)]

hover:drop-shadow-[0_0_20px_rgba(255,80,120,1)]

transition duration-300
"

>

Biswaranjan

</h2>


<p className="text-gray-200 font-semibold leading-relaxed text-sm">

MERN Stack Developer passionate about building scalable,
modern and user-friendly web applications with clean code practices.

</p>


{/* SOCIAL ICONS */}

<div className="flex gap-4 pt-2">

{socialLinks.map((item,index)=>{

const Icon=item.icon;

return(

<a

key={index}

href={item.url}

target="_blank"

rel="noreferrer"

className="

p-3

rounded-xl

bg-slate-800

border border-slate-700

hover:border-pink-500

hover:-translate-y-1

transition duration-300

hover:shadow-[0_0_18px_rgba(244,63,94,0.7)]

"

>

<Icon

size={20}

className="text-gray-200 hover:text-white"

/>

</a>

);

})}

</div>

</div>



{/* QUICK LINKS */}

<div>

<h3 className="text-xl font-bold text-white mb-6">

Quick Links

</h3>

<ul className="space-y-4">

{quickLinks.map((link,index)=>(

<li key={index}>

<a

href={link.href}

className="

text-gray-200

font-semibold

hover:text-white

transition duration-200

relative group

"

>

{link.name}

<span

className="

absolute left-0 -bottom-1

w-0 h-[2px]

bg-gradient-to-r

from-orange-400

to-pink-600

group-hover:w-full

transition-all duration-300

"

></span>

</a>

</li>

))}

</ul>

</div>



{/* CONTACT SECTION */}

<div>

<h3 className="text-xl font-bold text-white mb-6">

Get In Touch

</h3>

<div className="space-y-4 text-gray-200 font-semibold text-sm">

<p className="flex gap-2 items-center">

<Mail size={18}/> sbiswaranjan914@gmail.com

</p>

<p>

📱 +91 8480676554

</p>

<p>

📍 Bhubaneswar, Odisha, India

</p>

</div>

<p className="text-gray-400 text-xs mt-6">

Available for freelance & full-time opportunities.

</p>

</div>

</div>



{/* BOTTOM SECTION */}

<div className="border-t border-slate-800 mt-12 pt-6 text-center">

<p className="flex justify-center items-center gap-2 text-gray-300 font-semibold text-sm">

© 2026 Biswaranjan Sahoo — Made with

<Heart

size={16}

className="text-red-500 animate-pulse"

/>

React

</p>

</div>

</div>

</footer>

);

};

export default Footer;