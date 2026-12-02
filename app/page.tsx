// "use client";

// import { useState } from "react";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Menu,
//   X,
//   CheckCircle2,
//   Target,
//   TrendingUp,
//   Lightbulb,
//   BarChart3,
//   // Instagram,
//   // Linkedin,
//   // Facebook,
//   Mail,
//   Globe,
//   Palette,
//   Search,
//   Megaphone,
//   Code2,
//   MousePointerClick,
//   ChevronRight,
// } from "lucide-react";

// const navigation = [
//   { label: "Home", href: "#home" },
//   { label: "About", href: "#about" },
//   { label: "Services", href: "#services" },
//   { label: "Projects", href: "#projects" },
//   { label: "Contact", href: "#contact" },
// ];

// const services = [
//   {
//     number: "01",
//     icon: Megaphone,
//     title: "Digital Marketing",
//     description:
//       "Build brand awareness and connect with your ideal audience through data-driven marketing strategies.",
//     tags: ["Social Media", "Campaign Strategy", "Content Marketing"],
//   },
//   {
//     number: "02",
//     icon: Target,
//     title: "Paid Advertising",
//     description:
//       "Turn advertising budgets into measurable business results with targeted, optimized campaigns.",
//     tags: ["Meta Ads", "Google Ads", "Conversion Optimization"],
//   },
//   {
//     number: "03",
//     icon: Search,
//     title: "SEO & Growth",
//     description:
//       "Improve your search visibility, attract qualified traffic, and build sustainable organic growth.",
//     tags: ["Technical SEO", "Keyword Research", "On-page SEO"],
//   },
//   {
//     number: "04",
//     icon: Palette,
//     title: "Brand Identity",
//     description:
//       "Create a consistent and memorable brand identity that makes your business stand out.",
//     tags: ["Brand Strategy", "Creative Design", "Visual Identity"],
//   },
//   {
//     number: "05",
//     icon: Code2,
//     title: "Web Development",
//     description:
//       "Create modern, responsive websites designed to communicate value and convert visitors.",
//     tags: ["Business Websites", "Landing Pages", "UI/UX"],
//   },
//   {
//     number: "06",
//     icon: BarChart3,
//     title: "Analytics & Strategy",
//     description:
//       "Understand what is working, uncover opportunities, and make smarter marketing decisions.",
//     tags: ["GA4", "Performance Reports", "Growth Strategy"],
//   },
// ];

// const projects = [
//   {
//     category: "Brand Strategy & Digital Marketing",
//     title: "Building a stronger digital presence",
//     description:
//       "A strategic approach to improving brand visibility, audience engagement, and digital positioning.",
//     number: "01",
//     className: "bg-[#E9F1FF]",
//     accent: "bg-green-800",
//   },
//   {
//     category: "Web Design & Development",
//     title: "A modern experience that converts",
//     description:
//       "A clean and responsive digital experience focused on usability, credibility, and business growth.",
//     number: "02",
//     className: "bg-[#F2F0FF]",
//     accent: "bg-violet-600",
//   },
//   {
//     category: "Marketing & Performance",
//     title: "Turning insights into opportunities",
//     description:
//       "A performance-focused marketing concept built around audience research and measurable outcomes.",
//     number: "03",
//     className: "bg-[#E9F8F1]",
//     accent: "bg-emerald-600",
//   },
// ];

// const process = [
//   {
//     number: "01",
//     title: "Discover",
//     description:
//       "We understand your business, audience, goals, and current challenges.",
//   },
//   {
//     number: "02",
//     title: "Strategize",
//     description:
//       "We create a tailored roadmap with clear priorities and measurable objectives.",
//   },
//   {
//     number: "03",
//     title: "Execute",
//     description:
//       "We bring the strategy to life through creative work and focused execution.",
//   },
//   {
//     number: "04",
//     title: "Optimize",
//     description:
//       "We analyze performance, refine our approach, and continuously improve.",
//   },
// ];

// const benefits = [
//   "Strategies aligned with your business goals",
//   "Creative solutions backed by data",
//   "Transparent communication and reporting",
//   "A focus on measurable business outcomes",
// ];

