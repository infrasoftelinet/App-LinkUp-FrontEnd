import { ref, Ref } from "vue";
import LinkPageService from "../services/linkPageService";
import { LinkPage, LinkPageAPiGetById } from "../types/linkPage";
import notificationsUtils from "../utils/notificationsUtils";
import { parseApiData } from "../helpers/linkPage";

const useLinkPage = () => {
  const linkPages: Ref<LinkPage[]> = ref([]);
  const loadingLinkPages = ref(false);
  const companyUseFortinet: Ref<boolean> = ref(false);
  const pageLinkPages = ref(1);
  const perPageLinkPages = ref(10);
  const totalLinkPages = ref(0);

  const getLinkPages = async (
    page = 1,
    perPage = 10,
    companyId: number | null = null
  ) => {
    loadingLinkPages.value = true;
    try {
      if (companyId) {
        const response = await LinkPageService.getByCompany(
          companyId,
          page,
          perPage
        );
        const results = response.data.data;
        companyUseFortinet.value = response.data.validationFlag;
        linkPages.value = results.map((result) => parseApiData(result.linkPage));
        pageLinkPages.value = response.data.pageNumber;
        perPageLinkPages.value = response.data.pageSize;
        totalLinkPages.value = response.data.total;
      }
    } catch (error) {
      notificationsUtils.error();
    }
    loadingLinkPages.value = false;
  };

  const getAllLinkPages = async (
    page = 1,
    perPage = 10,
    companyId: number | undefined = undefined,
    name: string = ""
  ) => {
    loadingLinkPages.value = true;
    const response = await LinkPageService.getAll(
      page,
      perPage,
      companyId,
      name
    );
    const results = response.data.data;
    linkPages.value = results.map((result) => parseApiData(result.linkPage));
    pageLinkPages.value = response.data.pageNumber;
    perPageLinkPages.value = response.data.pageSize;
    totalLinkPages.value = response.data.total;
    loadingLinkPages.value = false;
  };

  const getLinkPageById = async (id: number): Promise<LinkPageAPiGetById | null> => {
    loadingLinkPages.value = true;
    try {
      const response = await LinkPageService.getById(id);
      loadingLinkPages.value = false;
      return response.data.data;
    } catch (error) {
      notificationsUtils.error();
      loadingLinkPages.value = false;
      return null;
    }
  };

  return {
    getLinkPages,
    loadingLinkPages,
    linkPages,
    companyUseFortinet,
    pageLinkPages,
    perPageLinkPages,
    getAllLinkPages,
    totalLinkPages,
    getLinkPageById,
  };
};

export default useLinkPage;
