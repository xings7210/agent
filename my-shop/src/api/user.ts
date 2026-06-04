import request from './index'

export function getUserInfo() {
  return request.get('/user/info')
}

export function getMessages() {
  return request.get('/messages')
}

export function getMessageGroups() {
  return request.get('/message-groups')
}
