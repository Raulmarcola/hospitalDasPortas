import * as usuarioService from '../services/usuarioService.js';
import Joi from 'joi';

// Criar os schemas que serão usados para validação dos dados

export const usuarioCreateSchema = Joi.object({
    // Declaração como atributos de um objeto
    cpf: Joi.string().required().length(11), // cpf é char(11), ou seja, tamanho fixo de 11 caracteres
    nome: Joi.string().required().max(100), // nome é um varchar(100), ou seja, tamanho variável de no máximo 100 caracteres
    telefone: Joi.number().required(),
    email: Joi.string().required().max(50), // varchar de tamanho 50
    endereco: Joi.string().required().max(100),
    bairro: Joi.string().allow('').max(50), // bairro não tem a regra NOT NULL, ou seja, não é obrigatório. Por isso allow(''), isto é, permita estar vazio
    cep: Joi.string().required().length(8),
    cidade: Joi.string().required().max(50),
    tipo: Joi.string().required().max(13),
    senha: Joi.string().required().max(200) // O máximo é 200 pois a senha sofrerá o hash
});

// Este agora é o schema para validar atualização, então alguns dados não estarão aqui por serem inalteráveis, como cpf
export const usuarioUpdateSchema = Joi.object({
    // Nenhum dos atributos será required pois não é obriagatório alterar algum campo específico no update
    nome: Joi.string().max(100),
    endereco: Joi.number(),
    email: Joi.string().max(50),
    endereco: Joi.string().max(100),
    bairro: Joi.string().max(50),
    cep: Joi.string().length(8),
    cidade: Joi.string().max(50),
    senha: Joi.string().max(200)
});
// Não poderá alterar o tipo, deve ser criado outro usuário

export const listarUsuario = async (req, res) =>{
    try{
        const {cpf, nome, cidade, telefone, email} = req.query; // query = /cpf=12345678910/nome=arthur... Nela a url tem chaves e valores. Faz sentido usar na busca pois vários dados podem ser capturados da url e não se sabe a ordem e quais serão.

        const usuarios = await usuarioService.findAll(cpf, nome, cidade, telefone, email); // Usar a função findAll que fizemos no service para buscar os usuários, em função dos parâmetros que pegamos

        res.json(usuarios); // devolvemos a constante usuarios que o que a função findAll retornar
    }catch (error){ // Tratando o que responderemos em caso de erro
        console.error(`Erro ao buscar usuários: ${error}`);
        res.status(500).json({error: 'Erro ao buscar usuários.'})
    }
};

export const adicionarUsuario = async (req, res) =>{
    try{
        const dados = req.body; // dados são capturados do corpo da requisição

        const novoUsuario = await usuarioService.create(dados); // novoUsuario utilizará a função create do usuarioService em função dos dados

        res.status(201).json({message: 'Usuário adicionado com sucesso!', data: novoUsuario}) //Retornaremos um json com o texto
    }catch (error){
        console.error('Erro ao adicionar usuário: ', error);
        if (error.code === 'ER_DUP_Entry'){
            return res.status(409).json({error: 'CPF já adicionado'})
        }
        console.error(`Erro ao adicionar usuário: ${error}`);
        res.status(500).json({error:"Erro ao adicionar usuário"});
    }
};

export const atualizarUsuario = async (req, res) =>{
    try{
        const {cpf} = req.params // params = /12345678910. Já que cpf é o único dado esperado da url na atualização, faz sentido usar params
        const dadosNovos = req.body
        // Pegando o cpf dos prâmetros da url que servirá para o Service fazer a consulta sql a partir do cpf
        // Os dados novos são a atualização que o usuário quer fazer. Estes virão do corpo da requisição

        const atualizacao = await usuarioService.update(cpf, dadosNovos);
        // Usando a função de update do usuarioService, fornecendo os dados que pegamos
        if(!atualizacao){
            return res.status(404).json({error: 'Usuario Não encontrado.'})
        }
        res.status(200).json({message: 'Usuário atualizado com sucesso!' })
    } catch(error){
        console.error(`Erro ao atualizar usuário: ${error}`);
        res.status(500).json({error: 'Erro ao atualizar usuário.'});
    }
};

export const deletarUsuario = async (req,res) =>{
    try{
        const {cpf} = req.params; // params = /12345678910. Já que cpf é o único dado esperado da url na exclusão, faz sentido usar params

        const exclusao = usuarioService.remove(cpf);

        if(!exclusao){
            return res.status(404).json({error: 'Usuário Não encontrado.'});
        }

        res.status(200).json({message: 'Usuário excluído com sucesso!'})
    }catch (error){
        console.error(`Erro ao excluir usuário: ${error}`)
        res.status(500).json({error: 'Erro ao excluir usuário.'})
    }
};