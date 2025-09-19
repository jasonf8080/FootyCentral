
import { createArray } from '../../utils/helpers'
import GameStatsHeader from '../Game/GameStatsHeader'

const GameStatsLoader = () => {
    const loaderArray = createArray(15)
  return (
    <>  
       <article className='h-[60px] md:h-[80px] bg-[#1a1a1a]'></article>
        {loaderArray.map((item) => {
            return <div key={item} className="bg-[#1a1a1a] h-[60px] md:h-[100px] flex  items-center justify-center w-full">
              <div className="h-8 w-[90%] mx-auto skeleton-loader"></div>
            </div>
        })}
    </>
  )
}

export default GameStatsLoader