// export default function Home() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <main className="overflow-hidden bg-white text-[#101828]">
//       {/* Navigation */}
//       <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
//         <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
//           <a href="#home" className="flex items-center gap-2.5">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-800 text-lg font-bold text-white">
//               ST
//             </div>
//             <div>
//               <p className="text-sm font-bold tracking-tight text-slate-900">
//                 SAYEEDUL ISLAM
//               </p>
//               <p className="text-[10px] font-medium tracking-[0.2em] text-green-800">
//                 DIGITAL GROWTH
//               </p>
//             </div>
//           </a>

//           <nav className="hidden items-center gap-8 md:flex">
//             {navigation.map((item) => (
//               <a
//                 key={item.label}
//                 href={item.href}
//                 className="text-sm font-medium text-slate-600 transition hover:text-green-800"
//               >
//                 {item.label}
//               </a>
//             ))}
//           </nav>

//           <a
//             href="#contact"
//             className="hidden items-center gap-2 rounded-full bg-green-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-900 md:flex"
//           >
//             Let&apos;s Talk <ArrowUpRight size={16} />
//           </a>

//           <button
//             type="button"
//             aria-label={menuOpen ? "Close menu" : "Open menu"}
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="rounded-lg p-2 text-slate-800 hover:bg-slate-100 md:hidden"
//           >
//             {menuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {menuOpen && (
//           <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-lg md:hidden">
//             <nav className="mx-auto flex max-w-7xl flex-col gap-1">
//               {navigation.map((item) => (
//                 <a
//                   key={item.label}
//                   href={item.href}
//                   onClick={() => setMenuOpen(false)}
//                   className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-green-50 hover:text-green-800"
//                 >
//                   {item.label}
//                 </a>
//               ))}
//               <a
//                 href="#contact"
//                 onClick={() => setMenuOpen(false)}
//                 className="mt-2 flex items-center justify-center gap-2 rounded-full bg-green-800 px-5 py-3 text-sm font-semibold text-white"
//               >
//                 Let&apos;s Talk <ArrowUpRight size={16} />
//               </a>
//             </nav>
//           </div>
//         )}
//       </header>

//       {/* Hero */}
//       <section
//         id="home"
//         className="relative isolate scroll-mt-20 overflow-hidden pt-32 sm:pt-40"
//       >
//         <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-125 w-125 rounded-full bg-blue-100/60 blur-[100px]" />
//         <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-indigo-100/50 blur-[90px]" />

//         <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10 lg:pb-32">
//           <div>
//             <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-green-50 px-4 py-2">
//               <span className="h-2 w-2 rounded-full bg-green-800" />
//               <span className="text-xs font-semibold tracking-wide text-green-700">
//                 DIGITAL STRATEGY. CREATIVE EXECUTION.
//               </span>
//             </div>

//             <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[76px]">
//               We Build Brands That{" "}
//               <span className="relative inline-block text-green-800">
//                 Move
//                 <svg
//                   className="absolute -bottom-2 left-0 w-full"
//                   viewBox="0 0 180 12"
//                   fill="none"
//                   aria-hidden="true"
//                 >
//                   <path
//                     d="M3 8C46 2 119 1 176 5"
//                     stroke="#93B4FF"
//                     strokeWidth="5"
//                     strokeLinecap="round"
//                   />
//                 </svg>
//               </span>{" "}
//               Businesses Forward.
//             </h1>

//             <p className="mt-8 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
//               Helping ambitious businesses grow through strategic digital
//               marketing, creative solutions, and technology-driven experiences.
//             </p>

//             <div className="mt-10 flex flex-col gap-4 sm:flex-row">
//               <a
//                 href="#contact"
//                 className="inline-flex items-center justify-center gap-3 rounded-full bg-green-800 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-green-900"
//               >
//                 Start a Project <ArrowRight size={18} />
//               </a>
//               <a
//                 href="#services"
//                 className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-green-200 hover:bg-green-50"
//               >
//                 Explore Services <ArrowUpRight size={17} />
//               </a>
//             </div>

//             <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-slate-100 pt-7">
//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
//                   My approach
//                 </p>
//                 <p className="mt-1 text-sm font-semibold text-slate-800">
//                   Strategy meets creativity
//                 </p>
//               </div>
//               <div className="hidden h-10 w-px bg-slate-200 sm:block" />
//               <div>
//                 <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
//                   My focus
//                 </p>
//                 <p className="mt-1 text-sm font-semibold text-slate-800">
//                   Sustainable business growth
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Hero visual */}
//           <div className="relative mx-auto w-full max-w-125 lg:ml-auto">
//             <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-green-200/80" />
//             <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-blue-100/70 blur-2xl" />

