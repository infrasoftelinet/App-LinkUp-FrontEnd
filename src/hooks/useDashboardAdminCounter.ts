import { ref, Ref } from "vue";
import DashboardService from "../services/dashboardService";
import notificationsUtils from "../utils/notificationsUtils";

const useDashboardAdminCounters = () => {
  const totalAccessPoint: Ref<number> = ref(0);
  const totalCompanies: Ref<number> = ref(0);
  const totalCaptivePortal: Ref<number> = ref(0);
  const totalConnections: Ref<number> = ref(0);
  const loadingDashboardAdminCounter = ref(false);

  const getDashboardAdminCounterGeneral = async () => {
    loadingDashboardAdminCounter.value = true;
    try {
      const response = await DashboardService.getAdminCounterGeneral();
      const data = response.data;
      totalCompanies.value = data.totalCompanies;
      totalAccessPoint.value = data.totalAccessPoint;
      totalCaptivePortal.value = data.totalCaptivePortal;
      totalConnections.value = data.totalConnections;
    } catch (error) {
      notificationsUtils.error();
    }
    loadingDashboardAdminCounter.value = false;
  };

  return {
    loadingDashboardAdminCounter,
    getDashboardAdminCounterGeneral,
    totalAccessPoint,
    totalCompanies,
    totalCaptivePortal,
    totalConnections,
  };
};

export default useDashboardAdminCounters;
