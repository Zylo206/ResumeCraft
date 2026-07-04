import type { PersonalSummaryContent } from '../../types'
import { useModuleContentState } from '../../hooks/useModuleContentState'
import { normalizePersonalSummaryContent } from '../../utils/moduleContent'
import { AutoResizeTextarea } from '../ui/AutoResizeTextarea'
import { ModuleSaveBar } from './ModuleSaveBar'

interface Props {
  resumeId: number
  moduleId: number
  initialContent: Record<string, unknown>
}

export function PersonalSummaryForm({ resumeId, moduleId, initialContent }: Props) {
  const [content, setContent, { saveNow, saveState, errorMessage, hasUnsavedChanges }] = useModuleContentState<PersonalSummaryContent>({
    resumeId,
    moduleId,
    initialContent,
    normalize: normalizePersonalSummaryContent,
  })

  return (
    <div className="space-y-4">
      <ModuleSaveBar
        saveState={saveState}
        errorMessage={errorMessage}
        hasUnsavedChanges={hasUnsavedChanges}
        onSave={saveNow}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">个人总结</label>
        <AutoResizeTextarea
          value={content.summary}
          onChange={(event) => setContent((prev) => ({ ...prev, summary: event.target.value }))}
          minRows={5}
          placeholder="概括你的优势、经验方向和求职亮点"
          className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500"
        />
      </div>
    </div>
  )
}
