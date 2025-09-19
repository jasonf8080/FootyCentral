import { createArray } from '../../utils/helpers'

const ClubCardLoader = () => {
  const loaderArray = createArray(20);

  return (
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 items-stretch">
        {loaderArray.map((item) => {
          return <div className='skeleton-loader w-full h-[170px] md:h-[200px]' key={item}></div>
        })}
       </div>
  )
}

export default ClubCardLoader
