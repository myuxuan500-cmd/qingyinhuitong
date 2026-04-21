import request from './index'

export const systemApi = {
  getDeviceStatus: () => request.get('/system/devices'),
  getInterfaceStatus: () => request.get('/system/interfaces'),
  getEnvironment: () => request.get('/system/environment'),
  getSystemInfo: () => request.get('/system/info')
}