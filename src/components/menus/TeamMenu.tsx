import React from 'react'
import { menuTeams } from '../../utils/data'
import { Link } from 'react-router-dom'

const TeamMenu = ({name, setShowMenu}: {name: string, setShowMenu:  React.Dispatch<React.SetStateAction<string | null>>}) => {
  return (
    <div 
    className='w-full absolute left-0 z-10 top-[100%] bg-[#1a1a1a] py-10 shadow-2xl border-t-2 border-t-black'
    onMouseEnter={() =>setShowMenu(name)}
    onMouseLeave={() => setShowMenu(null)}
    >
      <div className="container flex flex-wrap gap-4">
        {menuTeams.map((item, index) => {
          return ( 
             <Link to={`/team/${item.id}/schedule`}
              className='cursor-pointer hover:bg-[#555] text-lg whitespace-nowrap px-4 py-2 bg-[#333] rounded-md flex'>
                <img 
                src={item.image} alt=""
                className="w-[30px] h-[30px] mr-2"  />

                <p className=''>
                  {item.name}
                </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default TeamMenu
