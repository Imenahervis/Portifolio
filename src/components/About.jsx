import about from '../assets/15.jpeg'

const About = ({ darkMode }) => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">

        {/* IMAGE */}
        <figure
          data-aos="fade-up"
          data-aos-delay="300"
          className="flex justify-center order-2 lg:order-1"
        >
          <div className="relative w-72 h-72 lg:w-96 lg:h-96">

            {/* Gradient Background */}
            <div className="absolute -inset-4 lg:-inset-6 bg-linear-to-r from-orange-500 via-orange-400 to-yellow-400 rotate-6 rounded-2xl"></div>

            {/* Image */}
            <img
              src={about}
              alt="About"
              data-aos="zoom-in"
              data-aos-delay="500"
              className="relative w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>
        </figure>

        {/* CONTENT */}
        <article
          data-aos="fade-left"
          data-aos-delay="300"
          className="text-center lg:text-left order-1 lg:order-2"
        >

          {/* Title */}
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-linear-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            About Me
          </h1>

          {/* Description */}
          <p
            className={`text-sm sm:text-base lg:text-lg xl:text-xl mb-6 sm:mb-8 leading-relaxed p-4 sm:p-6 rounded-xl backdrop-blur-sm ${
              darkMode ? 'text-gray-300 bg-orange-900/10' : 'text-gray-700 bg-orange-100'
            }`}
            data-aos="fade-up"
            data-aos-delay="500"
          >
            I am a passionate web developer focused on building modern,
            responsive, and user-friendly applications. I love turning ideas
            into real-world digital experiences using clean code and creative design.
          </p>

          {/* STATS */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-6 sm:mb-8">

            {/* Education */}
            <div className="text-center" data-aos="zoom-in" data-aos-delay="600">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-500">+18</div>
              <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Education
              </div>
            </div>

            {/* Experience */}
            <div className="text-center" data-aos="zoom-in" data-aos-delay="650">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-500">+10</div>
              <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Years Experience
              </div>
            </div>

            {/* Projects */}
            <div className="text-center" data-aos="zoom-in" data-aos-delay="700">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-500">+100</div>
              <div className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Projects Completed
              </div>
            </div>

          </div>

          {/* BUTTON */}
          <button
            className={`border-2 border-orange-500 inline-flex items-center justify-center py-2 px-6 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,165,0,0.7)] ${
              darkMode
                ? 'text-white bg-orange-500/10'
                : 'text-gray-800 bg-white'
            }`}
            data-aos="fade-up"
            data-aos-delay="800"
          >
            Learn More
          </button>

        </article>
      </div>
    </section>
  )
}

export default About