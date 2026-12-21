import React from "react";
import { Code, Server, Brain } from "lucide-react";
import { useDarkMode } from "./context/context";

// Skills Section Component
export const SkillsSection = ({ sectionsRef, activeSection }) => {
  const { darkMode } = useDarkMode();
  
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code,
      color: "text-blue-500 dark:text-blue-400",
      borderColor: "group-hover:border-blue-500/30",
      bgGradient: "from-blue-500/5 to-indigo-500/5",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux", "Figma to code"]
    },
    {
      title: "Backend & Cloud",
      icon: Server,
      color: "text-orange-500 dark:text-orange-400",
      borderColor: "group-hover:border-orange-500/30",
      bgGradient: "from-orange-500/5 to-red-500/5",
      skills: ["FastAPI", "Node.js", "Python", "MySQL", "MongoDB", "Redis", "AWS (ECS, Lambda, S3, Amplify, CloudWatch)", "Docker", "GitHub Actions"]
    },
    {
      title: "AI",
      icon: Brain,
      color: "text-purple-500 dark:text-purple-400",
      borderColor: "group-hover:border-purple-500/30",
      bgGradient: "from-purple-500/5 to-pink-500/5",
      skills: ["LangGraph", "LangChain", "RAG (Graph & vector)", "MCP", "Bedrock AgentCore", "Mem0", "OpenAI API", "ChromaDB", "Arize Phoenix", "Ragas"]
    }
  ];

  return (
    <section 
      ref={el => sectionsRef.current[2] = el}
      className={`min-h-screen flex items-center transition-colors duration-500 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="text-center mb-16">
          <h2 className={`text-5xl md:text-6xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Technical{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className={`mt-4 text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            The tools I use day to day at work and in my own projects.
          </p>
        </div>

        {/* 3-Column Category Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index}
                className={`group rounded-3xl p-6 border transition-all duration-500 ${
                  darkMode 
                    ? `bg-gray-900/60 border-gray-800 hover:bg-gray-900/90 ${category.borderColor}` 
                    : `bg-gray-50 border-gray-200/60 hover:bg-white hover:shadow-xl ${category.borderColor}`
                }`}
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${category.bgGradient} border border-purple-500/10`}>
                    <Icon className={`${category.color}`} size={24} />
                  </div>
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3.5 py-2 text-sm font-medium rounded-full border ${
                        darkMode
                          ? 'bg-gray-800 border-gray-700 text-gray-200'
                          : 'bg-white border-gray-200 text-gray-700'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
