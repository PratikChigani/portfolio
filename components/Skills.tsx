'use client';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: "ri-code-line",
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Next.js", level: 88 },
        { name: "Tailwind CSS", level: 92 },
        { name: "JavaScript", level: 94 }
      ]
    },
    {
      title: "Backend Development",
      icon: "ri-server-line",
      skills: [
        { name: "Node.js", level: 87 },
        { name: "Python", level: 82 },
        { name: "PostgreSQL", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "GraphQL", level: 78 }
      ]
    },
    {
      title: "Design & Tools",
      icon: "ri-palette-line",
      skills: [
        { name: "Figma", level: 88 },
        { name: "Adobe XD", level: 82 },
        { name: "Git", level: 92 },
        { name: "Docker", level: 75 },
        { name: "AWS", level: 80 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Skills & Expertise</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive toolkit built through years of hands-on experience and continuous learning
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mr-4">
                  <i className={`${category.icon} text-xl text-white`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
              </div>
              
              <div className="space-y-6">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 font-medium">{skill.name}</span>
                      <span className="text-gray-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <img 
              src="https://readdy.ai/api/search-image?query=Modern%20tech%20certification%20badge%20or%20award%2C%20professional%20development%20achievement%2C%20clean%20minimalist%20design%2C%20technology%20industry%20recognition%2C%20contemporary%20business%20style&width=200&height=200&seq=cert1&orientation=squarish"
              alt="Certification"
              className="w-16 h-16 mx-auto mb-3 rounded-lg object-cover"
            />
            <h4 className="font-medium text-gray-900">AWS Certified</h4>
            <p className="text-gray-600 text-sm">Solutions Architect</p>
          </div>
          <div className="text-center">
            <img 
              src="https://readdy.ai/api/search-image?query=Professional%20Google%20certification%20badge%2C%20web%20development%20expertise%20recognition%2C%20modern%20tech%20industry%20award%2C%20clean%20design%20aesthetic%2C%20digital%20achievement%20symbol&width=200&height=200&seq=cert2&orientation=squarish"
              alt="Certification"
              className="w-16 h-16 mx-auto mb-3 rounded-lg object-cover"
            />
            <h4 className="font-medium text-gray-900">Google Certified</h4>
            <p className="text-gray-600 text-sm">Web Developer</p>
          </div>
          <div className="text-center">
            <img 
              src="https://readdy.ai/api/search-image?query=Scrum%20master%20certification%20badge%2C%20agile%20project%20management%20credential%2C%20professional%20development%20award%2C%20modern%20business%20methodology%20recognition%2C%20clean%20minimal%20design&width=200&height=200&seq=cert3&orientation=squarish"
              alt="Certification"
              className="w-16 h-16 mx-auto mb-3 rounded-lg object-cover"
            />
            <h4 className="font-medium text-gray-900">Scrum Master</h4>
            <p className="text-gray-600 text-sm">Certified</p>
          </div>
          <div className="text-center">
            <img 
              src="https://readdy.ai/api/search-image?query=UX%20design%20certification%20badge%2C%20user%20experience%20professional%20credential%2C%20design%20industry%20recognition%2C%20modern%20creative%20award%2C%20minimalist%20aesthetic%20design&width=200&height=200&seq=cert4&orientation=squarish"
              alt="Certification"
              className="w-16 h-16 mx-auto mb-3 rounded-lg object-cover"
            />
            <h4 className="font-medium text-gray-900">UX Design</h4>
            <p className="text-gray-600 text-sm">Certified</p>
          </div>
        </div>
      </div>
    </section>
  );
}