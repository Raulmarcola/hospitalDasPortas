import db from '../db/db.js'

export const findAll = async (idItemPedido, valorParcial, idPedido) =>{
    let sql = 'SELECT * FROM itemPedido';
    const values = [];
    const conditions = [];

    if(idItemPedido){
        conditions.push('idItemPedido = ?')
        values.push(idItemPedido)
    }

    if(valorParcial){
        conditions.push('valorParcial = ?')
        values.push(valorParcial)
    }

    if(idPedido){
        conditions.push('idPedido = ?')
        values.push(idPedido)
    }

    if(conditions.length > 0){
        sql += ' WHERE ' + conditions.join(' AND ')
    }

    const [rows] = await db.query(sql, values);

    return rows;
};

export const create = async (itemPedidoDados) => {
    const novoItemPedido = {
        ...itemPedidoDados
    }

    await db.query(' INSERT INTO itemPedido SET ? ', novoItemPedido);
    // Demos o nome da função no javaScript de create, mas o comando sql é insert into <tabela> set <dados>
    // Create no mysql serve para criar uma tabela

    return novoItemPedido;
};

export const update = async (itemPedidoDados, idItemPedido) =>{

    const [resultado] = await db.query(' UPDATE itemPedido SET ? WHERE idItemPedido = ?' [itemPedidoDados, idItemPedido])
    return resultado.affectedRows > 0;

};

export const remove = async (idItemPedido) =>{
    const [resultado] = await db.query(' DELETE itemPedido WHERE idItemPedido = ? ', idItemPedido)
    return resultado.affectedRows > 0;
};