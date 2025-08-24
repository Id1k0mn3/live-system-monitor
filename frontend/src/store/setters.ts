import {
  UpdateMethod,
  FrontendDataProcessStore,
  SystemInformationStore,
} from '../types/store'
import {
  GetActiveProcesses,
  GetSystemInformation,
} from '../../wailsjs/go/app/App'
import { activeProcessStoreKeys, systemInformationStoreKeys } from '../enums'

export const setActiveProcesses = async (
  update: UpdateMethod<FrontendDataProcessStore>
) => {
  const activeProcess = await GetActiveProcesses()
  console.log(activeProcess)
  update({ [activeProcessStoreKeys.ACTIVE_PROCESSES]: activeProcess })
}

export const setSystemInformation = async (
  update: UpdateMethod<SystemInformationStore>
) => {
  const systemInformation = await GetSystemInformation()
  update({ [systemInformationStoreKeys.SYSTEM_INFORMATION]: systemInformation })
}
