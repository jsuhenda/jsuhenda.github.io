function Me() {

    return (
        <section
            id="me"
            className="max-w-6xl mx-auto px-8 py-24 border-t border-neutral-800"
        >
            <p className="text-accent text-xs tracking-widest uppercase">
                03 / Me
            </p>

            <h2 className="text-4xl font-bold tracking-tight mt-4">
                A little about me.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mt-10 items-start">

                {/* Introduction */}
                <div className="md:col-span-3">

                    <h3 className="text-2xl font-medium">
                        Hi, I'm Jensen. I was born and raised in Jakarta and I
                        currently live in Vancouver. I'm a recent Statistics
                        graduate from the University of British Columbia.
                    </h3>

                    <div className="space-y-4 text-muted leading-relaxed mt-4">
                        <p>
                            What excites me most is using data to make
                            better decisions and understand how things work.
                        </p>

                        <p>
                            Through my experience in equity
                            research, I've helped develop financial models
                            and analyze industry trends, turning numbers
                            into meaningful insights.
                        </p>

                        <p>
                            I'm naturally curious and enjoy challenging
                            myself to learn something new, whether that's
                            exploring statistical models, building a new
                            project, or picking up a new hobby.
                        </p>

                        <p>
                            I believe there's always something new to learn,
                            and this website is a little collection of the
                            things I do, love, and discover along the way.
                        </p>
                    </div>

                </div>

                {/* Portrait */}
                <div className="md:col-span-2">
                    <img
                        src="/images/me.jpeg"
                        alt="Jensen Suhenda"
                        loading="lazy"
                        className="w-full aspect-3/4 object-cover rounded-xl"
                    />
                </div>

            </div>

        </section>
    )
}

export default Me