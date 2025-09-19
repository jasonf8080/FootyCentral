import React from 'react'
import { leagues } from '../../utils/data'
import { Link } from 'react-router-dom'

const LeagueMenu = ({name, setShowMenu}: {name: string, setShowMenu:  React.Dispatch<React.SetStateAction<string | null>>}) => {
  return (
    <button 
    className='w-full absolute left-0 z-10 top-[100%] bg-[#1a1a1a] py-10 shadow-2xl border-t-2 border-t-black'
    onMouseEnter={() =>setShowMenu(name)}
    onMouseLeave={() => setShowMenu(null)}
    >
      <div className="container flex flex-wrap gap-4">
        {leagues.map((item, index) => {
          return ( 
            <Link to={`/league/${item.id}`} className='cursor-pointer'>
              <p className=' hover:bg-[#555] text-lg whitespace-nowrap px-4 py-2 bg-[#333] rounded-md'>
                {item.name}
              </p>
            </Link>
          )
        })}
      </div>
    </button>
  )
}

export default LeagueMenu
