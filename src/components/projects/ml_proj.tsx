
const models = [
    { name: 'Embryo/Balstocyst Grading Model', description: ' ', link: ' ' },
    { name: 'Lung Cancer/Disease Model', description: ' ', link: ' ' },
    { name: 'Heart Attack Model', description: ' ', link: ' ' },
]

function MlPro(){
    return (
        <div className="project-grid">
            {models.map((model) => (
                <article className="project-card" key={model.name}>
                    <div className="project-card-content">
                        <h3>{model.name}</h3>
                        <p>{model.description}</p>
                        <a href={model.link}>Test model</a>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default MlPro
