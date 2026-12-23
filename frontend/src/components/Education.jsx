import './Education.css'

function Education() {
    return (
        <section className="education-section" id="education" aria-labelledby="education-title">
            <div className="education-wrap">
                <div className="education-label"><span>04 / EDUCATION</span><span>THE SCOREBOARD</span></div>
                <div className="education-board">
                    <div className="education-board-top"><span>ACADEMIC SCOREBOARD</span><span>PLAYER NO. 14</span></div>
                    <div className="education-board-heading"><div><span>THE PROGRAM</span><h2 id="education-title">Computer Systems Engineering</h2></div><span className="education-board-number" aria-hidden="true">04</span></div>
                    <div className="education-board-grid">
                        <div className="education-institution"><span>INSTITUTION</span><strong>Instituto Tecnológico de la Laguna</strong><p>Tecnológico Nacional de México</p></div>
                        <dl className="education-dates"><div><dt>START</dt><dd>08 / 2022</dd></div><div><dt>EXPECTED</dt><dd>08 / 2027</dd></div></dl>
                    </div>
                    <div className="education-board-bottom"><span>TORREÓN, COAHUILA, MÉXICO</span><span>TECNM / ITL</span></div>
                </div>
            </div>
        </section>
    )
}

export default Education