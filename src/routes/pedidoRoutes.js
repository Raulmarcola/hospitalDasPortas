import * as pedidoController from '../controllers/pedidoController.js';
import express from 'express';

import { pedidoCreateSchema, pedidoUpdateSchema } from '../controllers/pedidoController.js';

const route = express.Router()

route.post('/', validate(pedidoCreateSchema), pedidoController.adicionarPedido);

route.get('/', pedidoController.listarPedidos);

route.patch('/', validate(pedidoUpdateSchema), pedidoController.atualizarPedido);

route.delete('/', pedidoController.deletarPedido);

export default route;