import { Landmark, LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import { Select } from '../../../components/ui/select'
import { Textarea } from '../../../components/ui/textarea'
import { useCreateHoliday } from '../../../hooks/use-time-tracking'
import type { HolidayType } from '../../../types/domain'

const initialForm = {
  name: '',
  date: '',
  type: 'national' as HolidayType,
  description: '',
}

export function HolidayFormCard() {
  const [form, setForm] = useState(initialForm)
  const createHoliday = useCreateHoliday()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    try {
      await createHoliday.mutateAsync(form)
      toast.success('Feriado cadastrado com sucesso.')
      setForm(initialForm)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Não foi possível cadastrar o feriado.')
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-container text-on-primary-container">
          <Landmark className="h-5 w-5" />
        </div>
        <CardTitle>Cadastrar feriado</CardTitle>
        <CardDescription>
          Feriados cadastrados aqui impactam o destaque visual da home e do detalhamento diário.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <Field label="Nome do feriado" htmlFor="holiday-name">
            <Input
              id="holiday-name"
              placeholder="Ex: Natal"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
          </Field>
          <Field label="Data" htmlFor="holiday-date">
            <Input
              id="holiday-date"
              type="date"
              value={form.date}
              onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
            />
          </Field>
          <Field label="Tipo" htmlFor="holiday-type">
            <Select
              id="holiday-type"
              value={form.type}
              onChange={(event) =>
                setForm((current) => ({ ...current, type: event.target.value as HolidayType }))
              }
            >
              <option value="national">Nacional</option>
              <option value="local">Local</option>
              <option value="company">Interno da empresa</option>
            </Select>
          </Field>
          <Field label="Observação" htmlFor="holiday-description">
            <Textarea
              id="holiday-description"
              placeholder="Informações adicionais sobre o feriado..."
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            />
          </Field>
          <Button className="w-full" disabled={createHoliday.isPending} type="submit">
            {createHoliday.isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            Cadastrar feriado
          </Button>
        </form>
      </CardContent>
    </Card>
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
