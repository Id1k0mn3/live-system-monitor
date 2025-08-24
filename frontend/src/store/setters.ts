import { UpdateMethod } from '../types/store'
import {
  GetActiveProcesses,
  GetSystemInformation,
} from '../../wailsjs/go/app/App'
import { systeminformation } from '../../wailsjs/go/models'
import { types } from '../../wailsjs/go/models'

export const setActiveProcesses = async (
  update: UpdateMethod<types.FrontendDataProcess[]>
) => {
  const activeProcess = await GetActiveProcesses()
  console.log(activeProcess)
  update(activeProcess)
}

export const setSystemInformation = async (
  update: UpdateMethod<systeminformation.SystemInformation>
) => {
  const systemInformation = await GetSystemInformation()
  update(systemInformation)
}
