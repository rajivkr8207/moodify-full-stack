import FaceExpression from '../../faceexpression/pages/FaceExpression'
import Player from '../components/Player'
import MusicPlayer from '../components/Player'
import { useSong } from '../hooks/useSong'

const Home = () => {
  const {handleGetSong} = useSong()
  
  return (
    <div>
        <FaceExpression handleGetSong={handleGetSong} />
        <Player />
    </div>
  )
}

export default Home