import './Home.css'
import profilePhoto from '../assets/FotoPerfil.jpeg'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/DavidAvalos14', icon: 'fa-brands fa-github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/angel-david-avalos-carrillo-831a96301/', icon: 'fa-brands fa-linkedin-in' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/davidavalos/', icon: 'fa-solid fa-code' },
  { label: 'Instagram', href: 'https://instagram.com/aangel_aavalos', icon: 'fa-brands fa-instagram' },
]

function Home() {
  return (
    <section className="home" id="home" aria-labelledby="home-name">
      <div className="home-inner">
        <div className="profile-board">
          <div className="profile-board-top"><span>PLAYER PROFILE</span><span>PORTFOLIO / 01</span></div>
          <div className="profile-heading">
            <div><p>THE DUGOUT</p><h1 id="home-name">Angel David Avalos Carrillo</h1><p>BACHELOR OF SYSTEMS ENGINEERING AT TECNM</p></div>
            <span className="profile-number" aria-hidden="true">14</span>
          </div>

          <div className="profile-content">
            <div className="profile-photo"><img src={profilePhoto} alt="Angel David Avalos Carrillo" /><span>ANGEL DAVID / ITL</span></div>
            <div className="profile-details">
              <div className="profile-table-heading"><span>PLAYER INFORMATION</span><span>DETAILS</span></div>
              <dl className="profile-table">
                <div><dt><i className="fa-solid fa-envelope" aria-hidden="true" /> Email</dt><dd><a href="mailto:angeldavidavaloscarrillo@gmail.com">angeldavidavaloscarrillo@gmail.com</a></dd></div>
                <div><dt><i className="fa-solid fa-phone" aria-hidden="true" /> Phone</dt><dd><a href="tel:+528715754593">+52 871 575 4593</a></dd></div>
                <div><dt><i className="fa-solid fa-location-dot" aria-hidden="true" /> Location</dt><dd>Torreón, Coahuila, México</dd></div>
              </dl>
              <div className="profile-links">
                <span>CONNECT</span>
                <div className="profile-socials">{socialLinks.map((link) => <a key={link.label} href={link.href} aria-label={link.label} title={link.label} target="_blank" rel="noreferrer"><i className={link.icon} aria-hidden="true" /></a>)}</div>
              </div>
              <a className="profile-download" href="/assets/docs/DavidAvalos_CV.pdf" download><i className="fa-solid fa-download" aria-hidden="true" /> Download CV <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="profile-board-bottom"><span>ANGEL DAVID AVALOS CARRILLO</span><span>TORREÓN, MÉXICO</span></div>
        </div>
      </div>
    </section>
  )
}

export default Home