//             <div className="relative rounded-8 border border-slate-200 bg-white p-4 shadow-[0_30px_100px_-35px_rgba(30,64,175,0.28)] sm:p-6">
//               <div className="flex items-center justify-between border-b border-slate-100 pb-5">
//                 <div>
//                   <p className="text-xs font-medium text-slate-400">
//                     GROWTH OVERVIEW
//                   </p>
//                   <p className="mt-1 text-lg font-bold text-slate-900">
//                     Your next chapter
//                   </p>
//                 </div>
//                 <div className="rounded-xl bg-green-50 p-3 text-green-800">
//                   <TrendingUp size={22} />
//                 </div>
//               </div>

//               <div className="mt-6 rounded-2xl bg-slate-50 p-5">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-xs text-slate-400">
//                       A smarter way to grow
//                     </p>
//                     <p className="mt-1 text-2xl font-bold text-slate-900">
//                       Think. Build. Grow.
//                     </p>
//                   </div>
//                   <div className="rounded-full bg-blue-100 p-3 text-green-800">
//                     <Lightbulb size={23} />
//                   </div>
//                 </div>

//                 <div className="mt-7 flex h-36 items-end gap-2">
//                   {[30, 43, 38, 58, 51, 68, 60, 82, 74, 96, 88, 100].map(
//                     (height, index) => (
//                       <div
//                         key={index}
//                         className="flex-1 rounded-t-md bg-linear-to-t from-blue-700 to-blue-400"
//                         style={{ height: `${height}%` }}
//                       />
//                     ),
//                   )}
//                 </div>
//                 <div className="mt-3 flex justify-between text-[10px] font-medium text-slate-400">
//                   <span>STRATEGY</span>
//                   <span>EXECUTION</span>
//                   <span>GROWTH</span>
//                 </div>
//               </div>

//               <div className="mt-4 grid grid-cols-2 gap-4">
//                 <div className="rounded-2xl border border-slate-100 p-4">
//                   <div className="mb-3 w-fit rounded-lg bg-emerald-50 p-2 text-emerald-600">
//                     <Target size={19} />
//                   </div>
//                   <p className="text-sm font-bold text-slate-800">
//                     Right Audience
//                   </p>
//                   <p className="mt-1 text-xs leading-5 text-slate-400">
//                     Reach people who matter.
//                   </p>
//                 </div>
//                 <div className="rounded-2xl border border-slate-100 p-4">
//                   <div className="mb-3 w-fit rounded-lg bg-violet-50 p-2 text-violet-600">
//                     <BarChart3 size={19} />
//                   </div>
//                   <p className="text-sm font-bold text-slate-800">
//                     Real Results
//                   </p>
//                   <p className="mt-1 text-xs leading-5 text-slate-400">
//                     Make every move count.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="absolute -left-7 top-1/3 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:flex">
//               <div className="rounded-xl bg-green-800 p-2.5 text-white">
//                 <MousePointerClick size={20} />
//               </div>
//               <div>
//                 <p className="text-xs font-bold text-slate-800">
//                   Smart Strategy
//                 </p>
//                 <p className="text-[11px] text-slate-400">
//                   Built around your goals
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Value proposition */}
//       <section className="border-y border-slate-100 bg-slate-50/80">
//         <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10">
//           {[
//             {
//               icon: Target,
//               title: "Purpose-Driven",
//               text: "Every strategy starts with your business objectives.",
//             },
//             {
//               icon: Lightbulb,
//               title: "Creative Thinking",
//               text: "Ideas and experiences that make your brand memorable.",
//             },
//             {
//               icon: TrendingUp,
//               title: "Growth-Focused",
//               text: "Continuous improvement through data and insights.",
//             },
//           ].map((item) => (
//             <div key={item.title} className="flex items-start gap-4">
//               <div className="rounded-xl bg-white p-3 text-green-800 shadow-sm ring-1 ring-slate-100">
//                 <item.icon size={22} />
//               </div>
//               <div>
//                 <h3 className="font-bold text-slate-900">{item.title}</h3>
//                 <p className="mt-1 text-sm leading-6 text-slate-500">
//                   {item.text}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* About */}
//       <section id="about" className="scroll-mt-24 py-24 sm:py-28">
//         <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-10">
//           <div className="relative">
//             <div className="relative overflow-hidden rounded-[30px] bg-[#EAF1FF] p-8 sm:p-12">
//               <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-30 border-green-200/50" />
//               <div className="relative flex min-h-82.5 flex-col justify-between">
//                 <div className="flex items-center gap-2 text-sm font-bold tracking-widest text-green-700">
//                   <span className="h-2 w-2 rounded-full bg-green-800" />
//                   THE VISION
//                 </div>
//                 <div>
//                   <p className="max-w-sm text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
//                     Better ideas.
//                     <br />
//                     Stronger brands.
//                     <br />
//                     <span className="text-green-800">Bigger impact.</span>
//                   </p>
//                   <div className="mt-8 h-1.5 w-20 rounded-full bg-green-800" />
//                 </div>
//                 <p className="text-sm font-medium text-slate-500">
//                   Building brands. Driving growth. Creating impact.
//                 </p>
//               </div>
//             </div>
//             <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white px-5 py-4 shadow-xl ring-1 ring-slate-100 sm:-right-6">
//               <p className="text-xs font-medium text-slate-400">
//                 MY COMMITMENT
//               </p>
//               <p className="mt-1 font-bold text-slate-900">
//                 Quality over quantity.
//               </p>
//             </div>
//           </div>

