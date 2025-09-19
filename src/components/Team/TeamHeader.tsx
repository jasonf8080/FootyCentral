import  { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { FaXTwitter, FaInstagram, FaFacebook } from "react-icons/fa6";
import { MdOutlineStadium } from "react-icons/md";
import { GoLinkExternal } from "react-icons/go";
import { TeamHeaderLoader } from '../loaders';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../store';
import { fetchTeam } from '../../features/team';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';


const TeamHeader = () => {
    const dispatch = useDispatch<AppDispatch>();
    const {id} = useParams();
    const {teamInfo:{loading, data}} = useSelector((state: RootState) => state.team);
 
    //Fetch Team Info
    useEffect(() => {
        if(id){
             dispatch(fetchTeam({teamID: id}))
        }
    }, [id])

  return (
    <>
   {loading ? <TeamHeaderLoader/>
    : 
    <section id='team-header' className={`min-h-[220px] lg:min-h-[400px] w-full text-white flex-center lg:pb-20 text-lg relative bg-[#1a1a1a]`}>
       <div className="flex max-w-[90%] min-w-[90%] mx-auto relative">
            <img className='max-w-[60px] h-[60px] lg:max-w-[220px] lg:h-auto lg:mr-12 mr-4' src={data.logo}/>

            <div className='lg:mt-4'>
                <div className='hidden lg:block absolute top-2 right-20'>
                    <h3>Official Site</h3>
                    <a href={data.website}>{data.website}</a>
                
                    <div className="socials flex">
                        <span><a href={data.socials.facebook}><FaFacebook/></a></span>
                        <span><a href={data.socials.facebook}><FaInstagram/></a></span>
                        <span><a href={data.socials.facebook}><FaXTwitter/></a></span>
                    </div>
                </div>
                
                <h1 className='text-2xl lg:text-4xl font-bold drop-shadow-xl uppercase'>{data.name}</h1>
                <p className='hidden lg:block mt-3 mb-1 lg:mt-4 lg:mb-3'>{data.country}</p>
                <p className="inline-flex mt-2 lg:mt-0 mb-6 md:mb-3 text-sm md:text-md"><span className='mr-2 text-xl translate-y-[2px]'><MdOutlineStadium/></span>{data.stadium}</p>
   
                <div className="socials flex gap-2 lg:hidden">
                     <span><a href={data.socials.facebook}><FaFacebook/></a></span>
                     <span><a href={data.socials.facebook}><FaInstagram/></a></span>
                     <span><a href={data.socials.facebook}><FaXTwitter/></a></span>
                     <span><a href={data.website}><GoLinkExternal/></a></span>
                </div>
               
            </div>
       </div>
    </section>}
    </>
  )
}

export default TeamHeader
