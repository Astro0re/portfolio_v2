const skill = ['Python', 'R', 'HTML/CSS', 'Javascript', 'SQL']

function info_sec(){
    return(
        <section className="section section-grid" id="about">
            <div className="section-heading">
                <p className="eyebrow">About</p>
                <h2>About me</h2>
            </div>
            <div className="section-content">
                <p>Right now I am collaborating with my work partner to develop healthcare solutions for providers. If they can think it, we can build it or attempt to. <a href="https://remedage.vercel.app/">Remedage</a></p>
                <p>I have worked with professionals to research and analyze data, developing technical solutions that turn insights into useful decisions.</p>
                <p>Skills and technologies I work with:</p>
                <ul className="skill-list">
                    {skill.map(skillName => <li key={skillName}>{skillName}</li>)}
                </ul>
                <p>In my spare time I take on outdoor challenges, enjoy music and literature, and look at the sky.</p>
            </div>
        </section>
    )
};



export default info_sec
