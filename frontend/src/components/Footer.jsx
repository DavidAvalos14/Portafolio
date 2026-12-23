import './Footer.css'

const currentYear = new Date().getFullYear()

const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/DavidAvalos14', icon: 'fa-brands fa-github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/angel-david-avalos-carrillo-831a96301/', icon: 'fa-brands fa-linkedin-in' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/davidavalos/', icon: 'fa-solid fa-code' },
]

function Footer() {
    return (
        <footer className="site-footer" id="contact">
            <div className="footer-wrap">
                <div className="footer-top"><span>FINAL / 9TH INNING</span><span>TORREÓN, MÉXICO</span></div>
                <div className="footer-main">
                    <div className="footer-identity"><strong>Angel David Avalos Carrillo</strong><a href="mailto:angeldavidavaloscarrillo@gmail.com">angeldavidavaloscarrillo@gmail.com</a></div>
                    <nav className="footer-socials" aria-label="Social links">{socialLinks.map((link) => <a key={link.label} href={link.href} aria-label={link.label} title={link.label}><i className={link.icon} aria-hidden="true" /></a>)}</nav>
                    <a className="footer-back" href="#home" aria-label="Back to top" title="Back to top"><i className="fa-solid fa-arrow-up" aria-hidden="true" /></a>
                </div>
                <div className="footer-bottom"><span>© {currentYear} ANGEL DAVID AVALOS CARRILLO</span><span>PORTFOLIO / 14</span></div>
            </div>
        </footer>
    )
}

export default Footer