
const scienceProjects = [
    { name: 'Bio_code Repository', details: 'Code repository for biological functions' },
]

function SciencePro(){
    return (
        <div className="project-grid">
            {scienceProjects.map((project) => (
                <article className="project-card" key={project.name}>
                    <div className="project-card-content">
                        <h3>{project.name}</h3>
                        <p>{project.details}</p>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default SciencePro
