import express from 'express'
import ctrl from '../controllers/qualification.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

router.route('/api/qualifications')
  .get(ctrl.list)
  .post(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.create)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.removeAll)

router.route('/api/qualifications/:id')
  .get(ctrl.read)
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.update)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.remove)

export default router