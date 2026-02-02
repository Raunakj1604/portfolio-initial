export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="mb-12 text-center">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-700 mb-4">
              I’m a computer engineering student with a strong interest in web development and building real-world applications. I enjoy working with  technologies like React, JavaScript, and Node.js to create clean, responsive, and user-friendly web experiences.
            </p>
            <p className="text-gray-700 mb-4">
              My journey into development started with curiosity about how websites work, which gradually turned into building projects and learning by doing. I focus on writing simple, maintainable code and constantly improving my problem-solving skills.
            </p>
            <p className="text-gray-700">
              Apart from coding, I enjoy exploring new tools, learning about software architecture, and working on personal projects that help me grow as a developer.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h3 className="text-xl mb-6">Quick Facts</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">▪</span>
                <span className="text-gray-700"> Computer Engineering Student</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">▪</span>
                <span className="text-gray-700">learning in Full-Stack Web Development</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">▪</span>
                <span className="text-gray-700">Actively building projects & learning new technologies</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">▪</span>
                <span className="text-gray-700">Open to internships and entry-level opportunities</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
