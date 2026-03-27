import Image from "next/image";
import { ArrowUpRight, Github, Globe2 } from "lucide-react";

import {
  SiTypescript,
  SiPython,
  SiPostgresql,
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiTailwindcss,
  SiReactivex,
  SiNodedotjs,
  SiFlask,
  SiSwagger,
  SiAmazonwebservices,
  SiGooglecloud,
  SiDocker,
  SiGit,
  SiTensorflow,
  SiHuggingface,
  SiLangchain,
  SiFirebase,
} from "react-icons/si";
import { FaJava, FaCode, FaServer, FaCloud, FaBrain, FaDatabase } from "react-icons/fa";

import { Badge } from "@/components/ui/badge"

type FeaturedProject = {
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  accent: string;
  tags: string[];
  liveUrl: string;
  repoLinks: { label: string; href: string }[];
};

const featuredProjects = [
  {
    title: "PlateMate",
    summary:
      "AI-powered culinary assistant that identifies food from photos, lists likely ingredients, and suggests healthier alternatives using a RAG pipeline — food image classification via HuggingFace, ingredient generation via Google Gemini, and grounded recommendations retrieved from a ChromaDB vector database.",
    image: "/projects/platemate.png",
    imageAlt: "Screenshot of the PlateMate food analysis interface",
    imageWidth: 812,
    imageHeight: 858,
    accent: "🍽️",
    tags: ["Python", "FastAPI", "Streamlit", "Docker", "RAG", "ChromaDB", "HuggingFace", "Google Gemini"],
    liveUrl: "https://huggingface.co/spaces/LuckyHappyFish/Platemate-Refresh",
    repoLinks: [
      { label: "GitHub", href: "https://github.com/Colin0224/Liberator" },
    ],
  },
  {
    title: "Simple Chat App",
    summary:
      "Real-time room chat experience with quick room creation, shareable codes, and Socket.IO-powered messaging across a React frontend and TypeScript backend.",
    image: "/projects/simple-chat-app.png",
    imageAlt: "Screenshot of the Simple Chat App room entry interface",
    imageWidth: 384,
    imageHeight: 600,
    accent: "💬",
    tags: ["React", "TypeScript", "Socket.IO", "Express"],
    liveUrl: "https://chat.luckyhappyfish.com/",
    repoLinks: [
      { label: "Frontend", href: "https://github.com/Colin0224/chatFrontend" },
      { label: "Backend", href: "https://github.com/Colin0224/Chat-Backend" },
    ],
  },
  {
    title: "Chess Versus Snake",
    summary:
      "Experimental browser game that blends classic chess positioning with snake movement into a playful one-screen strategy challenge that is instantly understandable.",
    image: "/projects/chess-versus-snake.png",
    imageAlt: "Screenshot of the Chess Versus Snake game board",
    imageWidth: 560,
    imageHeight: 611,
    accent: "🐍",
    tags: ["React", "TypeScript", "Vite", "chess.js"],
    liveUrl: "https://chess.luckyhappyfish.com/",
    repoLinks: [
      { label: "GitHub", href: "https://github.com/Colin0224/Snake-Versus-Chess" },
    ],
  },
] satisfies FeaturedProject[];

