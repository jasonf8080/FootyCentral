import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { LiaTimesSolid } from "react-icons/lia";
import { toggleMenu } from '../features/clubs';
import { leagues, menuTeams } from '../utils/data';
import { type League } from '../utils/types';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import LeagueSelect from './LeagueSelect';
import { FaChevronRight } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';



const Menu = () => {
  const dispatch = useDispatch(); 
const navigate = useNavigate();

  const {activeLeague, showLeagues} = useSelector((state: RootState) => state.clubs);
  const [menuLeagues] = useState<League[]>(leagues);
  const [tempState, setTempState] = useState(false)

  // useEffect(() => {
  //   console.log('change')
  // }, [showLeagues])

  // useEffect(() => {
  //  console.log('change temp State', tempState)
  // }, [tempState])

  const closeMenu = (id: string) => {
    dispatch(toggleMenu())
     navigate(`/team/${id}`)
  }

  const [activeList, setActiveList] = useState<string>('')
  return (
    <div className='fade-gradient w-[100vw] h-[100vh] fixed top-0 left-0 z-[99]'>
   
        <div className="shadow-lg w-full shadow-black py-4">
          <div className="container relative">
            <button className="text-5xl" onClick={() => dispatch(toggleMenu())}><LiaTimesSolid/></button>
          </div>
        </div>

        <div className="min-h-full pt-6">
          <div className="container">
          <div className="grid grid-cols-[1fr,2fr] gap-20 mt-16">
            <div className='flex flex-col items-start text-2xl'>
              <Button text='teams' setActiveList={setActiveList}></Button>
              <Button text='leagues' setActiveList={setActiveList}></Button>
              <Button text='competitions' setActiveList={setActiveList}></Button>
            </div>


            <div className=''>
              {activeList === 'leagues' &&
              <>
                <div className="grid grid-cols-2">
                {leagues.map((item) => {
                  return <article key={item.id} className='flex text-xl mb-6' onClick={() => closeMenu(item.id)}>
                    <img src={item.image} className='w-[25px] h-[25px] mr-4'/>
                    <p>{item.name}</p>
                  </article>
                })}
                </div>
              </>}
              {activeList === 'teams' && 
               <>
                <div className="grid grid-cols-2">
                {menuTeams.map((item) => {
                  return <article key={item.id} className='flex text-xl mb-6' onClick={() => closeMenu(item.id)}>
                    <img src={item.image} className='w-[25px] h-[25px] mr-4'/>
                    <p>{item.name}</p>
                  </article>
                })}
                </div>
              </>}
            </div>
           
            
            </div>
          </div>
        </div>
        

    </div>
  )
}

interface ButtonProps {
  text: string;
  setActiveList: (text: string) => void; // Specify that setActiveList takes a string argument and returns nothing
}

const Button = ({ text, setActiveList }: ButtonProps) => {
  return (
    <div className="flex justify-between items-center min-w-full mb-6" onClick={() => setActiveList(text)}>
      <button className='capitalize'>{text}</button>
      <span className="text-2xl translate-y-[-5px]">
        <FaChevronRight />
      </span>
    </div>
  );
};

export default Menu 