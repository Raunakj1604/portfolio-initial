import { Code2, Database, Globe, Palette, Server, Smartphone } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Globe,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "Python", "Django", "REST APIs"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "Redis", "Firebase", "MySQL"],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    skills: ["React Native", "Expo", "Mobile UI/UX", "App Store Deployment"],
  },
  {
    title: "Design",
    icon: Palette,
    skills: ["Figma", "Adobe XD", "UI/UX Design", "Responsive Design"],
  },
  {
    title: "Tools",
    icon: Code2,
    skills: ["Git", "Docker", "AWS", "CI/CD", "Jest"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-50 py-20 px-4">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-bold">
          Skills & Technologies
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          A comprehensive toolkit for building modern, scalable applications from
          frontend to backend.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-2">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center text-gray-700"
                    >
                      <span className="mr-3 h-2 w-2 rounded-full bg-blue-600"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
