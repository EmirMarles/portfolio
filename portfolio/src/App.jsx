import GitHubLogo from '../../portfolio/public/assets/images/icon-github.svg'
import LinkdnLogo from '../../portfolio/public/assets/images/icon-linkedin.svg'
import FrontendMentorLogo from '../../portfolio/public/assets/images/icon-frontend-mentor.svg'

import ImageProfile from '../../portfolio/public/assets/images/image-profile-desktop.webp'

function App() {
  return (
    <main>
      <header className='head'>
        <h2>emir marles</h2>
        <div className="logos">
          <img src={GitHubLogo} alt="github logo" />
          <img src={LinkdnLogo} alt="linkdn logo" />
          <img src={FrontendMentorLogo} alt="" />
        </div>
      </header>

      <section className='greetings'>
        <div className="left-side">
          <h1 className='greet'>
            Nice to meet you! I'm Emir Marles
          </h1>
          <p>based in Kg, I'm a front-end developer passionate about building accessible web-apps that users love</p>
          <button className='contact'>Contact Me!</button>
        </div>
        <div className="right-side">
          <img src={ImageProfile} alt="" />
        </div>
      </section>
    </main>
  )
}

export default App
