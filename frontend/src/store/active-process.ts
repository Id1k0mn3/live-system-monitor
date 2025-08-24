import { create } from 'zustand'
import { FrontendDataProcessStore, PartialStoreUpdate } from '../types/store'
import { activeProcessStoreKeys, sharedStoreKeys } from '../enums'

const initFiltrationData = {
  nameQuery: null,
  searchByPid: null,
  cpuRange: null,
  rssRange: null,
}

export const useActiveProcesses = create<FrontendDataProcessStore>()((set) => ({
  [activeProcessStoreKeys.ACTIVE_PROCESSES]: [],
  [activeProcessStoreKeys.FILTRATION_DATA]: initFiltrationData,
  [sharedStoreKeys.UPDATE]: (
    data: PartialStoreUpdate<FrontendDataProcessStore>
  ) => set((state) => ({ ...state, ...data })),
}))
