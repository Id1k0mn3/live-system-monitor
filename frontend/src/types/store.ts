import { systeminformation, types } from '../../wailsjs/go/models'
import {
  activeProcessStoreKeys,
  sharedStoreKeys,
  systemInformationStoreKeys,
} from '../enums'

export type UpdateMethod<T> = (data: T) => void

export type FrontendDataProcessStore = {
  [activeProcessStoreKeys.ACTIVE_PROCESSES]: types.FrontendDataProcess[]
  [sharedStoreKeys.UPDATE]: UpdateMethod<types.FrontendDataProcess[]>
}

export type SystemInformationStore = {
  [systemInformationStoreKeys.SYSTEM_INFORMATION]: systeminformation.SystemInformation | null
  [sharedStoreKeys.UPDATE]: UpdateMethod<systeminformation.SystemInformation>
}
