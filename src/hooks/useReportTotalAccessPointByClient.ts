import { ref, Ref } from 'vue'
import ReportService from '../services/reportService'
import { ReportTotalAccessPointByclient } from '../types/reportTypes'
import notificationsUtils from '../utils/notificationsUtils'

const useReportTotalAccessPointByClient = () => {
  const reportAccessPointByClient: Ref<ReportTotalAccessPointByclient[]> = ref([])
  const loadingReportAccessPointByClient = ref(false)

  const getReportAccessPointByClient = async (companyId: number) => {
    loadingReportAccessPointByClient.value = true
    try{
      const response = await ReportService.getAccessPointByCompany(companyId)
      reportAccessPointByClient.value = response.data.data
    } catch(error) {
      notificationsUtils.error()
    }
    loadingReportAccessPointByClient.value = false
  }

  return { reportAccessPointByClient, loadingReportAccessPointByClient, getReportAccessPointByClient }
} 

export default useReportTotalAccessPointByClient