const mysql = require('mysql2/promise'); 

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '1234', 
    database: 'sistema_seguro', 
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};


let pool;


async function initializePool() {
    try {
        pool = mysql.createPool(dbConfig);
        
       
        await pool.getConnection(); 
        
        console.log('Conexão com o banco de dados MySQL estabelecida com sucesso!');
        return pool;
    } catch (error) {
       
        console.error('ERRO CRÍTICO DE CONEXÃO COM O BANCO DE DADOS:');
        console.error(`Causa: ${error.code} - ${error.message}`);
        console.error('Verifique se o MySQL está ativo, se as credenciais estão corretas e se o DB "sistema_seguro" existe.');
        
        process.exit(1); 
    }
}


module.exports = initializePool();