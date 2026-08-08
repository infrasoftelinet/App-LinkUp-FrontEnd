// services
import platformServices from "../services/platformServices";

// helpers
import { getUserPlatformsStorage } from "./authHelpers";

/*
 * This function validates if the user has the platform enabled
 *
 * @param {number} platformId - The platform id
 * @returns {boolean} - True if the user has the platform enabled, false otherwise
 */
export const validateUserUsePlatform = async (
  platformId: number
): Promise<boolean> => {
  const response = await platformServices.getPlatformsByUser();
  const { data } = response;

  return data.find(platform => platform.platformId === platformId && platform.isUsed) ? true : false;
};

/*
 * This function validates if the user has the platforms enabled
 *
 * @param {number[]} platfomrs - The platforms id
 * @returns {boolean} - True if the user has the platforms enabled, false otherwise
 */
export const validateUserUsePlatforms = (
  platfomrs: number[]
): boolean => {
  const userPlatformsStore = getUserPlatformsStorage();

  const userPlatforms = userPlatformsStore.filter(platformId => platfomrs.includes(platformId));

  return userPlatforms.length === platfomrs.length ? true : false;
};
