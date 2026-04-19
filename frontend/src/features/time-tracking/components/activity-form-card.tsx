import { LoaderCircle, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'

import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { useCreateActivity, useDayDetails } from '../../../hooks/use-time-tracking'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import { Textarea } from '../../../components/ui/textarea'
import { getTodayIsoDate } from '../../../lib/time'
import type { ActivityPeriod } from '../../../types/domain'

const initialForm = {
  date: getTodayIsoDate(),
  startTime: '',
  endTime: '',
  period: 'morning' as ActivityPeriod,
  description: '',
}

export function ActivityFormCard() {
  const todayDate = getTodayIsoDate()
  const [form, setForm] = useState(initialForm)
  const lastSuggestedStartTimeRef = useRef('')
  const createActivity = useCreateActivity()
  const { data: selectedDay } = useDayDetails(form.date)
  const isTodaySelected = form.date === todayDate
  const latestEndTime = selectedDay?.activities.at(-1)?.endTime ?? ''

  useEffect(() => {
    if (!isTodaySelected) {
      lastSuggestedStartTimeRef.current = ''
      return
    }

    setForm((current) => {
      const canReplaceCurrentValue =
        current.startTime === '' || current.startTime === lastSuggestedStartTimeRef.current

      lastSuggestedStartTimeRef.current = latestEndTime

      if (!canReplaceCurrentValue || current.startTime === latestEndTime) {
        return current
      }

      return {
        ...current,
        startTime: latestEndTime,
        period: latestEndTime >= '13:00' ? 'afternoon' : 'morning',
      }
    })
  }, [isTodaySelected, latestEndTime])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      const createdActivity = await createActivity.mutateAsync(form)
      toast.success('Atividade registrada com sucesso.')
      lastSuggestedStartTimeRef.current = createdActivity.endTime
      setForm((current) => {
        const nextDate = current.date

        return {
          ...initialForm,
          date: nextDate,
          startTime: nextDate === todayDate ? createdActivity.endTime : '',
          period: createdActivity.period ?? initialForm.period,
        }
      })
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Não foi possível salvar a atividade.')
    }
  }

  function updateField<Key extends keyof typeof form>(key: Key, value: (typeof form)[Key]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function handleDateChange(value: string) {
    const nextIsToday = value === todayDate
    const nextStartTime = nextIsToday ? latestEndTime : ''

    lastSuggestedStartTimeRef.current = nextStartTime

    setForm((current) => ({
      ...current,
      date: value,
      startTime: nextStartTime,
      period: nextIsToday && nextStartTime && nextStartTime >= '13:00' ? 'afternoon' : current.period,
    }))
  }

  function handleClear() {
    lastSuggestedStartTimeRef.current = latestEndTime
    setForm({
      ...initialForm,
      date: todayDate,
      startTime: latestEndTime,
      period: latestEndTime >= '13:00' ? 'afternoon' : 'morning',
    })
  }

  function handlePeriodChange(period: ActivityPeriod) {
    setForm((current) => ({
      ...current,
      period,
    }))
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
          <Sparkles className="h-5 w-5" />
        </div>
        <CardTitle>Registrar atividade</CardTitle>
        <CardDescription>
          Lance seus intervalos de trabalho com validação de sobreposição e cálculo automático da duração.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid gap-5 md:grid-cols-3">
            <Field label="Data" htmlFor="activity-date">
              <Input
                id="activity-date"
                type="date"
                value={form.date}
                onChange={(event) => handleDateChange(event.target.value)}
              />
            </Field>
            <Field label="Hora de entrada" htmlFor="activity-start">
              <Input
                id="activity-start"
                type="time"
                step={300}
                value={form.startTime}
                onChange={(event) => updateField('startTime', event.target.value)}
              />
            </Field>
            <Field label="Hora de saída" htmlFor="activity-end">
              <Input
                id="activity-end"
                type="time"
                step={300}
                value={form.endTime}
                onChange={(event) => updateField('endTime', event.target.value)}
              />
            </Field>
          </div>

          <Field label="Descrição da atividade" htmlFor="activity-description">
            <Textarea
              id="activity-description"
              placeholder="Ex: revisão de demandas, reunião de alinhamento, desenvolvimento do módulo..."
              value={form.description}
              onChange={(event) => updateField('description', event.target.value)}
            />
          </Field>

          <div className="space-y-2">
            <Label>Período do horário</Label>
            <div className="flex flex-col gap-3 rounded-2xl bg-surface-container-low p-4 sm:flex-row">
              <CheckboxCard
                checked={form.period === 'morning'}
                description="Consolidado entre entrada manhã e saída manhã na tabela principal."
                label="Horário manhã"
                onChange={() => handlePeriodChange('morning')}
              />
              <CheckboxCard
                checked={form.period === 'afternoon'}
                description="Consolidado entre entrada tarde e saída tarde na tabela principal."
                label="Horário tarde"
                onChange={() => handlePeriodChange('afternoon')}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button className="sm:min-w-48" disabled={createActivity.isPending} type="submit">
              {createActivity.isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
              Salvar atividade
            </Button>
            <Button onClick={handleClear} type="button" variant="secondary">
              Limpar formulário
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

function CheckboxCard({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-surface-container-lowest px-4 py-3 shadow-[inset_0_0_0_1px_rgba(169,180,185,0.2)]">
      <input checked={checked} className="mt-1 h-4 w-4" onChange={onChange} type="checkbox" />
      <span>
        <span className="block text-sm font-semibold text-on-surface">{label}</span>
        <span className="mt-1 block text-xs leading-5 text-on-surface-variant">{description}</span>
      </span>
    </label>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  )
}
