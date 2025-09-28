export {removeperson } from '../reducers/personSlice'
import axios from "../utils/Axios";
import {loadperson} from '../reducers/personSlice';

export const  asyncloadperson = (id) => async (dispatch , getState) => {
    try {
        const detail = await axios.get(`/person/${id}`); 
        const externalid = await axios.get(`/person/${id}/external_ids`); 
        // const recommendations = await axios.get(`/person/${id}/recommendations`); 
        // const similar = await axios.get(`/person/${id}/similar`); 
        // const videos = await axios.get(`/person/${id}/videos`); 
        // const watchproviders = await axios.get(`/person/${id}/watch/providers`); 

        let theultimatedetails = {
            detail : detail.data , 
            externalid : externalid.data ,
            // recommendations : recommendations.data.results,
            // similar : similar.data.results , 
            // videos : videos.data.results.find((c) => c.type === 'Trailer'),
            // watchproviders : watchproviders.data.results.IN,
        };

        console.log(theultimatedetails)

        dispatch(loadperson(theultimatedetails));
        
        
    } catch (error) {
        console.log("error:" ,error)
        
    }
}