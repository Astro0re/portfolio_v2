import { useState } from 'react'
import '../components/comp.css'
import DataPro from "./data_proj"
import SoftwarePro from "./software_proj"
import SciencePro from "./science_proj"
import MlPro from "./ml_proj"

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
        <>
            <h2>Projects</h2>
            <p>Now to the good stuff, these are various projects developed across different topics.</p>
            <p>With various languages and technologies used, these projects are a blend of different acquired knowledge.</p>
            <p>Click to reveal</p>
            {projectCategories.map((category, index) => <button
                key={category.name}
                type="button"
                className="px-5 m-2"
                onClick={() => setSelectedCategory(index)}
            >{category.name}</button>)}

            {/* Render the selected category as a React component beneath the buttons. */}
            {SelectedProjects && <SelectedProjects />}
        </>
    )
}

export default projects_sec
