import { useEffect } from 'react'
import { AppDispatch, RootState } from '../../../store';
import { useDispatch, useSelector } from 'react-redux';
import StatHead from './StatHead';
import StatItem from './StatItem';
import { StatLoader } from '../../loaders';
import { fetchStats } from '../../../features/clubs';
import { useParams } from 'react-router-dom';


const Stats = () => {
    const dispatch = useDispatch<AppDispatch>()
    const {stats:{loading, data}} = useSelector((state: RootState) => state.clubs);
    const {id} = useParams()

    useEffect(() => {
      if(id){
        dispatch(fetchStats({activeLeague: id }))
      }
    }, [id])

    return (
    <section id="stats-section" className="container">
  
        {/* Add later -- Stat Options: topscorer, assists, passes, cleansheets */}

        {loading ? <StatLoader/>
        :
        <div className="standings-container">
          <StatHead stat='Goals'/>
          {data.map((stat, index) => {
            return <StatItem key={stat.id} {...stat} index={index} length={data.length}/>
          })}
        </div>}
    </section>
    )
  
}

export default Stats
