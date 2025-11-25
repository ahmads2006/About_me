import React from 'react';
import { personalInfo } from '../data/mock';
import { Code2, Sparkles, Rocket } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Clean Code",
      description: "Writing maintainable and scalable code following best practices"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Modern Tech",
      description: "Working with cutting-edge technologies and frameworks"
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Fast Learner",
      description: "Continuously learning and adapting to new technologies"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1546514714-df0ccc50d7bf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxkZXZlbG9wZXIlMjB3b3Jrc3BhY2V8ZW58MHx8fHwxNzY0MDg3ODkwfDA&ixlib=rb-4.1.0&q=85"
                alt="About Ahmed"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl"></div>
          </div>

          {/* Right: Content */}
          <div>
            <h2 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-4">
              About Me
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-6">
              Building Digital
              <span className="block text-blue-400">Experiences</span>
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {personalInfo.bio}
            </p>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="text-blue-400 mt-1">{item.icon}</div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
