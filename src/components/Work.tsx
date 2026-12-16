import ProjectCard from './ProjectCard'

function Work() {
    return (
        <section
            id="work"
            className="max-w-6xl mx-auto px-8 py-24 border-t border-neutral-800"
        >
            <p className="text-accent text-xs tracking-widest uppercase">
                01 / Work
            </p>

            <h2 className="text-4xl font-bold tracking-tight mt-4">
                Selected projects.
            </h2>

            <p className="text-muted mt-4">
                A collection of things I've built, explored,
                and learned from.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

                <ProjectCard
                    title="Stock Market Data Warehouse"
                    description="A financial data warehouse for analyzing Magnificent Seven equities."
                    technologies={["Python", "PostgreSQL", "ETL", "SQLAlchemy"]}
                    link="https://github.com/jsuhenda/stock-market-data-warehouse"
                />

                <ProjectCard
                    title="Rossmann Sales Forecasting"
                    description="Time series analysis and retail sales forecasting."
                    technologies={["Statistics", "Time Series", "Forecasting"]}
                    link="https://github.com/samintisar/stat443-timeseries-project"
                />

                <ProjectCard
                    title="Bayesian Tennis Skill Model"
                    description="Exploring player ability through Bayesian statistical modeling."
                    technologies={["Bayesian Statistics", "Statistical Modeling"]}
                    link="https://github.com/jsuhenda/bayesian-tennis-model"
                />

            </div>
        </section>
    )
}

export default Work