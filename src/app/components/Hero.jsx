import { Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 py-20">
      <div className="w-full max-w-4xl text-center">
        <div className="mb-6">
          <h1 className="mb-4 text-4xl font-bold">
            Hi, I'm <span className="text-blue-600">Raunak Jain</span>
          </h1>

          <p className="mb-2 text-xl text-gray-600">
            React Developer
          </p>

          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            I build elegant, performant web applications with modern technologies.
            Passionate about creating seamless user experiences and writing clean code.
          </p>
        </div>

        {/* Call to Action Buttons */}
        <div className="mb-8 flex justify-center gap-4">
          <a
            href="#projects"
            className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="rounded border border-gray-300 px-6 py-2 text-gray-700 hover:bg-gray-100"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4">
          <a
            href="https://github.com/Raunakj1604/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900"
          >
            <Github className="h-6 w-6" />
            <span className="sr-only">GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/raunak-jain-45551826b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900"
          >
            <Linkedin className="h-6 w-6" />
            <span className="sr-only">LinkedIn</span>
          </a>

          <a
            href="mailto:raunakj1604@gmail.com"
            className="text-gray-600 hover:text-gray-900"
          >
            <Mail className="h-6 w-6" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}
