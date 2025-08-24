// TODO: implement alias for the import paths
import { GetSystemInformation, GetUptime } from '../../../wailsjs/go/app/App'
import { useEffect, useState } from 'react'
import { systeminformation } from '../../../wailsjs/go/models'
import { formatUptime } from '../../utils'
import { useSystemInformationStore } from '../../store'
import { systemInformationStoreKeys } from '../../enums'

export const SystemInformation = () => {
  const savedActualProcesses =
    useSystemInformationStore.getState()[
      systemInformationStoreKeys.SYSTEM_INFORMATION
    ]

  const [uptime, setUptime] = useState<number>(0)
  const [sysInfo, setSysInfo] =
    useState<systeminformation.SystemInformation | null>(savedActualProcesses)

  const updateUptime = async () => {
    const updatedUptime = await GetUptime()
    setUptime(updatedUptime)
  }

  useEffect(() => {
    let intervalId: NodeJS.Timeout

    const fetchAndStart = async () => {
      const systemInformation = await GetSystemInformation()
      setUptime(systemInformation.uptime)
      setSysInfo(systemInformation)

      intervalId = setInterval(() => {
        updateUptime()
      }, 10000)
    }

    fetchAndStart()

    return () => {
      clearInterval(intervalId)
    }
  }, [])

  return (
    <div className="system-information">
      <h1 className="text-white text-3xl mb-2.5">System Information</h1>
      {sysInfo && (
        <div className="system-infrmation__dashboad flex gap-2 flex-wrap">
          <div className="system-information__item flex-1/2">
            <span className="text-white">User Name: </span>
            <span className="text-gray-300">{sysInfo.userName}</span>
          </div>
          <div className="system-information__item flex-1/2">
            <span className="text-white">OS Version: </span>
            <span className="text-gray-300">{sysInfo.osVersion}</span>
          </div>
          <div className="system-information__item flex-1/2">
            <span className="text-white">Architecture: </span>
            <span className="text-gray-300">{sysInfo.architecture}</span>
          </div>
          <div className="system-information__item flex-1/2">
            <span className="text-white">Uptime: </span>
            <span className="text-gray-300">{formatUptime(uptime)}</span>
          </div>
          <div className="system-information__item flex-1/2">
            <span className="text-white">Boot Time: </span>
            <span className="text-gray-300">
              {new Date(sysInfo.bootTime).toLocaleString()}
            </span>
          </div>
          <div className="system-information__item flex-1/2">
            <span className="text-white">Number of CPUs: </span>
            <span className="text-gray-400">{sysInfo.numCPUs}</span>
          </div>
        </div>
      )}
    </div>
  )
}
