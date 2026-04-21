import request from './index'

export const sensorApi = {
  getMultispectral: (plotId: string) =>
    request.get(`/sensor/multispectral/${plotId}`),
  getAcoustic: (plotId: string) =>
    request.get(`/sensor/acoustic/${plotId}`),
  getSoil: (plotId: string) =>
    request.get(`/sensor/soil/${plotId}`),
  getRealTimeData: () => request.get('/sensor/realtime')
}