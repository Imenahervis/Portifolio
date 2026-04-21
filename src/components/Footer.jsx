import { FaGithub, FaTwitter, FaInstagram } from "react-icons/fa"

const Footer = ({ darkMode }) => {
  const currentyear = new Date().getFullYear()

  return (
    <footer
      style={{
        background: darkMode
          ? 'linear-gradient(to bottom, #000000, #111827)'
          : 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)',
        borderColor: darkMode ? '#374151' : '#d1d5db'
      }}
      className="border-t"
    >
      <div className="container mx-auto px-4 py-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left Side */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 text-orange-500">
              My Portfolio
            </h3>

            <p
              className="text-sm"
              style={{
                color: darkMode ? '#9ca3af' : '#6b7280'
              }}
            >
              © {currentyear} My Portfolio. Built with creativity and code.
            </p>
          </div>

          {/* Right Side - Social Links */}
          <div className="flex gap-5 text-lg">

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500 hover:scale-110 transition-all"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500 hover:scale-110 transition-all"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-500 hover:scale-110 transition-all"
            >
              <FaInstagram />
            </a>

          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer