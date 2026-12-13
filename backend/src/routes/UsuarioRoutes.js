import { Router } from 'express'
import { asyncHandler } from '../middleware/asyncHandler.js'
import { usuarioController } from '../container.js'
import { validate } from '../middleware/validate.js'
import { criarUsuario } from  '../schemas/usuarioSchema.js'

const router = Router()

router.post('/', validate(criarUsuario), asyncHandler((req, res) => usuarioController.criar(req, res)))

export default router