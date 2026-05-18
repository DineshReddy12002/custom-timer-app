import { useState } from 'react'
import type { DurationInput, TimerPreset } from '../types/timer'
import { formatHumanReadable } from '../utils/timeUtils'

interface PresetsPanelProps {
  recentPresets: DurationInput[]
  customPresets: TimerPreset[]
  onLoad: (duration: DurationInput) => void
  onSave: (name: string, duration: DurationInput) => void
  onDelete: (id: string) => void
  currentDuration: DurationInput
  disabled?: boolean
}

export function PresetsPanel({
  recentPresets,
  customPresets,
  onLoad,
  onSave,
  onDelete,
  currentDuration,
  disabled,
}: PresetsPanelProps) {
  const [presetName, setPresetName] = useState('')
  const [showSaveForm, setShowSaveForm] = useState(false)

  const handleSave = () => {
    onSave(presetName, currentDuration)
    setPresetName('')
    setShowSaveForm(false)
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/80">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          Presets
        </h2>
        {!disabled && (
          <button
            type="button"
            onClick={() => setShowSaveForm((s) => !s)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            {showSaveForm ? 'Cancel' : '+ Save current'}
          </button>
        )}
      </div>

      {showSaveForm && (
        <div className="mb-4 flex gap-2">
          <input
            type="text"
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            placeholder="Preset name"
            className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-900"
          />
          <button type="button" onClick={handleSave} className="btn-primary text-sm">
            Save
          </button>
        </div>
      )}

      {recentPresets.length > 0 && (
        <div className="mb-4">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Recent
          </h3>
          <div className="flex flex-wrap gap-2">
            {recentPresets.map((preset, i) => (
              <PresetChip
                key={`recent-${i}`}
                label={formatHumanReadable(preset)}
                onClick={() => onLoad(preset)}
                disabled={disabled}
              />
            ))}
          </div>
        </div>
      )}

      {customPresets.length > 0 && (
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Saved
          </h3>
          <ul className="space-y-2">
            {customPresets.map((preset) => (
              <li
                key={preset.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/50"
              >
                <button
                  type="button"
                  onClick={() => onLoad(preset.duration)}
                  disabled={disabled}
                  className="flex-1 text-left text-sm text-slate-700 hover:text-indigo-600 disabled:opacity-50 dark:text-slate-200"
                >
                  <span className="font-medium">{preset.name}</span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {formatHumanReadable(preset.duration)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(preset.id)}
                  className="text-xs text-red-500 hover:text-red-600"
                  aria-label={`Delete ${preset.name}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {recentPresets.length === 0 && customPresets.length === 0 && (
        <p className="text-sm text-slate-500">No presets yet. Start a timer to save recent durations.</p>
      )}
    </section>
  )
}

function PresetChip({
  label,
  onClick,
  disabled,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-50 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-900/50"
    >
      {label}
    </button>
  )
}
