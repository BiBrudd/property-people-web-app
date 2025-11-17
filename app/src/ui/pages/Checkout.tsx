import { useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useFieldArray } from 'react-hook-form'
import { saveMilestones } from '../../api/client'
import type { Milestone } from '../../types/job'

const Schema = z.object({ job_id: z.string().uuid(), milestones: z.array(z.object({ title: z.string().min(2), description: z.string().optional(), amount_cents: z.coerce.number().int().min(0), due_order: z.coerce.number().int().min(1) })).min(1) })
type FormData = z.infer<typeof Schema>

export default function Checkout(){
  const [result, setResult] = useState('')
  const { register, handleSubmit, control, formState:{errors,isSubmitting} } = useForm<FormData>({
    resolver: zodResolver(Schema),
    defaultValues:{ job_id:'11111111-1111-1111-1111-111111111111', milestones:[ { title:'Deposit', description:'Hold 20%', amount_cents:8000, due_order:1 }, { title:'Completion', description:'Release 80%', amount_cents:32000, due_order:2 } ] }
  })
  const { fields, append, remove } = useFieldArray({ control, name:'milestones' })
  return (<div className="card"><h1 className="text-xl font-bold mb-4">Checkout (Milestones)</h1>
    <form onSubmit={handleSubmit(async d=>{ const res = await saveMilestones(d.job_id, d.milestones as unknown as Milestone[]); setResult('Saved for job '+res.id+' with '+res.milestones.length+' milestones.') })} className="space-y-3">
      <div><label className="label">Job ID</label><input className="input" {...register('job_id')} />{errors.job_id && <p className="text-sm text-red-600">{errors.job_id.message}</p>}</div>
      <div className="space-y-2"><div className="font-medium">Milestones</div>
        {fields.map((f,i)=>(<div key={f.id} className="grid grid-cols-12 gap-2 items-end border p-3 rounded-xl">
          <div className="col-span-3"><label className="label">Title</label><input className="input" {...register(`milestones.${i}.title`)} /></div>
          <div className="col-span-4"><label className="label">Description</label><input className="input" {...register(`milestones.${i}.description`)} /></div>
          <div className="col-span-3"><label className="label">Amount (cents)</label><input type="number" className="input" {...register(`milestones.${i}.amount_cents`)} /></div>
          <div className="col-span-1"><label className="label">Order</label><input type="number" className="input" {...register(`milestones.${i}.due_order`)} /></div>
          <div className="col-span-1"><button type="button" className="btn" onClick={()=>remove(i)}>X</button></div>
        </div>))}
        <button type="button" className="btn" onClick={()=>append({ title:'', description:'', amount_cents:0, due_order:fields.length+1 })}>+ Add milestone</button>
      </div>
      <button className="btn btn-primary" disabled={isSubmitting}>Save milestones</button>
    </form>
    {result && <p className="mt-3">{result}</p>}
  </div>)
}
