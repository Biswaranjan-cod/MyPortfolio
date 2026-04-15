import React from "react";

import {

Code,
Database,
Server,
Globe,
Award,
Users,
Sparkles,
User

} from "lucide-react";

import GradientBackground from "./GradientBackground";
import FloatingShapes from "./FloatingShapes";



const About=()=>{

const highlights=[

{

icon:Code,
title:"Clean Code",
description:"Writing maintainable and scalable code."

},

{

icon:Database,
title:"Database Design",
description:"Efficient database architecture."

},

{

icon:Server,
title:"API Development",
description:"RESTful APIs and backend systems."

},

{

icon:Globe,
title:"Web Technologies",
description:"Modern responsive UI practices."

},

{

icon:Award,
title:"Best Practices",
description:"Following industry standards."

},

{

icon:Users,
title:"Team Player",
description:"Collaborative development workflow."

}

];



return(

<section

id="about"

className="relative

py-24

bg-slate-800/50

overflow-hidden

text-white">


<GradientBackground/>

<FloatingShapes/>



<div className="relative z-10

max-w-7xl

mx-auto

px-6">


{/* ===== Heading ===== */}

<div className="text-center mb-20">

<div className="flex justify-center items-center gap-3 mb-6">

<Sparkles

className="text-blue-400 animate-pulse"/>



<h2

className="text-4xl md:text-5xl font-black">

About

<span

className="ml-3

bg-gradient-to-r

from-blue-400

to-purple-500

bg-clip-text

text-transparent">

Me

</span>

</h2>



<User

className="text-purple-400 animate-pulse"

style={{animationDelay:"1s"}}

/>

</div>



<p

className="max-w-3xl mx-auto

text-gray-300

text-lg">

I'm a passionate MERN stack developer

creating scalable and user-friendly web

applications using modern technologies.

</p>

</div>



{/* ===== Layout ===== */}

<div className="grid lg:grid-cols-2 gap-14 items-center">


{/* LEFT SIDE */}

<div className="space-y-7">

<h3

className="text-3xl font-bold">

My Journey 🚀

</h3>



<p className="text-gray-300 leading-relaxed">

I specialize in MongoDB, Express.js,

React and Node.js to build powerful

full-stack web applications.

</p>



<p className="text-gray-300 leading-relaxed">

I stay updated with modern technologies

and believe in writing clean,

maintainable and scalable code.

</p>



<p className="text-gray-300 leading-relaxed">

Outside coding, I explore new tools,

contribute ideas and share knowledge

with developer communities.

</p>



{/* Tags */}

<div className="flex flex-wrap gap-4">

<Tag text="Full Stack Developer"/>

<Tag text="MERN Stack"/>

<Tag text="JavaScript Expert"/>

</div>

</div>



{/* ===== RIGHT SIDE CARDS ===== */}

<div className="grid sm:grid-cols-2 gap-7">

{highlights.map((item,index)=>{

const Icon=item.icon;

return(

<div

key={index}

className="group

bg-gray-900/40

backdrop-blur-lg

border border-gray-700

rounded-2xl

p-7

hover:border-blue-500/60

hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]

hover:-translate-y-2

transition duration-500">


<div

className="inline-flex

p-4

mb-5

rounded-xl

bg-gradient-to-r

from-blue-500

to-purple-600

group-hover:scale-110

transition">

<Icon size={26}/>

</div>



<h4

className="font-semibold

text-lg mb-2">

{item.title}

</h4>



<p className="text-gray-400">

{item.description}

</p>

</div>

);

})}

</div>

</div>

</div>

</section>

);

};




// TAG

const Tag=({text})=>(

<span

className="px-5 py-2

rounded-full

text-sm

font-medium

bg-blue-500/20

text-blue-300

border border-blue-400/30

hover:bg-purple-500/20

hover:text-purple-300

hover:shadow-[0_0_15px_rgba(168,85,247,0.6)]

transition">

{text}

</span>

);



export default About;