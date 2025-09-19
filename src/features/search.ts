import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { type RosterCard } from '../utils/types';
import { apiKey } from '../utils/data';

/* Inital State */
type InitialState = {
    navbarSearchTerm: string,
    playerSearchTerm: string,
    searchTerm: string,
    loading: boolean
    searchPlayers: RosterCard[]
}

const initialState: InitialState = {
    navbarSearchTerm: '',
    playerSearchTerm: '',
    searchTerm: '',
    loading: false,
    searchPlayers: []
}


type SearchPayload = {
  searchQuery: string;
}; 

export const fetchSearch = createAsyncThunk<RosterCard[], {searchQuery: string}>("fetchResults",  async ({ searchQuery }): Promise<RosterCard[]> => {
    const url = `https://www.thesportsdb.com/api/v1/json/${apiKey}/searchplayers.php?p=${searchQuery}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      const activePlayers = data.player.filter((item: any) => item.strStatus === 'Active' && item.strSport === 'Soccer' )
    
      const newActivePlayers = activePlayers.map((item: any) => {
         const { idPlayer: id, strNumber: number, strPlayer: name, strPosition, strCutout: image, strTeam: team } = item;
         return {
            id,
            number,
            name, 
            position: strPosition,
            image, 
            team
         }
         
      })

      return newActivePlayers


    } catch (error) {
      console.error(error);
      return [];
    }
  }
);


// Create the slice
const searchSlice = createSlice({
  name: 'searchSlice',
  initialState,
  reducers: {

    handleOnChangeSearchTerm: (state, action: PayloadAction<{type: 'navSearch' | 'playerSearch', value: string}>) => {
      const {type, value} = action.payload
      if(type === 'navSearch'){
        state.navbarSearchTerm = value
        state.playerSearchTerm = ''
      }

      if(type === 'playerSearch'){
         state.playerSearchTerm = value
         state.navbarSearchTerm = ''
      }
    }
  },
    extraReducers: (builder) => {
    builder
      .addCase(fetchSearch.pending, (state) => {
         state.loading = true
      })

      .addCase(fetchSearch.fulfilled, (state, action) => {
        state.loading = false
        state.searchPlayers = action.payload
        state.navbarSearchTerm = ''
        state.playerSearchTerm = ''
      })

      .addCase(fetchSearch.rejected, (state) => {
      })
    }

});


export const { handleOnChangeSearchTerm} = searchSlice.actions;
export default searchSlice.reducer;
