import request from './index'

export function login(username: string, password: string) {
  return request.post('/login', { username, password })
}

export function getUserInfo() {
  return request.get('/user/info')
}

export function updateUserInfo(data: any) {
  return request.put('/user/update', data)
}

export function changePassword(oldPassword: string, newPassword: string) {
  return request.put('/user/change-password', { oldPassword, newPassword })
}
