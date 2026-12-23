
import './AboutMe.css'

const profileFacts = [
    { label: 'Based in', value: 'Torreón, Coahuila' },
    { label: 'Education', value: 'Systems Engineering, TecNM' },
    { label: 'Languages', value: 'Spanish & English' },
    { label: 'Interests', value: 'Baseball & competition' },
]

function AboutMe() {
    return (
        <section className="scouting-section" id="about" aria-labelledby="scouting-title">
            <div className="scouting-wrap">
                <div className="scouting-section-label"><span>02 / ABOUT ME</span><span>THE SCOUTING REPORT</span></div>
                <article className="scouting-report">
                    <header className="scouting-header">
                        <div><p>PLAYER PROFILE / TECNM</p><h2 id="scouting-title">Scouting Report</h2></div>
                        <div className="scouting-number"><span>PLAYER NO.</span><strong>14</strong></div>
                    </header>

                    <div className="scouting-identity">
                        <div><span>NAME</span><h3>Angel David Avalos Carrillo</h3></div>
                        <div><span>FIELD</span><strong>Software Development</strong></div>
                    </div>

                    <div className="scouting-body">
                        <div className="scouting-overview">
                            <div className="scouting-subheading"><span>01</span><h4>Player Overview</h4></div>
                            <p>I'm a Computer Systems Engineering student at Tecnológico Nacional de México. I enjoy turning ideas into useful software, learning new technologies, and taking on challenges that push me to grow.</p>
                            <p>From building applications to competing in hackathons and programming contests, I bring curiosity, commitment, and a team-first mindset to everything I do.</p>
                            <div className="scouting-traits" aria-label="Strengths"><span>Quick learner</span><span>Teamwork</span><span>Problem solving</span></div>
                        </div>
                    </div>

                    <div className="scouting-facts"><div className="scouting-subheading"><span>02</span><h4>Player Details</h4></div><dl>{profileFacts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl></div>
                    <footer className="scouting-footer"><span>SCOUTING REPORT / NO. 14</span></footer>
                </article>
            </div>
        </section>
    )
}

export default AboutMe