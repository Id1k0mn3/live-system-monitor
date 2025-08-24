package events

import (
	"context"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type Manager struct {
	ctx context.Context
}

func NewManager(ctx context.Context) *Manager {
	return &Manager{
		ctx: ctx,
	}
}

func (m *Manager) EmitFrontendEvent(name EventName, payload any) error {

	runtime.EventsEmit(m.ctx, string(name), payload)
	return nil
}
