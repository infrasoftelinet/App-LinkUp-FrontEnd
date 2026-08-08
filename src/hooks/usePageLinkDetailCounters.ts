import { ref, Ref } from "vue";
import ReportService from "../services/reportService";
import { LinkPageReportCounterResponse } from "../types/linkPage";

const useLinkPageDetailCounters = () => {
  const linkPageDetailCounters: Ref<LinkPageReportCounterResponse | null> =
    ref(null);
  const loadingLinkPageDetailCounter = ref(false);

  const getLinkPageDetailCounters = async (
    linkPageId: number,
    initialDate: string,
    finalDate: string
  ) => {
    loadingLinkPageDetailCounter.value = true;
    const response = await ReportService.getLinkPageAccessReport(
      linkPageId,
      initialDate,
      finalDate
    );
    linkPageDetailCounters.value = response.data.data;
    loadingLinkPageDetailCounter.value = false
  };

  return {
    getLinkPageDetailCounters,
    loadingLinkPageDetailCounter,
    linkPageDetailCounters,
  };
};

export default useLinkPageDetailCounters;
