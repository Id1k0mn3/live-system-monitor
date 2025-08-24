package app

import (
	"context"
	"fmt"
	"time"

	"live-system-monitor/internal/activeprocesses"
	"live-system-monitor/internal/events"
	"live-system-monitor/internal/systeminformation"
	"live-system-monitor/internal/types"
)

type App struct {
	ctx             context.Context
	Sysinfo         systeminformation.SystemInformation
	ActiveProcesses activeprocesses.ActiveProcesses
	EventsManager   events.Manager
}

func NewApp() *App {
	return &App{
		Sysinfo:         *systeminformation.NewSystemInformation(),
		ActiveProcesses: *activeprocesses.NewActiveProcesses(),
	}
}

func (a *App) monitorProcesses() {
	ticker := time.NewTicker(10 * time.Second)

	defer ticker.Stop()

	for {
		select {
		case <-ticker.C:

			data := a.ActiveProcesses.GetActiveProcesses()
			err := a.EventsManager.EmitFrontendEvent(events.UpdateProcessList, data)
			if err != nil {
				fmt.Println("Emit error:", err)
			}
		case <-a.ctx.Done():
			return
		}
	}
}

func (a *App) Startup(ctx context.Context) {
	a.ctx = ctx
	a.EventsManager = *events.NewManager(ctx)

	go func() {
		time.Sleep(10 * time.Second)
		a.monitorProcesses()
	}()
}

func (a *App) GetSystemInformation() systeminformation.SystemInformation {
	sysinfo := a.Sysinfo.GetSystemInformation()

	return sysinfo
}

func (a *App) GetUptime() time.Duration {
	return a.Sysinfo.GetAndSetUptime()
}

func (a *App) KillProcess(pid int32) (int32, error) {
	return a.ActiveProcesses.KillProcess(pid)
}

func (a *App) GetActiveProcesses() []*types.FrontendDataProcess {
	processes := a.ActiveProcesses.GetActiveProcesses()
	if len(processes) == 0 {
		fmt.Println("No active processes found")
		return nil
	}

	return processes
}
