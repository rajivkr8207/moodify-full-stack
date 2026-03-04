import api from '../../../api/axios'


export const getSong = async (mood)=>{
    const res = await api.get(`/song/get?mood=${mood}`)
    return res.data
}