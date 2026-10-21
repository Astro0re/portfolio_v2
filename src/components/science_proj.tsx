import '../components/comp.css'

const scienceProjects = [
    { name: 'Bio_code Repository', details: 'Code repository for biological functions' },
]

function SciencePro(){
    return (
        <div>
            {scienceProjects.map((project) => (
                <div key={project.name}>
                    <h2>{project.name}</h2>
                    <p>{project.details}</p>
                </div>
            ))}
        </div>
    )
}

export default SciencePro
