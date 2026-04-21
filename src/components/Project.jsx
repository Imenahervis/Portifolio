import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"
import project1 from '../assets/project1.jpg'
import project2 from '../assets/project2.jpg'
import project3 from '../assets/project3.jpg'
import project4 from '../assets/project4.jpg'
import project5 from '../assets/project5.jpg'

const Projects = ({ darkMode }) => {

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      desc: 'A modern online store with payment integration and responsive UI.',
      image: project1,
      tags: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Fitness Tracker App',
      desc: 'Track workouts, calories, and fitness progress in real time.',
      image: project2,
      tags: ['React Native', 'Firebase']
    },
    {
      id: 3,
      title: 'Content Generator',
      desc: 'AI-powered tool to generate content automatically.',
      image: project3,
      tags: ['Python', 'OpenAI']
    },
    {
      id: 4,
      title: 'Dashboard',
      desc: 'Analytics dashboard with charts and data visualization.',
      image: project4,
      tags: ['Vue.js', 'Chart.js']
    },
    {
      id: 5,
      title: 'Task Management',
      desc: 'Organize and manage tasks efficiently.',
      image: project5,
      tags: ['Laravel', 'Vue.js']
    },
    {
      id: 6,
      title: 'Cyber Security',
      desc: 'Security-focused platform with monitoring tools.',
      image: project4,
      tags: ['Next.js', 'Three.js']
    },
  ]

  return (
    <section
      id="projects"
      style={{
        backgroundColor: darkMode ? '#111827' : '#f9fafb'
      }}
      className="py-16"
    >
      <div className="container mx-auto px-5">

        {/* Heading */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            My{' '}
            <span
              style={{
                background: 'linear-gradient(to right, #f97316, #f59e0b)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent'
              }}
            >
              Projects
            </span>
          </h2>

          <p
            className="max-w-xl mx-auto"
            style={{
              color: darkMode ? '#d1d5db' : '#6b7280'
            }}
          >
            A showcase of my recent work and creative projects.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              style={{
                background: darkMode
                  ? 'linear-gradient(to bottom right, #1f2937, #111827)'
                  : 'linear-gradient(to bottom right, #ffffff, #f9fafb)',
                borderColor: darkMode ? '#374151' : '#e5e7eb'
              }}
              className="group rounded-xl border overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-orange-500/10"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >

              {/* Image */}
              <div className="h-44 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">

                <h3
                  className="text-lg font-bold mb-2"
                  style={{
                    color: darkMode ? 'white' : '#1f2937'
                  }}
                >
                  {project.title}
                </h3>

                <p
                  className="text-sm mb-3"
                  style={{
                    color: darkMode ? '#d1d5db' : '#6b7280'
                  }}
                >
                  {project.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      style={{
                        backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                        color: darkMode ? '#d1d5db' : '#6b7280'
                      }}
                      className="px-2 py-1 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">

                  {/* Code */}
                  <a
                    href="#"
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm rounded-lg transition-all hover:opacity-90"
                    style={{
                      backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                      color: darkMode ? 'white' : '#374151'
                    }}
                  >
                    <FaGithub />
                    Code
                  </a>

                  {/* Demo */}
                  <a
                    href="#"
                    style={{
                      background: 'linear-gradient(to right, #f97316, #f59e0b)'
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-white text-sm rounded-lg hover:shadow-lg hover:shadow-orange-500 transition-all"
                  >
                    <FaExternalLinkAlt />
                    Demo
                  </a>

                </div>

              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <a
            href="#"
            style={{
              background: 'linear-gradient(to right, #f97316, #f59e0b)'
            }}
            className="inline-flex items-center gap-2 px-6 py-3 text-white text-sm rounded-lg hover:shadow-lg hover:shadow-orange-500 transition-all"
          >
            <FaGithub />
            View All Projects
            <FaExternalLinkAlt />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Projects