import { Dispatch, SetStateAction, useEffect } from 'react'
import { useForm, SubmitHandler } from 'react-hook-form'
import { TextField } from '@radix-ui/themes'
import { Label } from 'radix-ui'
import { ActiveProcessFiltrationType } from '../../types/active-process-filtration'
import { useActiveProcesses } from '../../store'
import { activeProcessStoreKeys, sharedStoreKeys } from '../../enums'

enum FieldsNames {
  SEARCH_BY_NAME = 'searchByName',
  SEARCH_BY_PID = 'searchByPid',
  CPU_FROM = 'cpuFrom',
  CPU_TO = 'cpuTo',
  PROCESS_RSS_FROM = 'processRssFrom',
  PROCESS_RSS_TO = 'processRssTo',
}

type FiltrationFields = {
  [FieldsNames.SEARCH_BY_NAME]: string
  [FieldsNames.SEARCH_BY_PID]: number
  [FieldsNames.CPU_FROM]: number
  [FieldsNames.CPU_TO]: number
  [FieldsNames.PROCESS_RSS_FROM]: number
  [FieldsNames.PROCESS_RSS_TO]: number
}

type ActiveProcessFiltrationPropsType = {
  setFiltrationData: Dispatch<SetStateAction<ActiveProcessFiltrationType>>
}

export const ActiveProcessFiltration = ({
  setFiltrationData,
}: ActiveProcessFiltrationPropsType) => {
  const { register, watch, handleSubmit, setValue } = useForm<FiltrationFields>(
    { mode: 'all' }
  )
  const savedFiltersData =
    useActiveProcesses.getState()[activeProcessStoreKeys.FILTRATION_DATA]

  const updateMethod = useActiveProcesses.getState()[sharedStoreKeys.UPDATE]

  const cpuFrom = watch(FieldsNames.CPU_FROM)
  const cpuTo = watch(FieldsNames.CPU_TO)
  const rssFrom = watch(FieldsNames.PROCESS_RSS_FROM)
  const rssTo = watch(FieldsNames.PROCESS_RSS_TO)

  useEffect(() => {
    if (!Number.isNaN(cpuFrom) && !Number.isNaN(cpuTo) && cpuFrom > cpuTo) {
      setValue(FieldsNames.CPU_TO, cpuFrom, { shouldValidate: true })
    }
  }, [cpuFrom, cpuTo, setValue])

  useEffect(() => {
    if (!Number.isNaN(rssFrom) && !Number.isNaN(rssTo) && rssFrom > rssTo) {
      setValue(FieldsNames.PROCESS_RSS_TO, rssFrom, { shouldValidate: true })
    }
  }, [rssFrom, rssTo, setValue])

  const validateRange = (from: number, to: number) => {
    if (!Number.isNaN(from) && !Number.isNaN(to)) {
      return [from, to] as [number, number]
    }
    return null
  }

  const onSubmit: SubmitHandler<FiltrationFields> = (data) => {
    console.log(data)
    const filtersData: ActiveProcessFiltrationType = {
      nameQuery: data[FieldsNames.SEARCH_BY_NAME] || null,
      searchByPid: data[FieldsNames.SEARCH_BY_PID] || null,
      rssRange: validateRange(
        data[FieldsNames.PROCESS_RSS_FROM],
        data[FieldsNames.PROCESS_RSS_TO]
      ),
      cpuRange: validateRange(
        data[FieldsNames.CPU_FROM],
        data[FieldsNames.CPU_TO]
      ),
    }

    updateMethod({ [activeProcessStoreKeys.FILTRATION_DATA]: filtersData })

    setFiltrationData(filtersData)
  }

  return (
    <div>
      <h2 className="text-black text-2xl mb-4">Active Process Filtration</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-4 flex-wrap">
          <div className="flex flex-col gap-2">
            <Label.Root htmlFor={FieldsNames.SEARCH_BY_NAME}>
              Search process name
            </Label.Root>
            <TextField.Root
              {...register(FieldsNames.SEARCH_BY_NAME)}
              placeholder="Search"
              id={FieldsNames.SEARCH_BY_NAME}
              variant="classic"
              className="border-b-1"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span>Range CPU</span>
            <div className="flex gap-2">
              <TextField.Root
                {...register(FieldsNames.CPU_FROM, {
                  valueAsNumber: true,
                  min: 1,
                  max: 100,
                })}
                placeholder="Minimum CPU"
                id={FieldsNames.CPU_FROM}
                variant="classic"
                type="number"
                className="border-b-1"
              />
              <TextField.Root
                {...register(FieldsNames.CPU_TO, {
                  valueAsNumber: true,
                  min: 1,
                  max: 100,
                })}
                placeholder="Maximum CPU"
                id={FieldsNames.CPU_TO}
                variant="classic"
                type="number"
                className="border-b-1"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label.Root htmlFor={FieldsNames.SEARCH_BY_PID}>
              Search PID
            </Label.Root>
            <TextField.Root
              {...register(FieldsNames.SEARCH_BY_PID, {
                valueAsNumber: true,
                min: 1,
              })}
              placeholder="Search by PID"
              id={FieldsNames.SEARCH_BY_PID}
              variant="classic"
              type="number"
              className="border-b-1"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span>Range memory RSS</span>
            <div className="flex gap-2">
              <TextField.Root
                {...register(FieldsNames.PROCESS_RSS_FROM, {
                  valueAsNumber: true,
                  min: 1,
                })}
                placeholder="Memory RSS from"
                id={FieldsNames.PROCESS_RSS_FROM}
                variant="classic"
                type="number"
                className="border-b-1"
              />
              <TextField.Root
                {...register(FieldsNames.PROCESS_RSS_TO, {
                  valueAsNumber: true,
                  min: 1,
                })}
                placeholder="Memory RSS to"
                id={FieldsNames.PROCESS_RSS_TO}
                variant="classic"
                type="number"
                className="border-b-1"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <button className="bg-black p-2 rounded text-white" type="submit">
            Submit
          </button>
        </div>
      </form>
    </div>
  )
}
