import { EventsOn } from '../../../wailsjs/runtime' // or correct path
import { useEffect, useState } from 'react'
import { KillProcess } from '../../../wailsjs/go/app/App'
import { types } from '../../../wailsjs/go/models'
import { useActiveProcesses } from '../../store'
import { activeProcessStoreKeys } from '../../enums'
import { Modal, ActiveProcessFiltration } from '../../components'
import { ActiveProcessFiltrationType } from '../../types/active-process-filtration'

export const ActiveProcess = () => {
  const [filtrationData, setFiltrationData] =
    useState<ActiveProcessFiltrationType>({
      nameQuery: null,
      searchByPid: null,
      cpuRange: null,
      rssRange: null,
    })

  const [isOpen, setIsOpen] = useState(false)
  const filtrationFields = [
    'Process Actions:',
    'Process PID:',
    'Process Name:',
    'CPU %:',
    'Process RSS',
  ]

  const savedActualProcesses =
    useActiveProcesses.getState()[activeProcessStoreKeys.ACTIVE_PROCESSES]

  const [processes, setProcesses] =
    useState<types.FrontendDataProcess[]>(savedActualProcesses)

  useEffect(() => {
    EventsOn('process:update', (data) => {
      try {
        filterProcesses(data)
        console.log('filtration data: ', filtrationData)
      } catch (e) {
        console.error('Failed to parse process data:', e)
      }
    })
  }, [])

  const filterProcesses = (data: types.FrontendDataProcess[] | null) => {
    console.log(
      'filterProcesses data: ',
      data,
      'filtrationData:',
      filtrationData
    )
    let filteredProcesses = data || processes

    if (filtrationData.nameQuery) {
      filteredProcesses = filteredProcesses.filter((process) =>
        process.name
          .toLowerCase()
          .includes(filtrationData.nameQuery!.toLowerCase())
      )
    }

    if (filtrationData.searchByPid) {
      filteredProcesses = filteredProcesses.filter(
        (process) => process.pid === filtrationData.searchByPid
      )
    }

    if (filtrationData.cpuRange) {
      const [cpuFrom, cpuTo] = filtrationData.cpuRange
      filteredProcesses = filteredProcesses.filter(
        (process) =>
          process.cpuPercent >= cpuFrom && process.cpuPercent <= cpuTo
      )
    }

    if (filtrationData.rssRange) {
      const [rssFrom, rssTo] = filtrationData.rssRange
      filteredProcesses = filteredProcesses.filter((process) => {
        const rssValue = parseFloat(
          process.rss.replace(/[^0-9.-]+/g, '') // Remove non-numeric characters
        )
        return rssValue >= rssFrom && rssValue <= rssTo
      })
    }

    setProcesses(filteredProcesses)
  }

  useEffect(() => {
    filterProcesses(null)
  }, [filtrationData])

  const killProcess = async (pid: number) => {
    try {
      const killedProcPID = await KillProcess(pid)
      const updatedProcesses = processes!.filter(
        (process: types.FrontendDataProcess) => process.pid !== killedProcPID
      )
      setProcesses(updatedProcesses)
    } catch (error) {
      console.error('Error killing process:', error)
    }
  }

  return (
    <div className="bg-gray-100 rounded-xl p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-black text-3xl">Active process</h1>
        <button
          className="bg-black p-2 rounded text-white"
          onClick={() => setIsOpen(true)}
        >
          Filter active process
        </button>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <ActiveProcessFiltration setFiltrationData={setFiltrationData} />
        </Modal>
      </div>
      {processes && (
        <div className="">
          <ul
            style={{ maxHeight: '500px' }}
            className="flex flex-wrap gap-4 overflow-y-auto"
          >
            <li className="flex justify-between bg-white p-2 rounded shadow w-full">
              {filtrationFields.map((field) => (
                <span key={field} className="text-black font-semibold">
                  {field}
                </span>
              ))}
            </li>
            {processes!.map((process: types.FrontendDataProcess) => (
              <li
                key={process.pid}
                className="flex justify-between bg-white p-2 rounded shadow w-full"
              >
                <div>
                  <button
                    className="bg-black p-2 text-white rounded-lg cursor-pointer"
                    onClick={() => killProcess(process.pid)}
                  >
                    Kill process
                  </button>
                </div>
                <div className="text-gray-600">{process.pid}</div>
                <div className="text-black font-semibold">{process.name}</div>
                <div className="text-gray-600">{process.cpuPercent}%</div>
                <div className="text-gray-600">{process.rss}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
