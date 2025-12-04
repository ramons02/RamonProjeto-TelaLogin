 db.usuarios.insertOne({
    nome: "ramon",
    data_nascimento: new Date("1990-01-01"),
    cpf: "123.456.789-00",
    email: "ramon@example.com",
    senha: "senhaSegura123"
});
 db.usuarios.find().pretty()