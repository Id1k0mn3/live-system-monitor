package systeminformation

import (
	"fmt"
	"os/exec"
	"os/user"
	"runtime"
	"time"

	"github.com/shirou/gopsutil/v3/host"
)

type SystemInformation struct {
	UserName     string        `json:"userName"`
	OsVersion    string        `json:"osVersion"`
	Architecture string        `json:"architecture"`
	Uptime       time.Duration `json:"uptime"`
	BootTime     time.Time     `json:"bootTime"`
	NumCPUs      int           `json:"numCPUs"`
}

func NewSystemInformation() *SystemInformation {
	user, err := user.Current()
	if err != nil {
		fmt.Println(fmt.Errorf("failed to get current user: %w", err))
	}

	cmd := exec.Command("powershell", "(Get-CimInstance -ClassName Win32_OperatingSystem).Caption")
	osVersionName, err := cmd.Output()
	if err != nil {
		fmt.Println(fmt.Errorf("failed to get data about system version: %w", err))
	}

	bootTime, err := host.BootTime()
	if err != nil {
		fmt.Println(fmt.Errorf("failed to get boot time: %w", err))
	}

	uptime, err := host.Uptime()
	if err != nil {
		fmt.Println(fmt.Errorf("failed to get uptime: %w", err))
	}
	uptimeDuration := time.Duration(uptime) * time.Second
	return &SystemInformation{
		UserName:     user.Name,
		OsVersion:    string(osVersionName),
		Architecture: runtime.GOARCH,
		Uptime:       uptimeDuration,
		BootTime:     time.Unix(int64(bootTime), 0),
		NumCPUs:      runtime.NumCPU(),
	}
}

func (sysinfo *SystemInformation) GetSystemInformation() SystemInformation {
	return SystemInformation{
		UserName:     sysinfo.UserName,
		OsVersion:    sysinfo.OsVersion,
		Architecture: sysinfo.Architecture,
		Uptime:       sysinfo.Uptime,
		BootTime:     sysinfo.BootTime,
		NumCPUs:      sysinfo.NumCPUs,
	}
}

func (sysinfo *SystemInformation) GetAndSetUptime() time.Duration {
	uptime, err := host.Uptime()
	if err != nil {
		fmt.Println(fmt.Errorf("failed to get uptime: %w", err))
	}
	uptimeDuration := time.Duration(uptime) * time.Second
	sysinfo.Uptime = uptimeDuration

	return uptimeDuration
}
