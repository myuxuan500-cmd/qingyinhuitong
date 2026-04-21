import request from './index'

export const interveneApi = {
  generatePlan: (data: { riskId: string }) =>
    request.post('/intervene/generate', data),
  getPlan: (planId: string) =>
    request.get(`/intervene/plan/${planId}`),
  executePlan: (planId: string) =>
    request.post(`/intervene/execute/${planId}`)
}