//           <div>
//             <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">
//               About Me
//             </p>
//             <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
//               More than marketing. A partner in your growth.
//             </h2>
//             <p className="mt-6 text-base leading-8 text-slate-500">
//               I&apos;m Sayeedul Islam Talukder. I bring together strategic
//               thinking, digital marketing, creative execution, and technology to
//               help businesses build a stronger presence online.
//             </p>
//             <p className="mt-4 text-base leading-8 text-slate-500">
//               My approach is simple: understand the challenge, create the right
//               strategy, execute with purpose, and measure what matters.
//             </p>

//             <div className="mt-8 space-y-4">
//               {benefits.map((benefit) => (
//                 <div key={benefit} className="flex items-center gap-3">
//                   <CheckCircle2 size={19} className="shrink-0 text-green-800" />
//                   <span className="text-sm font-medium text-slate-700">
//                     {benefit}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <a
//               href="#contact"
//               className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-green-800 transition hover:gap-4"
//             >
//               Let&apos;s work together <ArrowRight size={17} />
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* Services */}
//       <section
//         id="services"
//         className="scroll-mt-24 bg-[#F8FAFC] py-24 sm:py-28"
//       >
//         <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//           <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
//             <div className="max-w-2xl">
//               <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">
//                 What I Do
//               </p>
//               <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
//                 Solutions designed for your next level.
//               </h2>
//             </div>
//             <p className="max-w-sm text-sm leading-7 text-slate-500">
//               A connected set of digital services to help your business attract,
//               engage, and convert the right audience.
//             </p>
//           </div>

//           <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//             {services.map((service) => (
//               <div
//                 key={service.number}
//                 className="group rounded-3xl border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-8"
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="rounded-2xl bg-green-50 p-3.5 text-green-800 transition group-hover:bg-green-800 group-hover:text-white">
//                     <service.icon size={23} />
//                   </div>
//                   <span className="text-xs font-semibold tracking-widest text-slate-300">
//                     {service.number}
//                   </span>
//                 </div>

//                 <h3 className="mt-7 text-xl font-bold text-slate-900">
//                   {service.title}
//                 </h3>
//                 <p className="mt-3 min-h-18 text-sm leading-6 text-slate-500">
//                   {service.description}
//                 </p>

//                 <div className="mt-6 flex flex-wrap gap-2">
//                   {service.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="rounded-full bg-slate-50 px-3 py-1.5 text-[11px] font-medium text-slate-500"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 <a
//                   href="#contact"
//                   className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-green-800"
//                 >
//                   Discuss your project
//                   <ArrowUpRight
//                     size={16}
//                     className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//                   />
//                 </a>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects */}
//       <section id="projects" className="scroll-mt-24 py-24 sm:py-28">
//         <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//           <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
//             <div>
//               <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">
//                 Selected Work
//               </p>
//               <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
//                 Ideas into impact.
//               </h2>
//             </div>
//             <p className="max-w-sm text-sm leading-7 text-slate-500">
//               A glimpse into the kind of digital experiences and growth
//               strategies I aim to create.
//             </p>
//           </div>

