import { useState } from 'react'
import { toast } from 'sonner'

import { Button } from '../../../components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../../components/ui/dialog'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import { Textarea } from '../../../components/ui/textarea'
import { useUpdateActivity } from '../../../hooks/use-time-tracking'
import type { Activity, ActivityPeriod } from '../../../types/domain'

export function EditActivityDialog({
  activity,
  trigger,
}: {
  activity: Activity
  trigger: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    date: activity.date,
    startTime: activity.startTime,
    endTime: activity.endTime,
    period: activity.period ?? 'morning',
    description: activity.description,
  })
  const updateActivity = useUpdateActivity()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      await updateActivity.mutateAsync({
        id: activity.id,
        previousDate: activity.date,
        payload: form,
      })
      toast.success('Atividade atualizada com sucesso.')
      setOpen(false)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Não foi possível atualizar a atividade.')
    }
  }

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (nextOpen) {
          setForm({
            date: activity.date,
            startTime: activity.startTime,
            endTime: activity.endTime,
            period: activity.period ?? 'morning',
            description: activity.description,
          })
        }
      }}
      open={open}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar atividade</DialogTitle>
          <DialogDescription>Atualize os horários e a descrição mantendo a consistência do dia.</DialogDescription>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <Field label="Data" htmlFor="edit-date">
            <Input
              id="edit-date"
              type="date"
              value={form.date}
              onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Hora de entrada" htmlFor="edit-start">
              <Input
                id="edit-start"
                type="time"
                value={form.startTime}
                onChange={(event) => setForm((current) => ({ ...current, startTime: event.target.value }))}
              />
            </Field>
            <Field label="Hora de saída" htmlFor="edit-end">
              <Input
                id="edit-end"
                type="time"
                value={form.endTime}
                onChange={(event) => setForm((current) => ({ ...current, endTime: event.target.value }))}
              />
            </Field>
          </div>
          <div className="space-y-2">
            <Label>Período do horário</Label>
            <div className="flex flex-col gap-3 rounded-2xl bg-surface-container-low p-4 sm:flex-row">
              <CheckboxCard
                checked={form.period === 'morning'}
                description="Soma no bloco de manhã da tabela principal."
                label="Horário manhã"
                onChange={() => setForm((current) => ({ ...current, period: 'morning' as ActivityPeriod }))}
              />
              <CheckboxCard
                checked={form.period === 'afternoon'}
                description="Soma no bloco de tarde da tabela principal."
                label="Horário tarde"
                onChange={() => setForm((current) => ({ ...current, period: 'afternoon' as ActivityPeriod }))}
              />
            </div>
          </div>
          <Field label="Descrição" htmlFor="edit-description">
            <Textarea
              id="edit-description"
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            />
          </Field>
          <div className="flex justify-end gap-3">
            <Button onClick={() => setOpen(false)} type="button" variant="ghost">
              Cancelar
            </Button>
            <Button disabled={updateActivity.isPending} type="submit">
              Salvar alterações
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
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
