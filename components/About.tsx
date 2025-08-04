'use client';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With 5+ years of experience in software development and design, I specialize in creating 
            user-centered solutions that bridge the gap between functionality and aesthetics.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src="https://readdy.ai/api/search-image?query=Modern%20creative%20workspace%20with%20design%20tools%2C%20sketches%2C%20laptop%2C%20coffee%2C%20plants%2C%20natural%20lighting%2C%20minimalist%20aesthetic%2C%20professional%20developer%20environment%2C%20inspiring%20and%20organized%20setup%2C%20contemporary%20design&width=600&height=400&seq=about-workspace&orientation=landscape"
              alt="Creative Workspace"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
          
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">My Journey</h3>
            <p className="text-gray-600 leading-relaxed">
              Started as a self-taught developer with a passion for problem-solving, I've evolved into 
              a versatile professional who understands both the technical and creative aspects of 
              digital product development.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I believe in continuous learning and staying updated with the latest technologies and 
              design trends. My approach combines analytical thinking with creative vision to deliver 
              solutions that not only work flawlessly but also provide exceptional user experiences.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-trophy-line text-xl text-white"></i>
                </div>
                <h4 className="font-semibold text-gray-900">50+</h4>
                <p className="text-gray-600 text-sm">Projects Completed</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-team-line text-xl text-white"></i>
                </div>
                <h4 className="font-semibold text-gray-900">25+</h4>
                <p className="text-gray-600 text-sm">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}