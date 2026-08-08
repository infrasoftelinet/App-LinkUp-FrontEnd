import { ref, Ref } from "vue";
import DashboardService from "../services/dashboardService";
import { DashboardCompanyCounterByDay } from "../types/dashboardTypes";
import notificationsUtils from "../utils/notificationsUtils";
import dateHelpers from "../helpers/dateHelpers";

const useDashboardCompanyCounters = () => {
  const companyCounterCurrent: Ref<DashboardCompanyCounterByDay> = ref({
    totalAccessPointByCaptivePortal: 0,
    totalDailyConnection: 0,
    totalNewUsers: 0,
    totalHistoryConnections: 0,
    totalLocalities: 0
  });
  const companyCounterLast: Ref<DashboardCompanyCounterByDay> = ref({
    totalAccessPointByCaptivePortal: 0,
    totalDailyConnection: 0,
    totalNewUsers: 0,
    totalHistoryConnections: 0,
    totalLocalities: 0
  });

  const loadingDataCounterCurrent = ref(false);
  const loadingDataCounterLast = ref(false);
  const loadingCompanyCounters = ref(false);

  const getCompanyCounterByDate = async (date: string, portal: number) => {
    try {
      return await DashboardService.getCompanyCounterByDate(date, portal);
    } catch (error) {
      notificationsUtils.error();
    }
  };

  const getCompanyCounterCurrentDate = async (portal: number) => {
    loadingDataCounterCurrent.value = true
    const currentDate = dateHelpers.currentDate().format("YYYY-MM-DD");
    try {
      const response = await getCompanyCounterByDate(currentDate, portal);
      if (response) {
        const info = response?.data;
        companyCounterCurrent.value = {
          totalAccessPointByCaptivePortal: info.totalAccessPointByCaptivePortal,
          totalDailyConnection: info.totalDailyConnection,
          totalNewUsers: info.totalNewUsers,
          totalHistoryConnections: info.totalHistoryConnections,
          totalLocalities: info.totalLocalities
        };
      }
    } catch (error) {
      notificationsUtils.error();
    }
    loadingDataCounterCurrent.value = false
  };

  const getCompanyCounterLastDate = async (portal: number) => {
    loadingDataCounterLast.value = true
    const lastDate = dateHelpers
      .currentDate()
      .subtract(1, "days")
      .format("YYYY-MM-DD");
    try {
      const response = await getCompanyCounterByDate(lastDate, portal);
      if (response) {
        const info = response?.data;
        companyCounterLast.value = {
          totalAccessPointByCaptivePortal: info.totalAccessPointByCaptivePortal,
          totalDailyConnection: info.totalDailyConnection,
          totalNewUsers: info.totalNewUsers,
          totalHistoryConnections: info.totalHistoryConnections,
          totalLocalities: info.totalLocalities
        };
      }
    } catch (error) {
      notificationsUtils.error();
    }
    loadingDataCounterLast.value = false
  };

  const getCompanyCounters = async (portal: number) => {
    loadingCompanyCounters.value = true
    await getCompanyCounterCurrentDate(portal);
    // await getCompanyCounterLastDate(portal);
    loadingCompanyCounters.value = false
  };

  return {
    loadingDataCounterCurrent,
    loadingDataCounterLast,
    companyCounterCurrent,
    companyCounterLast,
    getCompanyCounterByDate,
    getCompanyCounterCurrentDate,
    getCompanyCounterLastDate,
    getCompanyCounters,
    loadingCompanyCounters
  };
};

export default useDashboardCompanyCounters;
