import request from './index'

export const plotApi = {
  getList: () => request.get('/plot/list'),
  addPlot: (data: { name: string; code: string; coordinates: any }) =>
    request.post('/plot/add', data),
  updatePlot: (plotId: string, data: any) =>
    request.put(`/plot/${plotId}`, data),
  deletePlot: (plotId: string) =>
    request.delete(`/plot/${plotId}`)
}