import mysql from "mysql2/promise"

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});
// createPool é uma função da biblioteca mysql que cria a conexão entre o banco de dados e a pasta
// Ele faz isso a partir de um objeto, o seu parâmetro, com os atributos que caracterizam o banco de dados (estão informados no env)

(async () =>{
    try{ const connection = db.getConnection();
        console.log('Conexão estabelecida com Sucesso');
        connection.release();
    }catch(error){
        console.error('Erro ao conectar com o banco de dados')
    }
})();

export default db;