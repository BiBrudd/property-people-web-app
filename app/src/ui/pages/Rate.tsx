import { useForm } from 'react-hook-form'; import { z } from 'zod'; import { zodResolver } from '@hookform/resolvers/zod'; import { rateJob } from '../../api/client'
const Schema = z.object({ job_id: z.string().uuid(), score: z.coerce.number().int().min(1).max(5), comment: z.string().optional() })
type FormData = z.infer<typeof Schema>
export default function Rate(){
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<FormData>({ resolver: zodResolver(Schema), defaultValues:{ job_id:'11111111-1111-1111-1111-111111111111', score:5 } })
  return (<div className="card"><h1 className="text-xl font-bold mb-4">Rate your job</h1>
    <form onSubmit={handleSubmit(async d=>{ await rateJob(d.job_id, d.score, d.comment || ''); alert('Thank you! Rating saved.') })} className="space-y-3">
      <div><label className="label">Job ID</label><input className="input" {...register('job_id')} />{errors.job_id && <p className="text-sm text-red-600">{errors.job_id.message}</p>}</div>
      <div><label className="label">Score (1-5)</label><input type="number" className="input" {...register('score')} />{errors.score && <p className="text-sm text-red-600">{errors.score.message}</p>}</div>
      <div><label className="label">Comment</label><textarea className="input" {...register('comment')} /></div>
      <button className="btn btn-primary" disabled={isSubmitting}>Submit rating</button>
    </form></div>)
}
