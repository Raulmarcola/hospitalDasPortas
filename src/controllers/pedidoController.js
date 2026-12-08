import * as pedidoService from '../services/pedidoService';
import Joi from 'joi';

export const pedidoCreateSchema = Joi.object({
    valorTotal: Joi.string().required(),
    formaPagamento: Joi.string().required().max(30),
    statusPedido: Joi.string().required().max(30),
    cpf: Joi.string().required().length(11),
    idProduto: Joi.string().required()
});

export const pedidoUpdateSchema = Joi.object({
    valorTotal: Joi.string(),
    formaPagamento: Joi.string().max(30),
    statusPedido: Joi.string().max(30),
    cpf: Joi.string().length(11),
    idProduto: Joi.string()
});

export const listarPedidos = async (req, res)=>{
    try{
        const {idPedido, statusPedido, formaPagamento, valorTotal} = req.query;
        const pedidos = await pedidoService.findAll(idPedido, statusPedido, formaPagamento, valorTotal)

        res.json(pedidos)
    }catch(error){
        console.error(`Erro ao buscar pedidos.`)
        res.status(500).json({error: 'Erro ao buscar pedidos.'})
    }
};

export const adicionarPedido = async (req, res)=>{
    try {
        const dados = req.body;

        const novoPedido = await pedidoService.create(dados);

        res.status(201).json({message: 'Pedido adicionado com sucesso.', data: novoPedido})
    }catch(error){
        console.error(`Erro ao adicionar pedido: ${error}`)
        if(error.code === 'ER_DUP_ENTRY'){
            return res.status(409).json({error: 'Pedido já adicionado.'})
        }

        res.status(500).json({error: 'Erro ao adicionar pedido'})
    }
};

export const atualizarPedido = async (req, res)=>{
    // A principal atualização que será feita aqui é a do status do pedido
    try {
        const {idPedido} = req.params;
        const atualizado = await pedidoService.update(idPedido);

        if(!atualizado){
            return res.status(404).json({error: 'Pedido não encontrado.'})
        }
    } catch(error){
        console.error(`Erro ao atualizar pedido: ${error}`)
        res.status(500).json({error: 'Erro ao atualizar pedido.'})
    }
};

export const deletarPedido = async (req, res)=>{
    try{
        const {idPedido} = req.params;
        const exclusao = await pedidoService.remove(idPedido)

        if(!exclusao){
            return res.status(404).json({error: 'Pedido Não encontrado.'})
        }
    }catch(error){
        console.error(`Erro ao excluir pedido: ${error}`)
        res.status(500).json({error: 'Erro ao excluir pedido'})
    }
};