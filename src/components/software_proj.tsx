import '../components/comp.css'

const softwareProjects = [
    { title: 'Client Relation Feature', description: ' ', link: ' ' },
]

function SoftwarePro(){
    return (
        <div>
            {softwareProjects.map((project) => (
                <div key={project.title}>
                    <h2>{project.title}</h2>
                    <p>{project.description}</p>
                    <a href={project.link}>View App</a>
                </div>
            ))}
        </div>
    )
}

export default SoftwarePro
