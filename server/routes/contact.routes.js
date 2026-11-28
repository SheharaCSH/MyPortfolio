import express from 'express'
import ctrl from '../controllers/contact.controller.js'
import authCtrl from '../controllers/auth.controller.js'

const router = express.Router()

router.route('/api/contacts')
  .get(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.list)
  .post(ctrl.create)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.removeAll)

router.route('/api/contacts/:id')
  .get(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.read)
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.update)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, ctrl.remove)

export default router