import request from './index'

export const diagnoseApi = {
  getResult: (taskId: string) =>
    request.get(`/diagnose/result/${taskId}`),
  getRiskMap: (plotId: string) =>
    request.get(`/diagnose/risk-map/${plotId}`),
  getAbnormalList: (plotId: string) =>
    request.get(`/diagnose/abnormal/${plotId}`)
}