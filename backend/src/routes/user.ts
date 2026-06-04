import express from 'express'
import { register, login, getUserInfo, updateUserInfo, getUserBalance, recharge } from '../controllers/user'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.get('/info', getUserInfo)
router.put('/info', updateUserInfo)
router.get('/balance', getUserBalance)
router.post('/recharge', recharge)

export default router
