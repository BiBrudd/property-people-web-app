import { useForm } from 'react-hook-form'; import { z } from 'zod'; import { zodResolver } from '@hookform/resolvers/zod'
const Schema = z.object({ email: z.string().email(), code: z.string().min(6).max(6) })
type FormData = z.infer<typeof Schema>
export default function LoginMFA(){
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<FormData>({ resolver: zodResolver(Schema) })
  return (<div className="card"><h1 className="text-xl font-bold mb-4">Login (MFA)</h1>
    <form onSubmit={handleSubmit(async d=>{ await new Promise(r=>setTimeout(r,400)); alert('MFA OK (mock).') })} className="space-y-3">
      <div><label className="label">Email</label><input className="input" type="email" {...register('email')} />{errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}</div>
      <div><label className="label">One-time code</label><input className="input" type="text" placeholder="123456" {...register('code')} />{errors.code && <p className="text-sm text-red-600">{errors.code.message}</p>}</div>
      <button className="btn btn-primary" disabled={isSubmitting}>Sign in</button>
    </form></div>)
}
