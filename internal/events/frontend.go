package events

import "live-system-monitor/internal/types"

type EventName string

const (
	UpdateProcessList EventName = "process:update"
)

type UpdateProcessListPayload struct {
	ProcessList types.FrontendDataProcess `json:"processList"`
}
