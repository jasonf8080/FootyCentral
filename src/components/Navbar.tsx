import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { useEffect, useState } from 'react';
import logo from '../../public/images/logo.svg'
import { handleOnChangeSearchTerm } from '../features/search';
import { useNavigate } from 'react-router-dom';
import { CgMenuRight } from "react-icons/cg";
import { LeagueMenu, MobileMenu, TeamMenu } from './menus';
import Searchbar from './Searchbar';
import { setShowMobileMenu } from '../features/menu';
import { Link } from 'react-router-dom';




const Navbar = () => {
  //Links Competitions (Dropdown), 
 const dispatch = useDispatch();
 const navigate = useNavigate();

  const {showMobileMenu} = useSelector((state: RootState) => state.menu);
  const {navbarSearchTerm} = useSelector((state: RootState) => state.playerSearch);

  //Desktop Dropdown Menus - Leagues or Teams
  const [showMenu, setShowMenu] = useState<string | null>(null)

 const handleSearchNavigate = ({searchTerm}: {searchTerm: string}) => {
  navigate(`/search?name=${searchTerm}`, {replace: true})
 }

 useEffect(() => {
  if(showMobileMenu){
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = 'auto'
  }
 }, [showMobileMenu])

  return (
    <>
    <nav className='w-full h-[80px] bg-[#1a1a1a] flex justify-center items-center relative shadow-2xl border-b-2 border-black'> 
      <div className='h-full flex items-center justify-between container '>

        <div className='flex items-center'>
          <Link to={'/'}><img src={logo} className='max-w-[120px] h-[35px] scale-150 md:scale-[200%] mr-12' alt="" /></Link>
          <div className="hidden md:flex gap-0 text-white">
            <HoverTab name='leagues' showMenu={showMenu} setShowMenu={setShowMenu}/>
            <HoverTab name='teams' showMenu={showMenu} setShowMenu={setShowMenu}/>
          </div>
        </div>

        {/* Hover Menus */}
        {showMenu === 'leagues' && <LeagueMenu name='leagues' setShowMenu={setShowMenu}/>}
        {showMenu === 'teams' && <TeamMenu name='teams' setShowMenu={setShowMenu}/>}

        {/* Player Search Bar (nav) */}
        <Searchbar
         id='nav-input'
         value={navbarSearchTerm} 
         type='navSearch' 
         changeFunction={(payload) => dispatch(handleOnChangeSearchTerm(payload))}
         />

        <button 
        className="block md:hidden text-[40px] "
        onClick={() => dispatch(setShowMobileMenu())}>
          <CgMenuRight/>
        </button>

        {showMobileMenu && <MobileMenu/>} 
    
      </div>
    </nav>
    </>
  );
}

const HoverTab = ({name, showMenu, setShowMenu}: {name: string, showMenu: string | null,  setShowMenu: React.Dispatch<React.SetStateAction<string | null>> }) => {
  return (
     <button 
     onMouseOver={() => setShowMenu(name)}
     onMouseLeave={() => setShowMenu(null)}
     data-type={name}
     className={'relative capitalize min-h-[80px] px-4'}>
      {name}
      {name === showMenu && <span className='absolute bottom-0 translate-y-[-1px] left-0 w-full bg-white h-[3px]'></span>}
     </button>
  )
}

export default Navbar;
