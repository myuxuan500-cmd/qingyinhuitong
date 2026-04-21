import request from './index'

export const droneApi = {
  startInspect: (data: { plotId: string }) =>
    request.post('/drone/start-inspect', data),
  pauseInspect: () => request.post('/drone/pause'),
  returnHome: () => request.post('/drone/return-home'),
  getStatus: () => request.get('/drone/status'),
  getHistoryTasks: () => request.get('/drone/history')
}