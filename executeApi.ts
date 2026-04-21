import request from './index'

export const executeApi = {
  goToTarget: (data: { executorId: string; target: { lat: number; lng: number } }) =>
    request.post('/execute/go', data),
  startWork: (executorId: string) =>
    request.post(`/execute/start/${executorId}`),
  returnBase: (executorId: string) =>
    request.post(`/execute/return/${executorId}`),
  getExecutorStatus: (executorId: string) =>
    request.get(`/execute/status/${executorId}`)
}