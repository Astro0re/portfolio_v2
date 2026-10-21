import '../components/comp.css'
import MpIMG from '../assets/proj_img/M_pox.jpeg'
import HdIMG from '../assets/proj_img/Heart_D.jpeg'

const dataProjects = [
    { project: 'MPOX Analysis', img: MpIMG, description: 'Analysis on', tools: 'R' },
    { project: 'Heart Attack Analysis', img: null, description: 'Analysis on', tools: 'Python' },
    { project: 'Heart Diseases Analysis', img: HdIMG, description: 'Analysis on', tools: 'SQL' },
]

function DataPro(){
    return (
        <div>
            {dataProjects.map((project) => (
                <div key={project.project}>
                    <h2>{project.project}</h2>
                    {project.img && <img src={project.img} alt={`${project.project} project`} />}
                    <p>{project.description}</p>
                    <p>{project.tools}</p>
                </div>
            ))}
        </div>
    )
}

export default DataPro
