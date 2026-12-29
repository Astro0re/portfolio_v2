import './App.css'
import NavSec from './components/navigation'
import HeadSec from './components/main/header'
import InfoSec from './components/main/info'
import ExpSec from './components/main/exp'
import ProjectsSec from './components/main/projects'

function App() {
  return (
    <div className="site-shell">
      <NavSec />
      <main>
        <HeadSec />
        <InfoSec />
        <ExpSec />
        <ProjectsSec />
      </main>
      <footer className="site-footer">
        <p>Built and designed by Oreofeoluwa Fesobi.</p>
        <p>All rights reserved. ©</p>
      </footer>
    </div>
  )
}

export default App
