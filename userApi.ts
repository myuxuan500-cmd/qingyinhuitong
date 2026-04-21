import request from './index'

export const userApi = {
  login: (data: { username: string; password: string }) =>
    request.post('/user/login', data),
  getUserInfo: () => request.get('/user/info'),
  logout: () => request.post('/user/logout'),
  getOperationLogs: () => request.get('/user/logs')
}