import ROLES from '../constants/rolesUser';

/**
 * Get the role label by the role id
 * @param roleId 
 * @returns 
 */
export const getLabelRole = (roleId: number) => {
  let label = '';
  const role = Object.values(ROLES).find((role) => role.id === roleId);
  if (role) {
    label = role.label;
  }
  return label;
}