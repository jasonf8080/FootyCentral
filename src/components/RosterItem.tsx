import { useEffect, useRef, useState } from 'react'
import { type RosterCard } from '../utils/types';
import defaultPlayer from '../../public/images/defaultPlayer.png';
import { useNavigate } from 'react-router-dom';
import { formatName } from '../utils/helpers';




const RosterItem = ({id, name, position, number, image, team }: RosterCard) => {
    const navigate = useNavigate(); 
    const rosterCardRef = useRef<(HTMLDivElement | null)>(null)
    const [formattedName, setFormattedName] = useState<string[]>([])
     

  //
  const handleNavigate = () => {
    navigate(`/player/${id}/about`)
  }


    useEffect(() => {
    // Ensure that rosterCardRef.current is available before setting up the observer
    const target = rosterCardRef.current;

    if (target) {
      // Define the options for the IntersectionObserver
      const options = {
        root: null, // null means the viewport (default)
        rootMargin: '0px', // Trigger before or after the element enters/exits the viewport
        threshold: 0.7, // 50% of the element must be in the viewport to trigger the callback
      };

      // Define the callback function for the IntersectionObserver
      const handleIntersection = (
        entries: IntersectionObserverEntry[], 
        // observer: IntersectionObserver
      ) => {
        // Iterate through all entries (although in your case, it will just be one)
        entries.forEach(entry => {
          if (entry.isIntersecting) {
        
             const cardImage = entry.target.children[3];
             const cardLoader = entry.target.children[0];
             console.log(cardLoader)
             const cardPlayerImage = cardImage.getAttribute('data-src')

             const cardSrc = cardImage as HTMLImageElement
            (cardLoader as HTMLElement).style.display = 'none'
             cardSrc.src = `${cardPlayerImage}`
          } 

        });
      };

      // Create the IntersectionObserver
      const observer = new IntersectionObserver(handleIntersection, options);

      // Observe the target element (if it exists)
      observer.observe(target);

      // Cleanup function: disconnect the observer when the component unmounts
      return () => {
        observer.disconnect();
      };
    }
  }, []); 

  

  useEffect(() => {
    if(name){
      setFormattedName(formatName(name))
    }
    
  }, [name])

  return (
     <article ref={rosterCardRef} onClick={handleNavigate} key={id} className={`roster-card cursor-pointer fade-gradient flex flex-col shadow-md rounded-lg relative`}>
              <div className='absolute top-0 left-0 min-w-full min-h-full skeleton-loader z-10 rounded-lg'></div>
              <div className='py-4 px-6'>

                <h3 className='font-bold text-sm md:text-xl uppercase'>
                  {formattedName[1]} 
                  {formattedName[2] && `-${formattedName[2]}`}
                </h3>
          

                <h3 className={`${!formattedName[1] ? 'text-sm md:text-xl uppercase font-bold' : 'text-sm md:text-lg'}`}>{formattedName[0]}</h3>
                {/* {team && <h1>{team}</h1>} */}
                <p className='hidden md:block capitalize'>{position}</p>
              </div>

              {/* Use the ref for this player's number */}
             <h1
                className={`hidden md:block number text-7xl absolute top-2 right-4 font-bold`}
              >
                {number}
              </h1>

              <img
              src={defaultPlayer}
                data-src={image || defaultPlayer}
                alt={name}
                className="w-full h-full pt-2 pr-1 mr-3 rounded-t-lg"
              />
    </article>
  )
}


export default RosterItem
