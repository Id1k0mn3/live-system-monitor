import { create } from 'zustand'
import { FrontendDataProcessStore } from '../types/store'
import { activeProcessStoreKeys, sharedStoreKeys } from '../enums'

export const useActiveProcesses = create<FrontendDataProcessStore>()((set) => ({
  [activeProcessStoreKeys.ACTIVE_PROCESSES]: [],
  [sharedStoreKeys.UPDATE]: (activeProcesses) =>
    set(() => ({
      activeProcesses,
    })),
}))
