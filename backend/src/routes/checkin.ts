import express from 'express'
import { getCheckinStatus, doCheckin, getCheckinHistory } from '../controllers/checkin'

const router = express.Router()

router.get('/status', getCheckinStatus)
router.post('/', doCheckin)
router.get('/history', getCheckinHistory)

export default router
