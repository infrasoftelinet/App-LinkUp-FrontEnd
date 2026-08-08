import { computed, Ref, ref, ComputedRef } from 'vue'
import { defineStore } from 'pinia'
import { User } from '../types/userTypes'
import { clearToken, getToken, setToken, setUserPlatformsStorage, clearUserPlatformsStorage } from '../helpers/authHelpers'
import useUser from '../hooks/useUser'
import platformServices from '../services/platformServices'

const useAuthStore = defineStore('auth', () => {
  const userId: Ref<string|null> = ref(localStorage.getItem('userId'))
  const tokenUser: Ref<string|null> = ref(getToken())

  const isAuthenticated = computed( () => {
    if (!tokenUser || !userId.value) {
      return false
    }
    return true
  })

  const userLogged: ComputedRef<User|null> = computed(() => {
    if (!isAuthenticated.value) {
      return null
    }
    const user = JSON.parse(String(localStorage.getItem('user')))
    if (!user) {
      return null
    }
    return {
      ...user,
      token: String(tokenUser.value),
    }
  })

  const setUserLogged = (user: User, token: string) => {
    userId.value = String(user.id)
    tokenUser.value = token
    localStorage.setItem('userId', userId.value)
    localStorage.setItem('user', JSON.stringify(user))
  }

  const setUserPlatforms = async () => {
    const response = await platformServices.getPlatformsByUser()
    const { data } = response
    const usePlatforms = data.filter(platform => platform.isUsed).map(platform => platform.platformId)
    setUserPlatformsStorage(usePlatforms)
  }

  const setLoginInfo = async (_user: User) => {
    clearToken()
    setToken(_user.token)
    const { getUser, user } = useUser()
    await getUser(_user.id)
    await setUserPlatforms()
    setUserLogged(user.value, _user.token)
  }

  const clearUserInfo = () => {
    tokenUser.value = null;
    userId.value = null;
    localStorage.removeItem('userId')
    localStorage.removeItem('user')
    clearUserPlatformsStorage();
  }

  const logoutAuth = () => {
    clearToken()
    clearUserInfo()
  }

  return {
    userLogged,
    userId,
    isAuthenticated,
    setLoginInfo,
    setUserLogged,
    logoutAuth
  }
})

export default useAuthStore