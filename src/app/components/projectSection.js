import { ArrowRight, ExternalLink } from "lucide-react";
import { useDarkMode } from "./context/context";
import chatify from "../../../public/assets/chatify.png"
import docaid from "../../../public/assets/docaid.png"
import kashika from "../../../public/assets/kashika.png"
import romanelli from "../../../public/assets/romanelli.png"
import taskReminder from "../../../public/assets/taskReminder.png"
import ragAgent from "../../../public/assets/rag_agent.png"
import Image from "next/image";

export const ProjectsSection = ({ sectionsRef }) => {
  const { darkMode } = useDarkMode();

  const projects = [
    {
      title: "Agentic CRAG Pipeline",
      description: "A RAG pipeline that grades the retrieved chunks before answering. If nothing is relevant enough it rewrites the question and retries, and if it still can't find an answer it says so instead of making one up. FastAPI backend behind a Next.js frontend, per-user document workspaces, Phoenix tracing, deployed on Render. 250 tests at 100% coverage.",
      tech: ["Python", "LangGraph", "FastAPI", "Next.js", "ChromaDB", "Arize Phoenix", "Docker"],
      image: ragAgent,
      gradient: "from-purple-500 to-indigo-600",
      website: "https://crag-frontend.onrender.com",
      github: "https://github.com/sameer3134/agentic-rag-langgraph"
    },
    {
      title: "claude-code-bootstrap",
      description: "An npm CLI and Claude Code plugin I published. Run it in a project and it detects the stack (FastAPI, Next.js, monorepos) and sets up Claude Code commands, skills and agents for that project. 36 tests, CI on Linux and Windows.",
      tech: ["Node.js", "Claude Code", "npm", "GitHub Actions"],
      image: null,
      gradient: "from-orange-500 to-pink-600",
      website: "https://www.npmjs.com/package/claude-code-bootstrap",
      websiteLabel: "npm Package",
      github: "https://github.com/sameer3134/claude-code-bootstrap"
    },
    {
      title: "TaskNest",
      description: "A task manager built with Next.js: sign-up and login with JWT, tasks stored in MongoDB, and API routes doing the backend work.",
      tech: ["Next.js", "TypeScript", "MongoDB", "JWT", "Tailwind CSS"],
      image: taskReminder,
      gradient: "from-purple-500 to-pink-600",
      website: "https://task-reminder-one.vercel.app/",
      github: "https://github.com/sameer3134/task-reminder"
    },
    {
      title: "Kashika: Clothing E-commerce Store",
      description: "Client project: an online store for an ethnic wear brand, with login, product collections, cart and PayPal checkout, backed by Firebase.",
      tech: ["React", "TypeScript", "Redux", "Tailwind CSS", "Firebase", "PayPal"],
      image: kashika,
      gradient: "from-blue-500 to-purple-600",
      website: "https://kashikatheshiningone.com/"
    },
    {
      title: "Real Estate Website",
      description: "Client project: a responsive real estate site built from Figma designs, with property listings and third-party API integrations.",
      tech: ["React", "Tailwind CSS", "Node.js"],
      image: romanelli,
      gradient: "from-purple-500 to-pink-600",
      website: "https://romanelligroup.onrender.com/"
    },
    {
      title: "Clinic Management System",
      description: "Built at Reshita: appointment booking and billing for clinics, with Razorpay subscriptions and WhatsApp appointment confirmations. Razorpay cut checkout failures by 40%.",
      tech: ["React", "Redux", "Tailwind CSS", "Razorpay", "WhatsApp API"],
      image: docaid,
      gradient: "from-green-500 to-teal-600"
    },
    {
      title: "Packet Sniffer in C",
      description: "Internship project: a packet sniffer written in C with raw sockets that captures live traffic and decodes IP, TCP and UDP headers.",
      tech: ["C", "Socket Programming", "TCP/IP"],
      image: chatify,
      gradient: "from-orange-500 to-red-600",
      github: "https://github.com/sameer3134/Internship"
    }
  ];

  return (
    <section
      ref={el => sectionsRef.current[3] = el}
      className={`min-h-screen ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}
    >
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-6 mb-16">
          <h2
            className={`text-5xl md:text-6xl font-bold text-center ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Projects
            </span>
          </h2>
        </div>

        {/* Grid Container */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`rounded-3xl overflow-hidden shadow-2xl group transform transition-all duration-500 ${
                  darkMode ? "bg-gray-900" : "bg-white"
                }`}
              >
                {/* Image */}
                <div className=" overflow-hidden h-64">
                  {project.image ? (
                    <Image
                      height={1000}
                      width={1000}
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className={`w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${project.gradient} group-hover:scale-110 transition-transform duration-700`}>
                      <span className="font-mono text-white/80 text-sm">$ npx {project.title}</span>
                      <span className="text-white text-3xl font-black tracking-tight">{project.title}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3
                    className={`text-2xl font-bold mb-4 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent transition-colors ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className={` ${darkMode?"text-white":"text-gray-700"}  mb-6 leading-relaxed`}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 bg-purple-100 ${darkMode ? "text-white bg-gradient-to-r from-purple-500 to-pink-500":"text-white bg-purple-700/40"}   rounded-full text-sm font-medium`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links: Website + GitHub */}
                  <div className="flex gap-6">
                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center cursor-pointer gap-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-semibold hover:gap-4 hover:border-2 hover:border-purple-600 rounded-lg px-2 py-2 hover:shadow-md transition-all duration-300"
                      >
                        {project.websiteLabel || "Live Website"} <ExternalLink size={16} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center cursor-pointer gap-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-semibold hover:gap-4 hover:border-2 hover:border-purple-600 rounded-lg px-2 py-2 hover:shadow-md transition-all duration-300"
                      >
                        GitHub Repo <ArrowRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
