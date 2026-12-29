
const softwareProjects = [
    { title: 'Client Relation Feature', description: ' ', link: ' ' },
]

function SoftwarePro(){
    return (
        <div className="project-grid">
            {softwareProjects.map((project) => (
                <article className="project-card" key={project.title}>
                    <div className="project-card-content">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <a href={project.link}>View app</a>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default SoftwarePro
