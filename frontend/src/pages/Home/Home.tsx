import { useEffect } from 'react'
import { useActiveProcesses, useSystemInformationStore } from '../../store'
import { sharedStoreKeys } from '../../enums'
import { setSystemInformation, setActiveProcesses } from '../../store/setters'
export const HomePage = () => {
  const updateSystemInformationMethod =
    useSystemInformationStore.getState()[sharedStoreKeys.UPDATE]
  const updateActiveProcessesMethod =
    useActiveProcesses.getState()[sharedStoreKeys.UPDATE]

  const getActualServerData = async () => {
    await Promise.all([
      setSystemInformation(updateSystemInformationMethod),
      setActiveProcesses(updateActiveProcessesMethod),
    ])
  }

  useEffect(() => {
    getActualServerData()
  }, [])

  return (
    <div>
      <h1 className="text-3xl">Home page</h1>
    </div>
  )
}
