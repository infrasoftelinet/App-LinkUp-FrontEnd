import axios from 'axios'

const baseURL = import.meta.env.VITE_APP_URL_API + '/v1'
const tokenUser = localStorage.getItem('linkup_token')


const _axios = axios.create({
  baseURL: baseURL,
})


export default _axios