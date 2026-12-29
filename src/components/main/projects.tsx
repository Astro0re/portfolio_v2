import { useState } from 'react'
import DataPro from "../projects/data_proj"
import SoftwarePro from "../projects/software_proj"
import SciencePro from "../projects/science_proj"
import MlPro from "../projects/ml_proj"

const projectCategories = [
    { name: 'Data', component: DataPro },
    { name: 'Software', component: SoftwarePro },
    { name: 'Machine Learning', component: MlPro },
    { name: 'Science', component: SciencePro },
]

function projects_sec(){
    // Track which project category was chosen so only that category's component is rendered.
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
    const SelectedProjects = selectedCategory === null
        ? null
        : projectCategories[selectedCategory].component

    return(
        <section className="section section-grid" id="projects">
            <div className="section-heading">
                <p className="eyebrow">Projects</p>
                <h2>Selected work</h2>
                <p>Projects across data, software, machine learning, and science.</p>
            </div>
            <div className="section-content">
                <div className="tab-list" role="tablist" aria-label="Project categories">
                    {projectCategories.map((category, index) => <button
                        key={category.name}
                        type="button"
                        className="tab-button"
                        aria-pressed={selectedCategory === index}
                        onClick={() => setSelectedCategory(index)}
                    >{category.name}</button>)}
                </div>
                <div className="project-output">
                    {SelectedProjects && <SelectedProjects />}
                </div>
            </div>
        </section>
    )
}

export default projects_sec
