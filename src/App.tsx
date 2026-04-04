import { SlideEngine } from '@/engine/SlideEngine'
import { NavigationBar } from '@/engine/NavigationBar'
import { RewindEffect } from '@/engine/RewindEffect'
import { AudioToggle } from '@/components/AudioToggle'
import { useSlideNavigation } from '@/engine/useSlideNavigation'
import { useAutoplay } from '@/hooks/useAutoplay'
import { useAudioManager } from '@/hooks/useAudioManager'
import { usePreloader } from '@/hooks/usePreloader'

function App() {
  useSlideNavigation()
  useAutoplay()
  useAudioManager()
  usePreloader()

  return (
    <div className="relative bg-black" style={{ width: '100vw', height: '100vh' }}>
      <SlideEngine />
      <NavigationBar />
      <RewindEffect />
      <AudioToggle />
    </div>
  )
}

export default App
