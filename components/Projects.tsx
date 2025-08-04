'use client';

import { useState } from 'react';

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "web",
      description: "Full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include real-time inventory, payment processing, and admin dashboard.",
      image: "https://readdy.ai/api/search-image?query=Modern%20e-commerce%20website%20interface%20on%20laptop%20screen%2C%20clean%20product%20listings%2C%20shopping%20cart%20functionality%2C%20professional%20web%20design%2C%20contemporary%20online%20store%20layout%2C%20minimalist%20aesthetic&width=600&height=400&seq=project1&orientation=landscape",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Task Management App",
      category: "mobile",
      description: "Cross-platform mobile app built with React Native. Includes team collaboration, real-time updates, and offline capabilities.",
      image: "https://readdy.ai/api/search-image?query=Mobile%20task%20management%20app%20interface%20on%20smartphone%2C%20todo%20lists%2C%20project%20boards%2C%20clean%20modern%20UI%20design%2C%20productivity%20application%2C%20professional%20mobile%20app%20design&width=600&height=400&seq=project2&orientation=landscape",
      technologies: ["React Native", "Firebase", "Redux"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      category: "web",
      description: "Real-time analytics dashboard for business intelligence. Features interactive charts, data visualization, and custom reporting.",
      image: "https://readdy.ai/api/search-image?query=Business%20analytics%20dashboard%20on%20computer%20screen%2C%20charts%20and%20graphs%2C%20data%20visualization%2C%20professional%20interface%20design%2C%20modern%20web%20application%2C%20clean%20minimalist%20layout&width=600&height=400&seq=project3&orientation=landscape",
      technologies: ["React", "D3.js", "Python", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "Brand Identity Design",
      category: "design",
      description: "Complete brand identity package including logo design, color palette, typography, and marketing materials for tech startup.",
      image: "https://readdy.ai/api/search-image?query=Brand%20identity%20design%20showcase%2C%20logo%20variations%2C%20color%20palettes%2C%20typography%20samples%2C%20professional%20branding%20materials%2C%20modern%20graphic%20design%20presentation%2C%20clean%20layout&width=600&height=400&seq=project4&orientation=landscape",
      technologies: ["Figma", "Illustrator", "Photoshop"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 5,
      title: "Fitness Tracking App",
      category: "mobile",
      description: "iOS and Android app for fitness tracking with workout plans, nutrition logging, and progress analytics.",
      image: "https://readdy.ai/api/search-image?query=Fitness%20tracking%20mobile%20app%20interface%2C%20workout%20statistics%2C%20health%20metrics%2C%20modern%20mobile%20UI%20design%2C%20exercise%20tracking%20screens%2C%20clean%20contemporary%20layout&width=600&height=400&seq=project5&orientation=landscape",
      technologies: ["Flutter", "Firebase", "HealthKit"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 6,
      title: "Restaurant Website",
      category: "web",
      description: "Responsive restaurant website with online reservation system, menu management, and customer reviews integration.",
      image: "https://readdy.ai/api/search-image?query=Restaurant%20website%20on%20laptop%20screen%2C%20elegant%20food%20photography%2C%20menu%20display%2C%20reservation%20system%2C%20professional%20restaurant%20web%20design%2C%20modern%20hospitality%20website&width=600&height=400&seq=project6&orientation=landscape",
      technologies: ["Next.js", "Sanity CMS", "Vercel"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'design', label: 'Design' }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeTab);

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A selection of my recent work showcasing different technologies and design approaches
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full p-1 shadow-lg">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`px-6 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === category.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover object-top hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 capitalize">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-3">
                  <a 
                    href={project.liveUrl}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-external-link-line text-sm"></i>
                    <span>Live Demo</span>
                  </a>
                  <a 
                    href={project.githubUrl}
                    className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:border-gray-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-github-line text-sm"></i>
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}