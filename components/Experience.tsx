'use client';

export default function Experience() {
  const experiences = [
    {
      company: "TechCorp Solutions",
      position: "Senior Full-Stack Developer",
      period: "2022 - Present",
      description: "Lead development of enterprise web applications using React, Node.js, and AWS. Mentor junior developers and collaborate with design teams to implement user-centered solutions.",
      achievements: [
        "Reduced application load time by 40% through optimization",
        "Led team of 4 developers on major client projects",
        "Implemented automated testing reducing bugs by 60%"
      ]
    },
    {
      company: "Digital Innovations Inc",
      position: "Frontend Developer",
      period: "2020 - 2022",
      description: "Developed responsive web applications and mobile-first designs. Collaborated closely with UX designers to create seamless user experiences across multiple platforms.",
      achievements: [
        "Built 15+ responsive web applications",
        "Improved user engagement by 35% through UI redesigns",
        "Mentored 3 junior developers"
      ]
    },
    {
      company: "StartupLab",
      position: "Web Developer",
      period: "2019 - 2020",
      description: "Full-stack development for early-stage startups. Worked in fast-paced environment building MVPs and scaling applications based on user feedback.",
      achievements: [
        "Launched 8 MVP products from concept to production",
        "Implemented real-time features using WebSocket",
        "Reduced development time by 25% through code optimization"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Work Experience</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A journey through roles that have shaped my expertise in software development and design
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="grid lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                  <div className="text-sm font-medium text-blue-600 mb-2">{exp.period}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{exp.position}</h3>
                  <p className="text-gray-600 font-medium">{exp.company}</p>
                </div>
                
                <div className="lg:col-span-3">
                  <p className="text-gray-600 mb-4 leading-relaxed">{exp.description}</p>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-600">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}