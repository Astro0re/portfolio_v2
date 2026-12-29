import { useState } from "react";

const exp_loc = ['Remedage', 'Medical ART Center', 'Babcock University'];

const exp = [{
        name : 'Remedage' ,
        role : 'Founder CEO',
        time : '',
        des : ''
    },
    {
        name : 'Medical ART Center',
        role : 'Data Analyst and Research Assistant',
        time : '2025 - 2026',
        des : [
            'Analysis of medical data to derive actionable insights, providing yearly summaries generating key business questions and plans, leading to a shiftin marketing strategies of clients worth around 60% oftotal clients.',
            'Created analysis presetfor subsequent analysis reducing future analysis time duration by 80%.' ,
            'Assistance in medicalresearch aimed to propose and improve treatment among national based clinics by analyzing proceeding results from experiments and providing visual aids to help showcase results.',
            'Feature creation to improve client satisfaction using programming tools, creating a database to derive future insights, with a projected return rate of 40% following better interactions following treatments.'
        ]
    },
    {
        name : 'Babcock University' ,
        role : ['Student Council Member', 'Final’s Reasearch Group Leader'],
        time : '',
        des : ['Worked with fellow executives to propose the setting up a cybercafé to the        SchoolAuthority, this was approved and the cybercafe was set up under my direction bringing solution and ease to the student populace.', 
        'Led cross-functionalteams to achieve project goals on time. Implemented quality control measures for equipments used during the experiment and ensured adherence to standards.'
        ]
    }]

function exp_sec(){
    // Keep the selected experience index in React state so each button controls the displayed entry.
    const [selectedExp, setSelectedExp] = useState<number | null>(null)
    return(
        <section className="section section-grid" id="experience">
            <div className="section-heading">
                <p className="eyebrow">Experience</p>
                <h2>Roles held</h2>
                <p>Selected roles from the past few years.</p>
            </div>
            <div className="section-content">
                <div className="tab-list" role="tablist" aria-label="Experience entries">
                        {exp_loc.map((location, index) => <button
                            key={location}
                            type="button"
                            onClick={() => setSelectedExp(index)}
                            id={location}
                            className="tab-button"
                            aria-pressed={selectedExp === index}
                        >{location}</button>)}
                </div>
                <div className="experience-output" id="exp_out">
                    {/* Show the entry selected by its matching button, including all supplied role and description text. */}
                    {selectedExp !== null && (() => {
                        const selected = exp[selectedExp]
                        const roles = Array.isArray(selected.role) ? selected.role : [selected.role]
                        const descriptions = Array.isArray(selected.des) ? selected.des : [selected.des]

                        return (
                            <article className="experience-entry">
                                <h2>{selected.name}</h2>
                                {roles.map((role, index) => <h3 key={`${role}-${index}`}>{role}</h3>)}
                                <p>{selected.time}</p>
                                {descriptions.map((description, index) => <p key={`${selected.name}-description-${index}`}>{description}</p>)}
                            </article>
                        )
                    })()}
                </div>
            </div>
        </section>
    )

};

export default exp_sec