export default function Home() {
  return (
    <main className="-mt-16">
      <section id="hero" className="w-[100vw] relative left-1/2 -translate-x-1/2 overflow-hidden">
        {/* Introduction Section */}
        <Image
          src="/AI_GEN_COLIN.jpeg"
          alt="Portrait of Colin"
          className="w-full max-w-4xl mx-auto h-auto"
          width={7104}
          height={2368}
          quality={75}
        />
        <div className="absolute inset-0  flex flex-col items-center justify-center pt-34 pr-70">
          <h1 className="title">Software Engineer</h1>

          <h2 className="subtitle">Personal Portfolio</h2>
        </div>

      </section>
      <section id="About" className="flex flex-col gap-6 bg-[#2D323F] py-12 lg:flex-row lg:gap-0">
        {/*About / Skills Section*/}
        <div className="w-full px-5 sm:p-8 lg:w-1/2">
          <h2 className="text-3xl mb-6 text-white font-sans tracking-tight font-light">Hi, I&apos;m Colin </h2>
          <p className="text-gray-300 leading-relaxed text-base font-sans mb-4">
            I am a Software Engineer, with a year of Full Stack Development experience;
            I build full-stack web applications that are fast, secure, and easy to use.
          </p>
          <p className="text-gray-300 leading-relaxed text-base font-sans mb-4">
            My focus is on the JavaScript ecosystem (React, Angular, TypeScript). Over the last year, I&apos;ve handled everything from front-end UI components to back-end database optimizations at companies like ClassLink and Unadat.
          </p>
          <p className="text-gray-300 leading-relaxed text-base font-sans">
            I graduated from Queens College (CUNY) in three years and I am currently looking for my next Engineering role in the Greater NYC area.
          </p>
        </div>
        <div className="w-full px-5 sm:p-8 lg:w-1/2">
          {/* Skills Header */}
          <h2 className="text-3xl mb-6 text-white font-sans tracking-tight font-light">Skills</h2>

          {/* Frontend Interface */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <FaCode className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm text-gray-400 uppercase tracking-wider">Frontend Interface</h3>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="React">
                <SiReact className="w-6 h-6 text-[#61DAFB]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Next.js">
                <SiNextdotjs className="w-6 h-6 text-white" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Angular">
                <SiAngular className="w-6 h-6 text-[#DD0031]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="RxJS">
                <SiReactivex className="w-6 h-6 text-[#B7178C]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Tailwind CSS">
                <SiTailwindcss className="w-6 h-6 text-[#06B6D4]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="TypeScript">
                <SiTypescript className="w-6 h-6 text-[#3178C6]" />
              </div>
            </div>
          </div>

          {/* Backend & Services */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <FaServer className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm text-gray-400 uppercase tracking-wider">Backend & Services</h3>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Node.js">
                <SiNodedotjs className="w-6 h-6 text-[#339933]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Flask">
                <SiFlask className="w-6 h-6 text-white" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Java">
                <FaJava className="w-6 h-6 text-[#ED8B00]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Swagger">
                <SiSwagger className="w-6 h-6 text-[#85EA2D]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="PostgreSQL">
                <SiPostgresql className="w-6 h-6 text-[#4169E1]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Firebase">
                <SiFirebase className="w-6 h-6 text-[#FFCA28]" />
              </div>
            </div>
          </div>

          {/* Cloud & Infrastructure */}
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-3">
              <FaCloud className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm text-gray-400 uppercase tracking-wider">Cloud & Infrastructure</h3>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="AWS">
                <SiAmazonwebservices className="w-6 h-6 text-[#FF9900]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Google Cloud">
                <SiGooglecloud className="w-6 h-6 text-[#4285F4]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Docker">
                <SiDocker className="w-6 h-6 text-[#2496ED]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="TensorFlow">
                <SiTensorflow className="w-6 h-6 text-[#FF6F00]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Git">
                <SiGit className="w-6 h-6 text-[#F05032]" />
              </div>
            </div>
          </div>

          {/* AI & Agentic Stack */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FaBrain className="w-4 h-4 text-gray-400" />
              <h3 className="text-sm text-gray-400 uppercase tracking-wider">AI & Agentic Stack</h3>
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="LangChain">
                <SiLangchain className="w-6 h-6 text-[#1C3C3C]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Pinecone">
                <FaDatabase className="w-6 h-6 text-[#00C4B3]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Python">
                <SiPython className="w-6 h-6 text-[#3776AB]" />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer overflow-hidden" title="Cursor">
                <Image src="/cursor.svg" alt="Cursor" width={28} height={28} />
              </div>
              <div className="w-10 h-10 bg-[#1a1d24] rounded-lg flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer" title="Hugging Face">
                <SiHuggingface className="w-6 h-6 text-[#FFD21E]" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="Experience" className="min-h-[33vh] bg-[#20242D]">
        {/* Experience Section*/}
        <div className="p-8">
          <h1 className="text-3xl mb-6 text-white font-sans tracking-tight font-light ">Experience</h1>

          <div className="Company flex-row flex">
            <div className="img">
              <Image src="/Classlink.png" alt="Classlink Logo" width={70} height={70} quality={75} className="bg-white rounded-lg p-2 shadow-md -ml-1" />
            </div>
            <div className="text pl-3">
              <h1 className="text-gray-300 leading-relaxed text-lg font-sans font-bold"> Classlink </h1>
              <p className="text-gray-300 leading-relaxed text-sm font-sans ">
                Software Engineering Intern | June 2024 - Aug 2024 | Clifton NJ<br></br>
                ⚡ Developed high-performance Angular applications improving website efficiency by twenty percent for thousands of user<br></br>
                🔒 Enhanced security protocols by implementing advanced OAuth2 features and optimizing data pagination performance
              </p>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Angular</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">TypeScript</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">RxJS</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Node.js</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">AWS</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">JavaScript</Badge>
            </div>

          </div>
          <div className="Company flex-row flex mt-4">
            <div className="img">
              <Image src="/CTP_IMAGe.jpeg" alt="CUNY TECH PREP" unoptimized width={70} height={70} quality={100} className="bg-white rounded-lg  shadow-md -ml-1" />
            </div>
            <div className="text pl-3">
              <h1 className="text-gray-300 leading-relaxed text-lg font-sans font-bold"> CUNY Tech Prep</h1>
              <p className="text-gray-300 leading-relaxed text-sm font-sans ">
                Software Engineering Fellow | Aug 2024 - June 2025 | New York, NY<br></br>
                🧠 Architecting advanced machine learning models and Retrieval-Augmented Generation systems for complex data solutions<br></br>
                📊 Mastering data visualization techniques and collaborative development practices using Python, SQL, and TensorFlow
              </p>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Python</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">TensorFlow</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">SQL</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">scikit-learn</Badge>
            </div>

          </div>

          <div className="Company flex-row flex mt-4">
            <div className="img">
              <Image src="/Unadat.jpeg" alt="Unadat" unoptimized width={70} height={70} quality={100} className="bg-white rounded-lg p-1  shadow-md -ml-1" />
            </div>
            <div className="text pl-3">
              <h1 className="text-gray-300 leading-relaxed text-lg font-sans font-bold"> Unadat </h1>
              <p className="text-gray-300 leading-relaxed text-sm font-sans ">
                Software Engineering Intern | Feb 2024 - May 2024 | New York, NY<br></br>
                🎯 Engineering full-stack features and interactive UI components to significantly enhance user engagement metrics<br></br>
                ⚙️ Automating backend workflows with SQL stored procedures to improve system accuracy and data efficiency
              </p>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">PHP</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">MySQL</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Javascript</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">jQuery</Badge>
            </div>

          </div>
          <div className="Company flex-row flex mt-4">
            <div className="img">
              <Image src="/GoogleLogo.png" alt="Google" unoptimized width={70} height={70} quality={100} className="bg-white rounded-lg p-2 shadow-md -ml-1" />
            </div>
            <div className="text pl-3">
              <h1 className="text-gray-300 leading-relaxed text-lg font-sans font-bold">Google</h1>
              <p className="text-gray-300 leading-relaxed text-sm font-sans ">
                Software Engineering Mentee | Feb 2024 - May 2024 | New York, NY<br></br>
                🏗️ Engaging in intensive technical mentorship focused on large-scale system design and engineering scalability<br></br>
                🎓 Learning industry best practices from senior engineers to master complex software architecture concepts
              </p>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">System Design</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Scalability</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Code Review</Badge>
            </div>

          </div>

          <div className="Company flex-row flex mt-4">
            <div className="img">
              <Image src="/OpenAvenues.png" alt="OPen Avenues" unoptimized width={70} height={70} quality={100} className="bg-white rounded-lg  shadow-md -ml-1" />
            </div>
            <div className="text pl-3">
              <h1 className="text-gray-300 leading-relaxed text-lg font-sans font-bold"> Open Avenues</h1>
              <p className="text-gray-300 leading-relaxed text-sm font-sans ">
                Software Engineering Intern | Sept 2023 - Nov 2023 | New York, NY<br></br>
                💌 Architecting a complete full-stack web application to automate greeting card delivery logistics globally<br></br>
                🚀 Deploying scalable serverless solutions using React, Node.js, and Postgres for real-time
              </p>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">React</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Node.js</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Postgres</Badge>
              <Badge variant="secondary" className="mt-1 mx-0.5 transition-transform duration-200 hover:scale-105 cursor-pointer">Heroku</Badge>
            </div>

          </div>
        </div>
      </section>
      <section id="Education" className=" bg-[#2D323F]">
        {/* Experience Section*/}
        <div className="px-5 py-8 sm:p-8">
          <h1 className=" text-3xl mb-2 text-white font-sans tracking-tight font-light">Education </h1>
          <div className="mt-4 flex flex-col gap-6 md:flex-row">
            <div className="w-full rounded-xl bg-[#252a33]/50 p-4 transition-colors duration-200 hover:bg-[#252a33] md:w-1/2">
              <Image src="/QueensCollege.png" alt="Queens College" unoptimized width={100} height={100} quality={100} className="bg-white rounded-lg shadow-md mb-3" />
              <h2 className="text-white leading-relaxed text-lg font-sans font-bold">Queens College (CUNY)</h2>
              <p className="text-gray-400 text-sm font-sans">Flushing, NY | Aug 2022 - Aug 2025</p>
              <p className="text-gray-300 text-sm font-sans mt-3 space-y-1">
                <span className="block">🎓 Bachelors in Computer Science</span>
                <span className="block">⚡ Completed in <span className="text-white font-semibold">3 years</span></span>
                <span className="block text-gray-400 text-xs mt-2">📚 Data Structures, Algorithms, OS, Databases, Software Engineering, Artificial Intelligence</span>
              </p>
            </div>
            <div className="w-full rounded-xl bg-[#252a33]/50 p-4 transition-colors duration-200 hover:bg-[#252a33] md:w-1/2">
              <Image src="/BronxHSofScience.png" alt="Bronx High School of Science" unoptimized width={70} height={70} quality={100} className="bg-white rounded-lg shadow-md mb-3 p-1" />
              <h2 className="text-white leading-relaxed text-lg font-sans font-bold">Bronx High School of Science</h2>
              <p className="text-gray-400 text-sm font-sans">Bronx, NY | Sept 2018 - June 2022</p>
              <p className="text-gray-300 text-sm font-sans mt-3 space-y-1">
                <span className="block">🏆 <span className="text-white font-semibold">NYC Specialized High School</span></span>
                <span className="block">📝 Admitted via SHSAT with a <span className="text-white font-semibold">top 2%</span> score</span>
                <span className="block">🎓 Advanced Regents Diploma</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="Projects" className="bg-[#20242D] py-4">
        <div className="px-5 py-8 sm:p-8">
          <h1 className="text-3xl text-white font-sans tracking-tight font-light">Projects</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            Selected builds that show product polish, full-stack ownership, and a willingness to make software feel memorable without losing usability.
          </p>
          <div className="space-y-6">
            {featuredProjects.map((project) => (
              <article
                key={project.title}
                className="group relative mt-6 rounded-xl bg-[#252a33]/50 p-4 transition-colors duration-200 hover:bg-[#252a33] sm:p-5"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live demo`}
                  className="absolute inset-0 z-10 rounded-xl"
                />
                <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center">
                  <div className="lg:w-[32%] lg:flex-shrink-0">
                    <div className="rounded-xl border border-gray-700/50 bg-[#1a1d24] p-3">
                      <div className="flex min-h-[210px] items-center justify-center rounded-lg bg-[#dbe7f5] p-4 sm:min-h-[230px]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        width={project.imageWidth}
                        height={project.imageHeight}
                        loading="eager"
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="h-auto max-h-[190px] w-auto max-w-full rounded-md object-contain sm:max-h-[220px] lg:max-h-[210px]"
                      />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-center">
                    <div>
                      <div className="flex items-start gap-3">
                        <span className="mt-1 text-xl">{project.accent}</span>
                        <div>
                          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
                            {project.title}
                          </h2>
                          <p className="mt-1 text-sm text-gray-400">Live demo and source links below.</p>
                        </div>
                      </div>

                      <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300">{project.summary}</p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-20 mt-6 flex flex-wrap gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-700/50 bg-[#1a1d24] px-3 py-2 text-sm text-gray-300 transition-colors hover:border-gray-600 hover:text-white"
                      >
                        <Globe2 className="h-4 w-4" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      {project.repoLinks.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-gray-700/50 bg-[#1a1d24] px-3 py-2 text-sm text-gray-300 transition-colors hover:border-gray-600 hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="Contact" className="py-16 bg-[#15171E]">
        <div className="p-8">
          <div className="flex flex-col lg:flex-row gap-8">

            <div className="lg:w-full">
              <div className="flex items-center gap-3 mb-6">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <h2 className="text-2xl text-white font-sans font-bold">Contact Information</h2>
              </div>

              <div className="space-y-4">
                {/* Email */}
                <div className="bg-[#1a1d24] border border-gray-700/50 rounded-xl p-4 hover:border-gray-600 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">Email</p>
                      <p className="text-gray-400 text-sm">colinwong0224@gmail.com</p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-[#1a1d24] border border-gray-700/50 rounded-xl p-4 hover:border-gray-600 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">Phone</p>
                      <p className="text-gray-400 text-sm">(347) 677-5888</p>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-[#1a1d24] border border-gray-700/50 rounded-xl p-4 hover:border-gray-600 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">Location</p>
                      <p className="text-gray-400 text-sm">Flushing, NY</p>
                    </div>
                  </div>
                </div>

                {/* LinkedIn */}
                <a href="https://linkedin.com/in/wong-colin" target="_blank" rel="noopener noreferrer" className="block bg-[#1a1d24] border border-gray-700/50 rounded-xl p-4 hover:border-blue-500/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">LinkedIn</p>
                      <p className="text-gray-400 text-sm">linkedin.com/in/wong-colin</p>
                    </div>
                  </div>
                </a>

                {/* GitHub */}
                <a href="https://github.com/Colin0224" target="_blank" rel="noopener noreferrer" className="block bg-[#1a1d24] border border-gray-700/50 rounded-xl p-4 hover:border-gray-500 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">GitHub</p>
                      <p className="text-gray-400 text-sm">github.com/Colin0224</p>
                    </div>
                  </div>
                </a>

                {/* Looking forward message */}
                <div className="bg-[#1a1d24] border border-gray-700/50 rounded-xl p-4 text-center">
                  <p className="text-gray-400">Looking forward to hearing from you!</p>
                </div>
              </div>
            </div>
 

          </div>

          <p className="text-gray-500 text-sm mt-12 text-center">
            © 2024 Colin Wong. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </section>
    </main>


  );
}
