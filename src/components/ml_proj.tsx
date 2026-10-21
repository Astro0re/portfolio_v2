import '../components/comp.css'

const models = [
    { name: 'Embryo/Balstocyst Grading Model', description: ' ', link: ' ' },
    { name: 'Lung Cancer/Disease Model', description: ' ', link: ' ' },
    { name: 'Heart Attack Model', description: ' ', link: ' ' },
]

function MlPro(){
    return (
        <div>
            {models.map((model) => (
                <div key={model.name}>
                    <h2>{model.name}</h2>
                    <p>{model.description}</p>
                    <a href={model.link}>Test Model</a>
                </div>
            ))}
        </div>
    )
}

export default MlPro
