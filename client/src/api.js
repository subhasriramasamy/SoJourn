import axios from 'axios'

const API_BASE = 'http://localhost:5000'

export function apiAuth(){
  const token = localStorage.getItem('token')
  return axios.create({ baseURL: API_BASE, headers: token ? { Authorization: `Bearer ${token}` } : {} })
}

export const api = axios.create({ baseURL: API_BASE })
