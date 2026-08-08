import { tokenName, prefixStorage } from '../config/app'

export const clearToken = () => {
  localStorage.removeItem(tokenName)
}

export const setToken = (token: string) => {
  localStorage.setItem(tokenName, token)
}

export const getToken = () => {
  return localStorage.getItem(tokenName)
}

export const setUserPlatformsStorage = (platforms: number[]) => {
  localStorage.setItem(`${prefixStorage}userPlatforms`, JSON.stringify(platforms))
}

export const getUserPlatformsStorage = (): number[] => {
  const platforms = localStorage.getItem(`${prefixStorage}userPlatforms`)
  if (!platforms) {
    return []
  }
  return JSON.parse(platforms)
}

export const clearUserPlatformsStorage = () => {
  localStorage.removeItem(`${prefixStorage}userPlatforms`)
}