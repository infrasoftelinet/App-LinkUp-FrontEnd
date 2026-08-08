import { Pagination } from "./../types/pagination";
import { ref, Ref } from "vue";
import ReportService from "../services/reportService";
import { LinkPageDetailClickApi } from "../types/linkPage";

const useLinkPageDetailClick = () => {
  const linkPageDetailClicks: Ref<LinkPageDetailClickApi[]> = ref([]);
  const linkPageDetailClicksPagination: Ref<Pagination> = ref({
    pageNumber: 1,
    pageSize: 10,
    error: "",
    succeeded: true,
    total: 0,
  });
  const loadingLinkPageDetailClicks = ref(false);

  const getLinkPageDetailClicks = async (
    linkDetailId: number,
    initialDate: string,
    finalDate: string,
    page = 1,
    perPage = 10
  ) => {
    loadingLinkPageDetailClicks.value = true;
    const response = await ReportService.getLinkPageAccessReportUser(
      linkDetailId,
      page,
      perPage,
      initialDate,
      finalDate
    );
    linkPageDetailClicks.value = response.data.data;
    linkPageDetailClicksPagination.value = {
      pageNumber: response.data.pageNumber,
      pageSize: response.data.pageSize,
      error: response.data.error,
      succeeded: response.data.succeeded,
      total: response.data.total,
    };
    loadingLinkPageDetailClicks.value = false;
  };

  return {
    getLinkPageDetailClicks,
    loadingLinkPageDetailClicks,
    linkPageDetailClicks,
    linkPageDetailClicksPagination,
  };
};

export default useLinkPageDetailClick;
