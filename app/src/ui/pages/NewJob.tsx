import { useForm } from 'react-hook-form'; import { z } from 'zod'; import { zodResolver } from '@hookform/resolvers/zod'
import { createJob } from '../../api/client'; import type { NewJob } from '../../types/job'
const Schema = z.object({ title: z.string().min(3), scope: z.string().min(5), homeowner_id: z.string().uuid(), location: z.string().min(2), desired_date: z.string().date() })
type FormData = z.infer<typeof Schema>
export default function NewJob(){
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<FormData>({ resolver: zodResolver(Schema), defaultValues:{ homeowner_id:'11111111-1111-1111-1111-111111111111' } })
  return (<div className="card"><h1 className="text-xl font-bold mb-4">Request a new job</h1>
    <form onSubmit={handleSubmit(async d=>{
      const payload: NewJob = { title:d.title, scope:d.scope, homeowner_id:d.homeowner_id, location:d.location, desired_dates:[d.desired_date] }
      const job = await createJob(payload, crypto.randomUUID()); alert('Job created: '+job.id)
    })} className="space-y-3">
      <div><label className="label">Title</label><input className="input" {...register('title')} />{errors.title && <p className="text-sm text-red-600">{errors.title.message}</p>}</div>
      <div><label className="label">Scope</label><textarea className="input" {...register('scope')} />{errors.scope && <p className="text-sm text-red-600">{errors.scope.message}</p>}</div>
      <div><label className="label">Homeowner ID</label><input className="input" {...register('homeowner_id')} />{errors.homeowner_id && <p className="text-sm text-red-600">{errors.homeowner_id.message}</p>}</div>
      <div><label className="label">Location</label><input className="input" placeholder="Indianapolis, IN" {...register('location')} />{errors.location && <p className="text-sm text-red-600">{errors.location.message}</p>}</div>
      <div><label className="label">Desired Date</label><input type="date" className="input" {...register('desired_date')} />{errors.desired_date && <p className="text-sm text-red-600">{errors.desired_date.message}</p>}</div>
      <button className="btn btn-primary" disabled={isSubmitting}>Submit</button>
    </form></div>)
}
