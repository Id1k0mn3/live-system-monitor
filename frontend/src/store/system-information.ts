import { create } from 'zustand'
import { SystemInformationStore } from '../types/store'
import { sharedStoreKeys, systemInformationStoreKeys } from '../enums'

export const useSystemInformationStore = create<SystemInformationStore>()(
  (set) => ({
    [systemInformationStoreKeys.SYSTEM_INFORMATION]: null,
    [sharedStoreKeys.UPDATE]: (systemInformation) =>
      set(() => ({
        systemInformation,
      })),
  })
)
