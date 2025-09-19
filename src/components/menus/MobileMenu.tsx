import React, { useState } from 'react'
import { FaPlus, FaMinus } from 'react-icons/fa6';
import { LiaTimesSolid } from "react-icons/lia";
import { handleOnChangeSearchTerm } from '../../features/search';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import Searchbar from '../Searchbar';
import MobileTeams from './MobileTeams'
import MobileLeagues from './MobileLeagues';
import { setShowMobileMenu } from '../../features/menu';
import { AnimatePresence } from 'framer-motion';

const MobileMenu = () => {
   const dispatch = useDispatch();

   const {navbarSearchTerm} = useSelector((state: RootState) => state.playerSearch);
   const [activeMenu, setActiveMenu] = useState<'leagues' | 'teams' | null>(null)


  return (
    <aside className='md:hidden overflow-hidden fixed top-0 left-0 bg-[#1a1a1a] w-[100vw] h-[100vh] z-20 flex flex-col'>
        
        <div className='w-[90%] mx-auto flex justify-end py-4'>
            <span className='text-[40px]' onClick={() => dispatch(setShowMobileMenu())}>
                <LiaTimesSolid />
            </span>
        </div>

        {/* Menu Shortcuts */}
        <div className='w-[80%] mx-auto mt-8'>
           
            <ul className='mt-2'>
                <MobileLink name='leagues' activeMenu={activeMenu} setActiveMenu={setActiveMenu} component={<MobileLeagues/>}/>
                <MobileLink name='teams' activeMenu={activeMenu} setActiveMenu={setActiveMenu} component={<MobileTeams/>} />
            </ul>
             {/* <Searchbar
            id='nav-mobile-input'
            value={navbarSearchTerm} 
            type='navSearch' 
            changeFunction={(payload) => dispatch(handleOnChangeSearchTerm(payload))}
            /> */}

        </div>
    </aside>
  )
}


type props = {
  name: 'leagues' | 'teams';
  activeMenu: 'leagues' | 'teams' | null;
  setActiveMenu: React.Dispatch<React.SetStateAction<'leagues' | 'teams' | null>>;
  component: React.ReactNode; 
};

const MobileLink = ({name, activeMenu, setActiveMenu, component }: props) => {
    
    // Next Step -- toggle when clicked again.... then animate presence using FramerMotion - more smooth transition to the dropdown --
    return (
        <>
        <li className='flex justify-between relative w-full mb-6' onClick={() => setActiveMenu(name === activeMenu ? null : name)}>
            <p className='capitalize text-2xl'>{name}</p>
            <span className='text-xl'>{activeMenu === name ? <FaMinus/> : <FaPlus/>}</span>
        </li>
        
        {/* Dropdown Data*/}
        <AnimatePresence mode='wait'>
        {activeMenu === name && component}
        </AnimatePresence>
         </>
    )
}

export default MobileMenu
