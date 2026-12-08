import express from 'express';

import * as usuarioController from '../controllers/usuarioController.js';

import { usuarioCreateSchema, usuarioUpdateSchema } from '../controllers/usuarioController.js';

const route = express.Router()

route.post('/', validate(usuarioCreateSchema), usuarioController.adicionarUsuario);

route.get('/', usuarioController.listarUsuario);

route.put('/:cpf', validate(usuarioUpdateSchema), usuarioController.atualizarUsuario);

route.delete('/:cpf', usuarioController.deletarUsuario);

export default route;