import React, { useState } from "react";
import { Code, Brain, Server, Network, Activity, Briefcase, Calendar, ChevronRight } from "lucide-react";
import { useDarkMode } from "./context/context";

// About Section Component
export const AboutSection = ({ sectionsRef }) => {
  const { darkMode } = useDarkMode();
  const [activeTab, setActiveTab] = useState("experience"); // "experience" or "focus"

  const focusAreas = [
    {
      title: "AI Agents & RAG",
      icon: Brain,
      color: "from-purple-500 to-indigo-500",
      description: "RAG pipelines that check their own retrieval before answering, Graph RAG for connected data, and assistants that take real actions in Slack, Jira and GitHub through MCP.",
      details: ["LangGraph & LangChain", "Graph & vector RAG", "MCP integrations"]
    },
    {
      title: "Cloud & Backend",
      icon: Server,
      color: "from-blue-500 to-cyan-500",
      description: "FastAPI services in Docker on AWS ECS, serverless pieces on Lambda and Amplify, Redis for caching, and file Q&A with Bedrock AgentCore and S3.",
      details: ["AWS ECS, Lambda, S3", "Bedrock AgentCore", "Docker & Redis"]
    },
    {
      title: "Frontend",
      icon: Code,
      color: "from-green-500 to-emerald-500",
      description: "Turning Figma designs into responsive React and Next.js apps with Tailwind, plus payment flows with Razorpay that real customers use.",
      details: ["React & Next.js", "Tailwind CSS", "Payments"]
    },
    {
      title: "Testing & Observability",
      icon: Activity,
      color: "from-pink-500 to-rose-500",
      description: "Tests that run in CI on every push, tracing LLM calls with Arize Phoenix, evaluating RAG answers with Ragas, and monitoring with CloudWatch.",
      details: ["Pytest & Vitest", "Arize Phoenix & Ragas", "GitHub Actions CI"]
    },
    {
      title: "DSA & Networking",
      icon: Network,
      color: "from-orange-500 to-amber-500",
      description: "350+ LeetCode problems solved. In college I also wrote a packet sniffer in C with raw sockets.",
      details: ["350+ LeetCode", "Trees, graphs, DP", "Socket programming in C"]
    }
  ];

  const experience = [
    {
      role: "Software Engineer",
      company: "Truedax Studio",
      period: "October 2025 – Present",
      description: "Built an AI chat assistant (Next.js, FastAPI) that uses MCP to take actions across Slack, Jira, Gmail and GitHub, plus file Q&A where Bedrock AgentCore keeps uploads in S3 and answers in isolated microVMs, with Mem0 for per-user memory. Services run in Docker on an ECS cluster with Redis and MySQL. Also built Graph RAG pipelines with LangChain, and serverless email workflows on Lambda and Amplify shipped through GitHub Actions.",
      skills: ["Next.js", "FastAPI", "MCP", "LangChain", "Bedrock AgentCore", "Mem0", "AWS ECS", "Docker", "Redis", "MySQL"]
    },
    {
      role: "Software Engineer",
      company: "Reshita",
      period: "February 2024 – August 2025",
      description: "Built the frontend for 3+ web apps with React, Next.js, Redux and Tailwind, including a clinic management system with Razorpay billing and WhatsApp appointment confirmations. Razorpay subscriptions cut checkout failures by 40%.",
      skills: ["React", "Next.js", "Redux", "Tailwind CSS", "Razorpay", "WhatsApp API"]
    }
  ];

  return (
    <section
      ref={el => sectionsRef.current[1] = el}
      className={`min-h-screen flex items-center transition-colors duration-500 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Title and About Paragraph */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className={`text-5xl md:text-6xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              About{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Me
              </span>
            </h2>
            <div className={`space-y-6 text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <p className="leading-relaxed">
                I&apos;m <strong className={darkMode ? "text-white" : "text-gray-950"}>Mohd Sameer</strong>, a software engineer based in Bangalore.
              </p>
              <p className="leading-relaxed">
                I&apos;ve spent about three years building web apps, mostly with React and Next.js. These days most of my work is on the AI side: RAG pipelines, LangGraph agents, and assistants that connect to tools like Slack, Jira and GitHub.
              </p>
              <p className="leading-relaxed">
                I like owning a feature end to end, from the UI down to the API and the deploy on AWS, and I care about it being tested and actually working in production.
              </p>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setActiveTab("experience")}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === "experience"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20 scale-105"
                    : `${darkMode ? "bg-gray-900 text-gray-400 hover:text-white" : "bg-white text-gray-600 hover:text-gray-900"} border border-gray-200 dark:border-gray-700`
                  }`}
              >
                <Briefcase size={18} />
                <span>Experience</span>
              </button>
              <button
                onClick={() => setActiveTab("focus")}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === "focus"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20 scale-105"
                    : `${darkMode ? "bg-gray-900 text-gray-400 hover:text-white" : "bg-white text-gray-600 hover:text-gray-900"} border border-gray-200 dark:border-gray-700`
                  }`}
              >
                <Code size={18} />
                <span>Focus Areas</span>
              </button>
            </div>
          </div>

          {/* Right Column: Tab Content Container */}
          <div className="lg:col-span-7">
            <div className={`rounded-3xl p-8 shadow-2xl transition-all duration-500 min-h-[500px] flex flex-col justify-start ${darkMode ? 'bg-gray-900' : 'bg-white'
              }`}>

              {/* Experience Timeline Tab */}
              {activeTab === "experience" && (
                <div className="space-y-12">
                  <h3 className={`text-2xl font-bold mb-6 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Professional Journey
                  </h3>
                  <div className="relative border-l-2 border-purple-500/30 ml-4 space-y-12">
                    {experience.map((exp, index) => (
                      <div key={index} className="relative pl-8 group">
                        {/* Timeline Node */}
                        <div className="absolute -left-[9px] top-1 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full border-2 border-white dark:border-gray-900 group-hover:scale-125 transition-transform duration-300 shadow-md"></div>

                        {/* Period Badge */}
                        <div className="flex items-center gap-2 text-sm font-semibold text-purple-500 mb-2">
                          <Calendar size={14} />
                          <span>{exp.period}</span>
                        </div>

                        {/* Title & Company */}
                        <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {exp.role}{' '}
                          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-medium">
                            @ {exp.company}
                          </span>
                        </h4>

                        {/* Description */}
                        <p className={`mt-3 leading-relaxed text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          {exp.description}
                        </p>

                        {/* Tech Tags */}
                        <div className="flex flex-wrap gap-2 mt-4">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className={`px-3 py-1 text-xs rounded-full font-medium ${darkMode ? 'bg-gray-800 text-purple-300 border border-purple-500/20' : 'bg-purple-50 text-purple-700 border border-purple-100'
                                }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Focus Areas Grid Tab */}
              {activeTab === "focus" && (
                <div className="space-y-6">
                  <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    What I Work On
                  </h3>
                  <div className="grid sm:grid-cols-1 gap-6 max-h-[520px] overflow-y-auto pr-2">
                    {focusAreas.map((area, index) => {
                      const Icon = area.icon;
                      return (
                        <div
                          key={index}
                          className={`p-5 rounded-2xl border transition-all duration-300 hover:shadow-lg ${darkMode
                              ? 'bg-gray-800/40 border-gray-700/50 hover:bg-gray-800/80 hover:border-purple-500/30'
                              : 'bg-gray-50 border-gray-100 hover:bg-white hover:border-purple-500/30'
                            }`}
                        >
                          <div className="flex items-start gap-4">
                            {/* Icon Container with dynamic gradient background */}
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${area.color} text-white shadow-md`}>
                              <Icon size={20} />
                            </div>
                            <div className="space-y-2 flex-1">
                              <h4 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {area.title}
                              </h4>
                              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                {area.description}
                              </p>
                              {/* Detail Bullet tags */}
                              <div className="flex flex-wrap gap-2 pt-1">
                                {area.details.map((detail, idx) => (
                                  <span
                                    key={idx}
                                    className={`flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-md ${darkMode ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-50 text-purple-700'
                                      }`}
                                  >
                                    <ChevronRight size={10} />
                                    {detail}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};