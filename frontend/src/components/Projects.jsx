import { useState } from 'react'
import './Projects.css'

const projects = [
    { number: '01', name: 'MLB Tracker', category: 'MOBILE DEVELOPMENT', description: 'A baseball companion built with Kotlin and live API data.', image: 'MLBTracker.jpeg', link: 'MLBTracker.html', tags: ['Kotlin', 'Android', 'API'] },
    { number: '02', name: 'Reservación de Canchas', category: 'FULL-STACK DEVELOPMENT', description: 'A web platform for managing sports court reservations.', image: 'ReservacionesCanchas.png', link: 'Reservaciones.html', tags: ['MongoDB', 'Express', 'React', 'Node.js'] },
    { number: '03', name: 'Kompilación Web', category: 'WEB DEVELOPMENT', description: 'A web project built with React, Vite, and C#.', image: 'KompilacionWeb.png', tags: ['React', 'Vite', 'C#'] },
    { number: '04', name: 'Kompilación', category: 'SOFTWARE DEVELOPMENT', description: 'A desktop database manager built with Java and MSSQL.', image: 'Kompilacion.png', link: 'Kompilacion.html', tags: ['Java', 'MSSQL'] },
    { number: '05', name: 'Calculadora de Subneteo', category: 'DESKTOP DEVELOPMENT', description: 'A subnetting calculator built with C++ and Qt Creator.', image: 'CalculadoraSubneteo.png', link: 'Subneteo.html', tags: ['C++', 'Qt'] },
]

const lineupSlots = [...projects, ...Array(Math.max(0, 9 - projects.length)).fill(null)].slice(0, 9)

function Projects() {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const selectedProject = projects[selectedIndex]

    return (
        <section className="lineup-section" id="proyectos" aria-labelledby="lineup-title">
            <div className="lineup-wrap">
                <div className="lineup-section-label"><span>03 / PROJECTS</span><span>SELECTED WORK</span></div>
                <div className="lineup-layout">
                    <div className="lineup-roster">
                        <div className="lineup-roster-header"><span>STARTING LINEUP</span><span>PORTFOLIO / 14</span></div>
                        <h2 id="lineup-title">The Lineup</h2>
                        <div className="lineup-column-headings" aria-hidden="true"><span>NO.</span><span>PROJECT</span><span>TECH</span></div>
                        <ol className="lineup-list" aria-label="Project lineup">
                            {lineupSlots.map((project, index) => (
                                <li key={index}>
                                    {project ? (
                                        <button className="lineup-entry" type="button" aria-pressed={selectedIndex === index} onClick={() => setSelectedIndex(index)}>
                                            <span className="lineup-entry-number">{project.number}</span>
                                            <span className="lineup-entry-name">{project.name}</span>
                                            <span className="lineup-entry-tech">{project.tags[0]}</span>
                                        </button>
                                    ) : (
                                        <div className="lineup-entry lineup-entry-empty"><span className="lineup-entry-number">{String(index + 1).padStart(2, '0')}</span><span className="lineup-entry-name">Available</span><span className="lineup-entry-tech">—</span></div>
                                    )}
                                </li>
                            ))}
                        </ol>
                        <div className="lineup-roster-footer"><span>AVALOS / TECNM</span><span>{projects.length} OF 9 SPOTS FILLED</span></div>
                    </div>

                    <article className="lineup-detail" aria-live="polite" aria-atomic="true">
                        <div className="lineup-detail-top"><span>PROJECT SPOTLIGHT</span><span>NO. {selectedProject.number}</span></div>
                        <div className="lineup-image"><img src={`/assets/img/${selectedProject.image}`} alt={`${selectedProject.name} project screenshot`} /></div>
                        <div className="lineup-detail-content">
                            <span className="lineup-category">{selectedProject.category}</span>
                            <h3>{selectedProject.name}</h3>
                            <p>{selectedProject.description}</p>
                            <div className="lineup-tags">{selectedProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                            {selectedProject.link ? <a className="lineup-detail-link" href={`/assets/projects/${selectedProject.link}`}>View project details <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></a> : <span className="lineup-pending">Project details coming soon</span>}
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}

export default Projects