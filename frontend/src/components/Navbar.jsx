import './Navbar.css'

const innings = [
  { number: '1', title: 'Home', section: 'Dugout', href: '#home' },
  { number: '2', title: 'Scouting Report', section: 'About Me', href: '#about' },
  { number: '3', title: 'Line Up', section: 'Projects', href: '#proyectos' },
  { number: '4', title: 'Scoreboard', section: 'Education', href: '#education' },
  { number: '5', title: 'Stats', section: 'Skills', href: '#skills' },
  { number: '6', title: 'Hall of Fame', section: 'Extras', href: '#extras' },
]

function Navbar() {
  return (
    <header className="scoreboard-header">
      <a className="scoreboard-brand" href="#home" aria-label="Angel Avalos, home">
        <span className="scoreboard-monogram">AD</span>
        <span className="scoreboard-name">ANGEL DAVID<br />AVALOS CARRILLO</span>
      </a>
      <nav className="scoreboard-nav" aria-label="Portfolio innings">
        {innings.map((inning) => (
          <a className="inning" href={inning.href} key={inning.number} aria-label={`${inning.title}, ${inning.section}`}>
            <span className="inning-number">{inning.number}</span>
            <span className="inning-title">{inning.title}</span>
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar