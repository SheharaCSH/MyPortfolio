import express from 'express'
import ctrl from '../controllers/project.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

router.route('/api/projects')
  .get(ctrl.list)
  .post(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.create)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.removeAll)

router.route('/api/projects/:id')
  .get(ctrl.read)
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.update)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.remove)

export default router