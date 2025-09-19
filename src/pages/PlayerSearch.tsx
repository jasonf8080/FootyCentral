import React, { useEffect, useState } from 'react'
import { replace, useNavigate, useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom';
import { VscSearch } from 'react-icons/vsc';
import { fetchSearch, handleOnChangeSearchTerm } from '../features/search';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../store';
import { RootState } from '../store';
import RosterItem from '../components/RosterItem';
import { SearchPlayerLoader } from '../components/loaders';
import Searchbar from '../components/Searchbar';

const PlayerSearch = () => {
       const dispatch = useDispatch<AppDispatch>();
       const navigate = useNavigate();

       const {loading, searchPlayers, navbarSearchTerm, playerSearchTerm} = useSelector((state: RootState) => state.playerSearch)
       const [searchParams] = useSearchParams();
   
        const pathname = searchParams.get("name")
        const [searchTerm, setSearchTerm] = useState<string>(pathname || '')

    //Search with searchbar - within page
    const handleSearchNavigate = () => {
        navigate(`/search?name=${playerSearchTerm}`, {replace: true})
    }
    
    useEffect(() => {
        dispatch(fetchSearch({ searchQuery: playerSearchTerm || navbarSearchTerm || searchTerm}));
    }, [pathname])


  return (
    <section>
       <div className="w-full md:w-[1000px] mx-auto container">
        {/* Searchbar & Search Message */}
        <div className=" flex justify-center items-center flex-col">

            <Searchbar
            id='player-search-input'
            value={playerSearchTerm} 
            type='playerSearch' 
            changeFunction={(payload) => dispatch(handleOnChangeSearchTerm(payload))}
            />
            
            <p className='my-8 text-md md:text-xl capitalize'>
               {loading ? (
                <p>Loading...</p>
                ) : searchPlayers.length > 0 ? (
                <p>Showing all results for "{pathname}"</p>
                ) : (
                <p>No results found for "{pathname}"</p>
                )}
            </p>
        </div>


        {/* Search Results Container */}  
        <>
        {loading ? <SearchPlayerLoader/> :
            <div className='grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2 md:gap-5 max-w-full'>
                {searchPlayers.map((item, index) => {
                    return (
                        <RosterItem {...item}/>
                    )
                })}
            </div>
        }
        </>
      </div>
    </section>
  )
}

export default PlayerSearch
