import { SpookyProvider } from './context/SpookyContext';
import { GhostCursor } from './components/effects/GhostCursor';
import { Cobwebs } from './components/effects/Cobwebs';
import { Lightning } from './components/effects/Lightning';
import { BloodDrip } from './components/effects/BloodDrip';
import { SpiderCrawl } from './components/effects/SpiderCrawl';
import { JumpScare } from './components/effects/JumpScare';
import { Pumpkins } from './components/effects/Pumpkins';
import { AmbientFlicker } from './components/effects/AmbientFlicker';
import { CreepyEyes } from './components/effects/CreepyEyes';
import { HorrorGirl } from './components/effects/HorrorGirl';
import { StaticNoise } from './components/effects/StaticNoise';
import { CrawlingHands } from './components/effects/CrawlingHands';
import { HorrorSoundManager } from './components/effects/HorrorSoundManager';
import { CreepyMessages } from './components/effects/CreepyMessages';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Landing } from './components/sections/Landing';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { SettingsPanel } from './components/ui/SettingsPanel';
import { LoadingScreen } from './components/ui/LoadingScreen';

function App() {
  return (
    <SpookyProvider>
      <LoadingScreen />
      <div className="relative min-h-screen bg-[#050505]">
        {/* Horror Sound System */}
        <HorrorSoundManager />
        
        {/* Global Effects */}
        <GhostCursor />
        <Cobwebs />
        <Lightning />
        <BloodDrip />
        <SpiderCrawl />
        <JumpScare />
        <Pumpkins />
        <AmbientFlicker />
        <CreepyEyes />
        <HorrorGirl />
        <StaticNoise />
        <CrawlingHands />
        <CreepyMessages />

        {/* Layout */}
        <Header />
        
        <main>
          <Landing />
          <About />
          <Projects />
          <Contact />
        </main>

        <Footer />

        {/* Settings */}
        <SettingsPanel />
      </div>
    </SpookyProvider>
  );
}

export default App;
