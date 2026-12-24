import './HallOfFame.css'

const achievements = [
    {
        title: 'HackaTEC Nacional 2026',
        image: 'HackNac2026.jpeg',
        description: 'First place at the national stage of HackaTEC 2026 in Puebla, as a member of Los Mecanimales. The team participated in the Emerging Technologies challenge with a cybersecurity telematics detection system for Volvo.',
    },
    {
        title: 'HackaTEC Regional 2026',
        image: 'HackReg2026.jpg',
        description: 'Second place at the regional stage of HackaTEC 2026 in Ciudad Madero, Tamaulipas, as a member of Los Mecanimales in the Emerging Technologies challenge.',
    },
    {
        title: 'HackaTEC Nacional',
        image: 'HackTecNacional.jpeg',
        description: 'In the national round, held in Pachuca City, we repeated the achievement during an extended 48-hour competition. We developed the third-best proposal for CONABIO with our project “SIMBA,” which combined a Raspberry-based microcontroller system with a remote management platform based on NixOS Linux. As a result, we earned 3rd place nationally, marking one of the best experiences of my life.',
    },
    {
        title: 'HackaTEC Regional',
        image: 'HackTecRegional.jpeg',
        description: 'In 2025, together with five teammates and close friends, I began participating in hackathons. As our first experience, we took part in an event organized by the Tecnológico Nacional de México, where we qualified for the regional round held in Durango City. We competed for 36 hours in the “Emerging Technologies” category and achieved 3rd place regionally with our project “EcoHydra,” earning an invitation to the national round.',
    },
    {
        title: 'HackMTY 2025',
        image: 'HACKMTY2025.jpg',
        description: 'By the end of the year, we had participated in a total of four hackathons, each one more challenging and longer than the previous. Without a doubt, one of the most incredible experiences was HackMTY, the largest hackathon in Latin America, held at ITESM Monterrey Campus and sponsored by MLH and other companies. We participated in the Banorte Challenge; although we did not win a prize, the experience of spending an entire weekend at ITESM Monterrey was truly unforgettable.',
    },
    {
        title: 'ICPC 2026',
        image: 'ICPC2026.jpeg',
        description: 'ICPC 2026 results for Instituto Tecnológico de la Laguna’s team, Discípulos de Ciseña Again.',
    },
    {
        title: 'ICPC 2025',
        image: 'ICPC2025.png',
        description: 'This is a highly challenging contest in which students from across the country attempt to qualify. In the 2025 edition, we achieved a better performance by solving two additional problems and finished in 196th place nationally, now competing under the name “Clean & Build.”',
    },
    {
        title: 'ICPC 2024',
        image: 'ICPC2024.png',
        description: 'Like the Coding Cup, this is a competitive programming event and is considered the most important competition among university students. Together with my team, “Ciseña’s Discípulos,” we achieved 201st place nationally in our first experience attempting to qualify for the Gran Premio de México National Round.',
    },
    {
        title: 'Coding Cup 2025',
        image: 'CodingCup2025.png',
        description: 'In the 2025 edition, now held under the name “Clean & Build,” our team did not achieve our best performance and placed 112th nationally.',
    },
    {
        title: 'Coding Cup 2024',
        image: 'CodingCup2024.jpg',
        description: 'The Coding Cup is a competition organized by ITSur for all institutions within TecNM. As a student of ITL, I participated in the 2024 edition and achieved an honorable 34th place among all TecNM institutions as a member of the team “Ciseña’s Discípulos.”',
    },
]

function HallOfFame() {
    return (
        <section className="hall-section" id="extras" aria-labelledby="hall-title">
            <div className="hall-wrap" id="experience">
                <div className="hall-label"><span>06 / EXTRAS</span><span>COMPETITIONS & RECOGNITIONS</span></div>
                <div className="hall-heading"><div><span>THE EXTRA INNINGS</span><h2 id="hall-title">Hall of Fame</h2></div><p>Moments on and off the field.</p></div>
                <div className="hall-gallery">
                    {achievements.map((achievement) => (
                        <article className="hall-plaque" key={achievement.title}>
                            <a className="hall-photo" href={`/assets/img/${achievement.image}`} target="_blank" rel="noreferrer" aria-label={`View ${achievement.title} image`}>
                                <img src={`/assets/img/${achievement.image}`} alt={`${achievement.title} recognition`} loading="lazy" />
                            </a>
                            <div className="hall-plaque-text"><h3>{achievement.title}</h3><div className="hall-rule" aria-hidden="true" /><p>{achievement.description}</p></div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HallOfFame