import React from 'react';
import { skills } from '../data/mock';
import { Code, Database, Layers, BookOpen } from 'lucide-react';

const Skills = () => {
  const categoryIcons = {
    Frontend: <Code className="w-6 h-6" />,
    Backend: <Layers className="w-6 h-6" />,
    Database: <Database className="w-6 h-6" />,
    'Currently Learning': <BookOpen className="w-6 h-6" />
  };

  return (
    <section id="skills" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-4">
            Technical Skills
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-4">
            My Tech Stack
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to build modern applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup) => (
            <div
              key={skillGroup.id}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-blue-400">
                  {categoryIcons[skillGroup.category]}
                </div>
                <h4 className="text-white font-bold text-lg">
                  {skillGroup.category}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillGroup.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-blue-600/20 text-blue-300 text-sm font-medium rounded-lg border border-blue-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            Always exploring new technologies and expanding my skill set
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