//           <div className="mt-14 grid gap-7 lg:grid-cols-3">
//             {projects.map((project) => (
//               <article key={project.number} className="group">
//                 <div
//                   className={`relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-[28px] ${project.className}`}
//                 >
//                   <div className="absolute left-6 top-6 text-xs font-bold tracking-widest text-slate-500/70">
//                     PROJECT / {project.number}
//                   </div>
//                   <div className="relative w-[76%] rounded-2xl bg-white p-5 shadow-xl transition duration-500 group-hover:-translate-y-3 group-hover:rotate-1 sm:p-7">
//                     <div className="flex items-center justify-between">
//                       <div className="flex gap-1.5">
//                         <span className="h-2 w-2 rounded-full bg-red-300" />
//                         <span className="h-2 w-2 rounded-full bg-yellow-300" />
//                         <span className="h-2 w-2 rounded-full bg-green-300" />
//                       </div>
//                       <span className="text-[9px] font-bold tracking-wider text-slate-300">
//                         DIGITAL EXPERIENCE
//                       </span>
//                     </div>
//                     <div className="mt-8 space-y-3">
//                       <div
//                         className={`h-2 w-1/3 rounded-full ${project.accent}`}
//                       />
//                       <div className="h-4 w-4/5 rounded-full bg-slate-200" />
//                       <div className="h-4 w-2/3 rounded-full bg-slate-100" />
//                     </div>
//                     <div className="mt-7 grid grid-cols-3 gap-2">
//                       <div
//                         className={`h-16 rounded-lg ${project.accent} opacity-90`}
//                       />
//                       <div className="h-16 rounded-lg bg-slate-100" />
//                       <div className="h-16 rounded-lg bg-slate-200" />
//                     </div>
//                     <div
//                       className={`mt-5 h-2 w-1/2 rounded-full ${project.accent} opacity-40`}
//                     />
//                   </div>
//                   <div className="absolute bottom-6 right-6 rounded-full bg-white p-3 text-slate-800 shadow-md">
//                     <ArrowUpRight size={20} />
//                   </div>
//                 </div>
//                 <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-green-800">
//                   {project.category}
//                 </p>
//                 <h3 className="mt-2 text-xl font-bold text-slate-900">
//                   {project.title}
//                 </h3>
//                 <p className="mt-3 text-sm leading-6 text-slate-500">
//                   {project.description}
//                 </p>
//               </article>
//             ))}
//           </div>

//           <p className="mt-10 rounded-xl border border-blue-100 bg-green-50/70 px-5 py-4 text-sm leading-6 text-blue-800">
//             Portfolio preview: these are illustrative project concepts, not
//             claims of completed client work. Replace them with real case
//             studies, screenshots, and verified results before publishing.
//           </p>
//         </div>
//       </section>

//       {/* Process */}
//       <section className="bg-[#101828] py-24 text-white sm:py-28">
//         <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//           <div className="max-w-2xl">
//             <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-400">
//               How I Work
//             </p>
//             <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
//               A clear process. A shared vision. Better outcomes.
//             </h2>
//             <p className="mt-6 text-sm leading-7 text-slate-400">
//               Good results don&apos;t happen by accident. Every project follows
//               a structured process built around clarity, collaboration, and
//               continuous improvement.
//             </p>
//           </div>

//           <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
//             {process.map((item, index) => (
//               <div key={item.number} className="relative">
//                 <div className="mb-7 flex items-center justify-between">
//                   <span className="text-4xl font-bold tracking-tight text-green-400">
//                     {item.number}
//                   </span>
//                   {index !== 3 && (
//                     <div className="hidden h-px flex-1 bg-slate-700 lg:ml-7 lg:block" />
//                   )}
//                 </div>
//                 <h3 className="text-xl font-bold">{item.title}</h3>
//                 <p className="mt-3 text-sm leading-7 text-slate-400">
//                   {item.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="bg-slate-50 py-24 sm:py-28">
//         <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//           <div className="mx-auto max-w-2xl text-center">
//             <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">
//               Client Feedback
//             </p>
//             <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
//               Trust is built through results.
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500">
//               Your clients&apos; experiences should speak for your work. Add
//               verified testimonials here as your portfolio grows.
//             </p>
//           </div>

