package activeprocesses

import (
	"fmt"
	"log"
	"math"
	"os/exec"
	"strconv"

	"github.com/shirou/gopsutil/v3/process"
	"live-system-monitor/internal/types"
)

type ActiveProcesses struct {
	ProcessList []*process.Process `json:"processList"`
}

func NewActiveProcesses() *ActiveProcesses {
	return &ActiveProcesses{}
}

func convertSizeToHumanReadable(size uint64) string {
	const (
		KB = 1024
		MB = KB * 1024
		GB = MB * 1024
	)

	switch {
	case size >= GB:
		return fmt.Sprintf("%.2f GB", float64(size)/GB)
	case size >= MB:
		return fmt.Sprintf("%.2f MB", float64(size)/MB)
	case size >= KB:
		return fmt.Sprintf("%.2f KB", float64(size)/KB)
	default:
		return fmt.Sprintf("%d B", size)
	}
}

func (ap *ActiveProcesses) GainActiveProcessData(p *process.Process) (*types.FrontendDataProcess, error) {
	name, err := p.Name()
	if err != nil {
		return nil, fmt.Errorf(fmt.Sprintln("Failed to get process name:", err))
	}

	if name == "" {
		return nil, fmt.Errorf("process name is empty")
	}

	pid := p.Pid
	cpuPercent, err := p.CPUPercent()
	if err != nil {
		return nil, fmt.Errorf(fmt.Sprintln("Failed to get process cpuPercent:", err))
	}

	if cpuPercent < 1 {
		return nil, fmt.Errorf("process cpuPercent is less than 1")
	}

	MemInfo, err := p.MemoryInfo()
	if err != nil {
		return nil, fmt.Errorf(fmt.Sprintln("Failed to get process MemInfo:", err))
	}

	return &types.FrontendDataProcess{
		Name:       name,
		Pid:        pid,
		Gids:       nil,
		CpuPercent: math.Round(cpuPercent*100) / 100,
		Rss:        convertSizeToHumanReadable(MemInfo.RSS),
	}, nil
}

func (ap *ActiveProcesses) GetActiveProcesses() []*types.FrontendDataProcess {
	var FrontendDataProcessList []*types.FrontendDataProcess

	processList, err := process.Processes()
	if err != nil {
		log.Println("ps.Processes() Failed, are you using windows?")
	}

	for _, p := range processList {

		ap, err := ap.GainActiveProcessData(p)
		if err != nil {
			continue
		}

		FrontendDataProcessList = append(FrontendDataProcessList, ap)
	}

	return FrontendDataProcessList
}

// todo implement this func for GPID, not for one process
func (ap *ActiveProcesses) KillProcess(pid int32) (int32, error) {
	args := []string{"/PID", strconv.Itoa(int(pid)), "/T", "/F"}
	cmd := exec.Command("taskkill", args...)

	_, err := cmd.CombinedOutput() // capture stdout+stderr
	if err != nil {
		return 0, fmt.Errorf("failed to kill process with pid %d: %v", pid, err)
	}

	return pid, nil
}
