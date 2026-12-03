import AeroShards from './AeroShards';
import Header from './Header';
function Home(){
    return(
     <>
     <Header/>
     <h1 className="mid">Welcome To HomePage</h1>

<div style={{ width: '100%', height: '500px', position: 'relative' }}>
  <AeroShards
    shardColor="#896ABD"
    accentColor="#A855F7"
    placement="full"
    material="glass"
    markers="plus"
    count={1500}
    depthOfField={0.75}
    vignette={0.3}
    mouseInteraction
    pulseOnClick
    holdToGather
    lightMode={false}
    shardSize={1.2}
    spread={1.5}
    twist={1}
    billow={1}
    speed={1}
    scale={1.2}
    glow={0.35}
    grain={0.06}
    intro
    mouseStrength={0.6}
    parallax={0.5}
    paused={false}
/>
</div>
     </>
    )
}
export default Home;