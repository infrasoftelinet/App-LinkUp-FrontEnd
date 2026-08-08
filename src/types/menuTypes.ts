import { IconPropName } from "./globalTypes";
import { RouteParamsRaw } from 'vue-router'

type menuItem = {
  id: string;
  icon?: IconPropName;
  routeName: string;
  text: string;
  onlySuperAdmin: boolean;
  onlyClient?: boolean;
  onlyClientWithLinkpage?: boolean;
  onlyClientWithIntegrations?: number[]
  params?: RouteParamsRaw;
  roles: number[];
  onlyPlatforms?: number[];
}


export type MenuItem = menuItem & {
  subItems?: menuItem[];
};
