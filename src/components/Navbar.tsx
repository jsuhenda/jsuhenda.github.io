import { useState, useEffect } from 'react'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'sidequests', label: 'Sidequests' },
  { id: 'me', label: 'Me' }
]

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    function handleScroll() {
      const offset = 250
      let currentSection = 'home'

      for (const section of sections) {
        const element = document.getElementById(section.id)

        if (element && element.getBoundingClientRect().top <= offset) {
          currentSection = section.id
        }
      }

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-6 bg-background/95 border-b border-white/5">

      <a href="#home" className="text-2xl font-bold">
        js<span className="text-accent">.</span>
      </a>

      <div className="flex gap-8 text-sm">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={
              activeSection === section.id
                ? 'location'
                : undefined
            }
            className={`relative transition-colors duration-300 ${activeSection === section.id
                ? 'text-accent'
                : 'text-muted hover:text-accent'
              }`}
          >
            {section.label}

            <span
              className={`absolute -bottom-2 left-0 h-0.5 w-full bg-accent rounded-full transition-transform duration-300 origin-left ${activeSection === section.id
                  ? 'scale-x-100'
                  : 'scale-x-0'
                }`}
            />
          </a>
        ))}
      </div>

    </nav>
  )
}

export default Navbar