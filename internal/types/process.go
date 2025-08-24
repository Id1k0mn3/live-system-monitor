package types

type FrontendDataProcess struct {
	Pid        int32   `json:"pid"`
	Name       string  `json:"name"`
	Rss        string  `json:"rss"`
	Gids       []int32 `json:"gids"`
	CpuPercent float64 `json:"cpuPercent"` // Function to kill the process
}