//           <div className="mx-auto mt-12 max-w-3xl rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-800">
//               <Lightbulb size={26} />
//             </div>
//             <p className="mt-6 text-xl font-semibold leading-9 text-slate-800 sm:text-2xl">
//               &quot;The best marketing doesn&apos;t just get attention. It
//               creates meaningful connections and moves businesses forward.&quot;
//             </p>
//             <p className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">
//               My approach to digital growth
//             </p>
//             <p className="mt-3 text-xs text-slate-400">
//               This is a brand statement, not a client testimonial.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section
//         id="contact"
//         className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28"
//       >
//         <div className="absolute inset-0 bg-green-800" />
//         <div className="absolute -right-32 -top-48 h-125 w-125 rounded-full border-20 border-white/10" />
//         <div className="absolute -bottom-52 -left-32 h-112.5 w-112.5 rounded-full border-70 border-white/10" />

//         <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
//           <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
//             Let&apos;s Create Something Great
//           </p>
//           <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
//             Ready to take your business forward?
//           </h2>
//           <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-blue-100">
//             Have a project, a challenge, or an idea? Let&apos;s discuss how the
//             right digital strategy can help your business grow.
//           </p>
//           <a
//             href="mailto:hello@sayeedulislam.com?subject=Let's%20Discuss%20a%20Project"
//             className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-green-700 shadow-xl transition hover:-translate-y-1 hover:bg-green-50"
//           >
//             Let&apos;s Talk About Your Project <ArrowRight size={18} />
//           </a>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-[#0B1220] text-white">
//         <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
//           <div className="grid gap-12 md:grid-cols-[1.4fr_0.7fr_0.9fr]">
//             <div>
//               <a href="#home" className="inline-flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-800 font-bold">
//                   ST
//                 </div>
//                 <div>
//                   <p className="font-bold tracking-wide">
//                     SAYEEDUL ISLAM TALUKDER
//                   </p>
//                   <p className="mt-1 text-[10px] tracking-[0.2em] text-green-400">
//                     DIGITAL GROWTH
//                   </p>
//                 </div>
//               </a>
//               <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
//                 Building brands, driving growth, and creating meaningful digital
//                 experiences for ambitious businesses.
//               </p>
//               <div className="mt-7 flex gap-3">
//                 <a
//                   href="https://www.linkedin.com/"
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="LinkedIn"
//                   className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-blue-500 hover:bg-green-800 hover:text-white"
//                 >
//                   {/* <Linkedin size={17} /> */}
//                 </a>
//                 <a
//                   href="https://www.facebook.com/"
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="Facebook"
//                   className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-blue-500 hover:bg-green-800 hover:text-white"
//                 >
//                   {/* <Facebook size={17} /> */}
//                 </a>
//                 <a
//                   href="https://www.instagram.com/"
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="Instagram"
//                   className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-blue-500 hover:bg-green-800 hover:text-white"
//                 >
//                   {/* <Instagram size={17} /> */}
//                 </a>
//               </div>
//             </div>

//             <div>
//               <h3 className="text-sm font-bold">Explore</h3>
//               <ul className="mt-6 space-y-4">
//                 {navigation.map((item) => (
//                   <li key={item.label}>
//                     <a
//                       href={item.href}
//                       className="text-sm text-slate-400 transition hover:text-white"
//                     >
//                       {item.label}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div>
//               <h3 className="text-sm font-bold">Get in Touch</h3>
//               <div className="mt-6 space-y-5">
//                 <a
//                   href="mailto:hello@sayeedulislam.com"
//                   className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-white"
//                 >
//                   <Mail size={17} className="text-green-400" />
//                   hello@sayeedulislam.com
//                 </a>
//                 <div className="flex items-center gap-3 text-sm text-slate-400">
//                   <Globe size={17} className="text-green-400" />
//                   Available for global projects
//                 </div>
//                 <a
//                   href="#contact"
//                   className="inline-flex items-center gap-2 text-sm font-semibold text-green-400 transition hover:text-blue-300"
//                 >
//                   Start a conversation <ChevronRight size={16} />
//                 </a>
//               </div>
//             </div>
//           </div>

//           <div className="mt-14 flex flex-col justify-between gap-4 border-t border-slate-800 pt-7 text-xs text-slate-500 sm:flex-row">
//             <p>
//               © {new Date().getFullYear()} Sayeedul Islam Talukder. All rights
//               reserved.
//             </p>
//             <p>Building Brands. Driving Growth. Creating Impact.</p>
//           </div>
//         </div>
//       </footer>
//     </main>
//   );
// }

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import ValueProposition from "@/components/sections/ValueProposition";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-[#101828]">
      <Header />

      <Hero />
      <ValueProposition />
      <About />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <Contact />

      <Footer />
    </main>
  );
}
