import GamingCard from './GamingCard'

function Life() {
    const interests = [
        {
            title: 'Tennis',
            description: 'Always chasing a better forehand.',
            image: '/images/tennis.jpeg'
        },
        {
            title: 'Music',
            description: 'From vinyl records to mixing beats.',
            image: '/images/music.jpeg'
        },
        {
            title: 'Nature',
            description: 'Touching grass.',
            image: '/images/nature.jpeg'
        }
    ]

    return (
        <section
            id="sidequests"
            className="max-w-6xl mx-auto px-8 py-24 border-t border-neutral-800"
        >
            <p className="text-accent text-xs tracking-widest uppercase">
                02 / Sidequests
            </p>

            <h2 className="text-4xl font-bold tracking-tight mt-4">
                Beyond the numbers.
            </h2>

            <p className="text-muted mt-4">
                A few things I enjoy outside of work.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

                {interests.map((interest) => (
                    <article
                        key={interest.title}
                        className="group border border-neutral-800 rounded-xl overflow-hidden hover:border-accent transition-colors duration-300"
                    >
                        <div className="aspect-square overflow-hidden bg-surface">
                            <img
                                src={interest.image}
                                alt={interest.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-medium">
                                {interest.title}
                            </h3>

                            <p className="text-muted text-sm mt-2">
                                {interest.description}
                            </p>
                        </div>
                    </article>
                ))}

                <GamingCard />

            </div>
        </section>
    )
}

export default Life