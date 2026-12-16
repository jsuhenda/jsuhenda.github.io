import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Sidequests from './components/Sidequests'
import Me from './components/Me'
import Background from './components/Background'
import Footer from './components/Footer'
import Reveal from './components/Reveal'

function App() {
    return (
        <div className="relative isolate min-h-screen">
            <Background />

            <Navbar />

            <main>
                <Hero />

                <Reveal>
                  <Work />
                </Reveal>

                <Reveal>
                  <Sidequests />
                </Reveal>

                <Reveal>
                  <Me />
                </Reveal>

                <Footer />
            </main>
        </div>
    )
}

export default App