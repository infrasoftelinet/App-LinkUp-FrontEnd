import { LinkPageAPi, LinkPage } from "../types/linkPage"

export const parseApiData = (apiData: LinkPageAPi): LinkPage => {
  return {
    id: apiData.id,
    companyId: apiData.company.id,
    logo: apiData.logo,
    logoSize: apiData.logoSize,
    fontType: apiData.fontType,
    title: apiData.title,
    description: apiData.description,
    textColor: apiData.textColor,
    backrgoundType: apiData.backrgoundType,
    backgroundColor: apiData.backgroundColor,
    backgroundImage: apiData.backgroundImage,
    linkPageDetail: apiData.linkPageDetail,
    banner: apiData.banner,
    name: apiData.name,
    company: apiData.company
  }
}