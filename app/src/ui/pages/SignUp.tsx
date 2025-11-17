import { useForm } from 'react-hook-form'; import { z } from 'zod'; import { zodResolver } from '@hookform/resolvers/zod'
const Schema = z.object({ email: z.string().email(), password: z.string().min(8) })
type FormData = z.infer<typeof Schema>
export default function SignUp(){
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<FormData>({ resolver: zodResolver(Schema) })
  return (<div className="card"><h1 className="text-xl font-bold mb-4">Create your account</h1>
    <form onSubmit={handleSubmit(async d=>{ await new Promise(r=>setTimeout(r,400)); alert('Sign up OK (mock). Proceed to MFA login.') })} className="space-y-3">
      <div><label className="label">Email</label><input className="input" type="email" {...register('email')} />{errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}</div>
      <div><label className="label">Password</label><input className="input" type="password" {...register('password')} />{errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}</div>
      <button className="btn btn-primary" disabled={isSubmitting}>Create account</button>
    </form></div>)
}
