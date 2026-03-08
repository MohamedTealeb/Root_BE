import Router from 'express';

import { requireAdmin } from '../../middelware/auth.middleware.js';
import { validateContactUs } from './contact-us.validations.js';
import { createContactUsEntry, fetchAllContactUs } from './contact-us.controller.js';
import validate from '../../middelware/validate.js';
const router = Router();
router.post('/', validate(validateContactUs), createContactUsEntry);
router.use(requireAdmin);
router.get('/', fetchAllContactUs);
export default router;