import { AxiosResponse } from 'axios'
import { ProximityGraphData, EngagementGraphData, LoyaltyGraphData } from '../types/PasserbyMerakiReportTypes'
import api from './apiServices'

const baseUrl = 'Meraki'

export default {
  proximityGraph: (initialDate: string, finalDate: string, localityId: number): Promise<AxiosResponse<ProximityGraphData, any>> => api.get(`${baseUrl}/proximity-graph?initialDate=${initialDate}&finalDate=${finalDate}&localityId=${localityId}`),
  engagementGraph: (initialDate: string, finalDate: string, localityId: number): Promise<AxiosResponse<EngagementGraphData, any>> => api.get(`${baseUrl}/engagement-graph?initialDate=${initialDate}&finalDate=${finalDate}&localityId=${localityId}`),
  loyaltyGraph: (initialDate: string, finalDate: string, localityId: number): Promise<AxiosResponse<LoyaltyGraphData, any>> => api.get(`${baseUrl}/loyalty-graph?initialDate=${initialDate}&finalDate=${finalDate}&localityId=${localityId}`)
}