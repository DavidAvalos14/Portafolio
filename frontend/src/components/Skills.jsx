import './Skills.css'

const skillGroups = [
    { title: 'Languages', items: ['Java', 'C++', 'C#', 'Kotlin'] },
    { title: 'Web', items: ['React', 'HTML', 'CSS', 'Node.js'] },
    { title: 'Databases', items: ['MSSQL', 'MySQL', 'MongoDB'] },
    { title: 'Tools', items: ['GitHub', 'Docker', 'VS Code', 'Qt Creator'] },
]

function Skills() {
    return (
        <section className="stats-section" id="skills" aria-labelledby="stats-title">
            <div className="stats-wrap">
                <div className="stats-label"><span>05 / SKILLS</span><span>THE PLAYER STATS</span></div>
                <div className="stats-sheet">
                    <header className="stats-header"><div><span>PLAYER NO. 14 / THE TOOLKIT</span><h2 id="stats-title">Player Stats</h2></div><span className="stats-header-count">04 <small>CATEGORIES</small></span></header>
                    <div className="stats-table-heading"><span>CATEGORY</span><span>TECHNOLOGIES & TOOLS</span></div>
                    <dl className="stats-list">{skillGroups.map((group, index) => (
                        <div className="stats-row" key={group.title}>
                            <dt><span>{String(index + 1).padStart(2, '0')}</span>{group.title}</dt>
                            <dd><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
                        </div>
                    ))}</dl>
                    <footer className="stats-footer"><span>ANGEL DAVID AVALOS CARRILLO</span><span>TECNM / ITL</span></footer>
                </div>
            </div>
        </section>
    )
}

export default Skills