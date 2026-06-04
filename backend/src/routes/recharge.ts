import express from 'express'
import { getRechargeRecords, doRecharge, getRechargeOptions } from '../controllers/recharge'

const router = express.Router()

router.get('/records', getRechargeRecords)
router.post('/', doRecharge)
router.get('/options', getRechargeOptions)

export default router
