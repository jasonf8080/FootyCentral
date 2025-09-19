import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import RosterPositionGroup from './RosterPositionGroup';
import { RosterCardLoader } from './loaders';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { fetchTeamRoster } from '../features/team';



const TeamRoster = () => {
    const dispatch = useDispatch<AppDispatch>()
    const { id } = useParams();
    const {teamRoster:{loading, data}} = useSelector((state: RootState) => state.team)


    // Fetch Team Roster
    useEffect(() => {
        if(id){
          dispatch(fetchTeamRoster({teamID: id}))
        }
    }, [id]);

    return (
        <>
       {loading ? 
            <>
                <RosterCardLoader/>
                <RosterCardLoader/>
            </>
             :
            <section>
                <div className="container">
                    <RosterPositionGroup group={'goalkeepers'} data={data.filter((player) => player.position === 'goalkeeper')}/>
                    <RosterPositionGroup group={'defenders'} data={data.filter((player) => player.position === 'defender')}/>
                    <RosterPositionGroup group={'midfielders'} data={data.filter((player) => player.position === 'midfielder')}/>
                    <RosterPositionGroup group={'fowards'} data={data.filter((player) => player.position === 'forward')}/>
                    <RosterPositionGroup group={'manager'} data={data.filter((player) => player.position === 'manager')}/>
                </div>
            </section>
        }
        </>
    );
};

export default TeamRoster;

