import { useState } from 'react'; import { useForm } from 'react-hook-form'; import { z } from 'zod'; import { zodResolver } from '@hookform/resolvers/zod'
import { listProviders } from '../../api/client'; import type { Provider } from '../../types/job'
const Schema = z.object({ scope: z.string().min(3), location: z.string().min(2) })
type FormData = z.infer<typeof Schema>
export default function Providers(){
  const [data, setData] = useState<Provider[]>([])
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<FormData>({ resolver: zodResolver(Schema), defaultValues:{ location:'Indianapolis, IN' } })
  return (<div className="card"><h1 className="text-xl font-bold mb-4">Find providers</h1>
    <form onSubmit={handleSubmit(async d=>{ const res = await listProviders(d.scope, d.location); setData(res) })} className="space-y-3">
      <div><label className="label">Scope</label><input className="input" placeholder="painting, lawn, handyman..." {...register('scope')} />{errors.scope && <p className="text-sm text-red-600">{errors.scope.message}</p>}</div>
      <div><label className="label">Location</label><input className="input" {...register('location')} />{errors.location && <p className="text-sm text-red-600">{errors.location.message}</p>}</div>
      <button className="btn btn-primary" disabled={isSubmitting}>Search</button>
    </form>
    <ul className="mt-4 space-y-3">{data.map(p=>(
      <li key={p.id} className="p-3 rounded-xl border flex justify-between items-center">
        <div><div className="font-semibold">{p.name}</div><div className="text-sm text-gray-600">Rating {p.rating} • Areas: {p.coverage_areas.join(', ')}</div><div className="text-sm text-gray-600">Skills: {p.skills.join(', ')}</div></div>
        <button className="btn">Select</button>
      </li>))}
    </ul></div>)
}
