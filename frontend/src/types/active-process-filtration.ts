export type ActiveProcessFiltrationType = {
  nameQuery: string | null
  searchByPid: number | null
  cpuRange: [number, number] | null
  rssRange: [number, number] | null
}
