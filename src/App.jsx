import AnimationControls from './components/AnimationControls'
import DancingCat from './components/DancingCat'
import Layout from './components/Layout'
import { useAnimation } from './hooks/useAnimation'

export default function App() {
  const { beat, ...animation } = useAnimation()

  return (
    <Layout>
      <DancingCat
        playing={animation.playing}
        dance={animation.dance}
        beat={beat}
        onToggle={animation.toggle}
      />
      <AnimationControls {...animation} />
    </Layout>
  )
}
