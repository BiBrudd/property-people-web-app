import type { Job, NewJob, Provider, Milestone } from '../types/job'
const j = async <T>(res: Response) => { if (!res.ok) throw new Error((await res.json()).detail || res.statusText); return res.json() as Promise<T> }
export async function createJob(payload: NewJob, idempotencyKey?: string): Promise<Job> {
  const res = await fetch('/v1/jobs', { method:'POST', headers:{'Content-Type':'application/json', ...(idempotencyKey?{'Idempotency-Key':idempotencyKey}:{})}, body: JSON.stringify(payload) })
  return j<Job>(res)
}
export async function listProviders(scope: string, location: string): Promise<Provider[]> {
  const res = await fetch(`/v1/providers?scope=${encodeURIComponent(scope)}&location=${encodeURIComponent(location)}`)
  const data = await j<{data: Provider[]}>(res); return data.data
}
export async function saveMilestones(jobId: string, milestones: Milestone[]): Promise<Job> {
  const res = await fetch(`/v1/jobs/${jobId}/milestones`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ milestones })})
  return j<Job>(res)
}
export async function rateJob(jobId: string, score: number, comment: string) {
  const res = await fetch(`/v1/jobs/${jobId}/ratings`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ score, comment }) })
  return j(res)
}
