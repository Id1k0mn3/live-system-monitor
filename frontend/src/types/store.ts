import { systeminformation, types } from '../../wailsjs/go/models'
import {
  activeProcessStoreKeys,
  sharedStoreKeys,
  systemInformationStoreKeys,
} from '../enums'
import { ActiveProcessFiltrationType } from './active-process-filtration'

export type PartialStoreUpdate<T> = {
  [K in keyof T]?: T[K]
}

export type UpdateMethod<T> = (data: PartialStoreUpdate<T>) => void

export type FrontendDataProcessStore = {
  [activeProcessStoreKeys.ACTIVE_PROCESSES]: types.FrontendDataProcess[]
  [activeProcessStoreKeys.FILTRATION_DATA]: ActiveProcessFiltrationType
  [sharedStoreKeys.UPDATE]: UpdateMethod<FrontendDataProcessStore>
}

export type SystemInformationStore = {
  [systemInformationStoreKeys.SYSTEM_INFORMATION]: systeminformation.SystemInformation | null
  [sharedStoreKeys.UPDATE]: UpdateMethod<systeminformation.SystemInformation>
}
