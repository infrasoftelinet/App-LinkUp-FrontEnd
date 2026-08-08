import { ref, Ref } from "vue";
import {
  ProximityGraphData,
  EngagementGraphData,
  LoyaltyGraphData
} from "../types/PasserbyMerakiReportTypes";
import PasserbyMerakiReportService from "../services/passerbyMerakiReportService";
import notificationsUtils from "../utils/notificationsUtils";

const usePasserbyReport = () => {
  const loadingProximityGraph = ref(false);
  const proximityGraphData: Ref<ProximityGraphData> = ref({
    passersbyAverage: 0,
    visitorsAverage: 0,
    connectedAverage: 0,
    captureRatePercentage: 0,
    graphDetails: [],
  });

  const loadingEngagementGraph = ref(false);
  const engagementGraphData: Ref<EngagementGraphData> = ref({
    dailyVisitsAverage: 0,
    fiveToTwentyMinutesAverage: 0,
    twentyToSixtyMinutesAverage: 0,
    oneToSixHoursAverage: 0,
    sixOrMoreHoursAverage: 0,
    graphDetails: [],
  });

  const loadingLoyaltyGraph = ref(false);
  const loyaltyGraphData: Ref<LoyaltyGraphData> = ref({
    firstTimeAverage: 0,
    occasionalAverage: 0,
    weeklyAverage: 0,
    dailyAverage: 0,
    dailyRepeatPercentage: 0,
    graphDetails: [],
  });

  const getProximityGraph = async (
    initialDate: string,
    finalDate: string,
    localityId: number
  ) => {
    loadingProximityGraph.value = true;
    try {
      const response = await PasserbyMerakiReportService.proximityGraph(
        initialDate,
        finalDate,
        localityId
      );
      proximityGraphData.value = response.data;
    } catch (error) {
      notificationsUtils.error(
        "Error al obtener los datos del gráfico de proximidad."
      );
    }
    loadingProximityGraph.value = false;
  };

  const getEngagementGraph = async (
    initialDate: string,
    finalDate: string,
    localityId: number
  ) => {
    loadingEngagementGraph.value = true;
    try {
      const response = await PasserbyMerakiReportService.engagementGraph(
        initialDate,
        finalDate,
        localityId
      );
      engagementGraphData.value = response.data;
    } catch (error) {
      notificationsUtils.error(
        "Error al obtener los datos del gráfico de engagement."
      );
    }
    loadingEngagementGraph.value = false;
  };

  const getLoyaltyGraph = async (
    initialDate: string,
    finalDate: string,
    localityId: number
  ) => {
    loadingLoyaltyGraph.value = true;
    try {
      const response = await PasserbyMerakiReportService.loyaltyGraph(
        initialDate,
        finalDate,
        localityId
      );
      loyaltyGraphData.value = response.data;
    } catch (error) {
      notificationsUtils.error(
        "Error al obtener los datos del gráfico de lealtad."
      );
    }
    loadingLoyaltyGraph.value = false;
  };

  const resetAllData = () => {
    proximityGraphData.value = {
      passersbyAverage: 0,
      visitorsAverage: 0,
      connectedAverage: 0,
      captureRatePercentage: 0,
      graphDetails: [],
    };
    engagementGraphData.value = {
      dailyVisitsAverage: 0,
      fiveToTwentyMinutesAverage: 0,
      twentyToSixtyMinutesAverage: 0,
      oneToSixHoursAverage: 0,
      sixOrMoreHoursAverage: 0,
      graphDetails: [],
    };
    loyaltyGraphData.value = {
      firstTimeAverage: 0,
      occasionalAverage: 0,
      weeklyAverage: 0,
      dailyAverage: 0,
      dailyRepeatPercentage: 0,
      graphDetails: [],
    };
  }

  return {
    proximityGraphData,
    loadingProximityGraph,
    getProximityGraph,
    engagementGraphData,
    loadingEngagementGraph,
    getEngagementGraph,
    loyaltyGraphData,
    loadingLoyaltyGraph,
    getLoyaltyGraph,
    resetAllData
  };
};

export default usePasserbyReport;
