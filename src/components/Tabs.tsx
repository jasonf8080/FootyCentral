import React, { useEffect, useReducer } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { type Tab } from '../utils/types';

const Tabs = ({tabData}: {tabData: Tab[]}) => {
  return (
    <div className="container">
      <div className="flex">
        {tabData.map((item) => {
            return <Button key={item.link} name={item.name} link={item.link}></Button>
          
        })}
      </div>
      <div className="underline"></div>
    </div>
  );
};

 
/* Tab Buttons */
const Button = ({ name, link } : Tab) => {
  const navigate = useNavigate();
  const location = useLocation();

 //Retrieves final part of route - team/133000/schedule -> /schedule
function getFinalRoute() {
  const finalRoute = location.pathname.split('/').reverse()[0];
   console.log(location.pathname)
   console.log(finalRoute)
  //Special Case -> finalRoute isnt /clubs - finalRoute is set to only '/'
  if(name === 'clubs' && !isNaN(Number(finalRoute))){
    return 'clubs'
  } else {
      return finalRoute
  }
}

  useEffect(() => {
    getFinalRoute();
  }, [location.pathname])

    return (
      <button
       onClick={() => navigate(`${link}`, { replace: true })}
       className={`${name === getFinalRoute() && '-bg--dark-2 text-white rounded-t-md'} 
       px-6 py-3 text-text-color capitalize text-sm sm:text-lg font-semibold`}>
        {name}
      </button>
    );
  
};


export default Tabs;
