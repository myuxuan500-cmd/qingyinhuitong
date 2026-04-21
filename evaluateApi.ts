import request from './index'

export const evaluateApi = {
  getReport: (interveneId: string) =>
    request.get(`/evaluate/report/${interveneId}`),
  getBeforeAfter: (interveneId: string) =>
    request.get(`/evaluate/before-after/${interveneId}`),
  getGrowthPrediction: (plotId: string) =>
    request.get(`/evaluate/prediction/${plotId}`)
}