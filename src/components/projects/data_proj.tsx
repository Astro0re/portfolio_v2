import MpIMG from '../../assets/proj_img/M_pox.jpeg'
import HdIMG from '../../assets/proj_img/Heart_D.jpeg'

const dataProjects = [
    { project: 'MPOX Analysis', img: MpIMG, description: 'Analysis on', tools: 'R' },
    { project: 'Heart Attack Analysis', img: null, description: 'Analysis on', tools: 'Python' },
    { project: 'Heart Diseases Analysis', img: HdIMG, description: 'Analysis on', tools: 'SQL' },
]

function DataPro(){
    return (
        <div className="project-grid">
            {dataProjects.map((project) => (
                <article className="project-card" key={project.project}>
                    {project.img && <img className="project-image" src={project.img} alt={`${project.project} project`} />}
                    <div className="project-card-content">
                        <h3>{project.project}</h3>
                        <p>{project.description}</p>
                        <p className="project-meta">{project.tools}</p>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default DataPro
