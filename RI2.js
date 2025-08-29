function Telefone(ddd, numero) {
    this.ddd = ddd;
    this.numero = numero;

    this.getDDD = function () { return this.ddd; }
    this.getDDDUpper = function () { return this.ddd.toUpperCase(); }
    this.getDDLLower = function () { return this.ddd.toLowerCase(); }
    this.setDDD = function (ddd) { this.ddd = ddd; }

    this.getNumero = function () { return this.numero; }
    this.getNumeroUpper = function () { return this.numero.toUpperCase(); }
    this.getNumeroLower = function () { return this.numero.toLowerCase(); }
    this.setNumero = function (numero) { this.numero = numero; }
}

function Endereco(rua, numero, cidade, estado) {
    this.rua = rua;
    this.numero = numero;
    this.cidade = cidade;
    this.estado = estado;

    this.getRua = function () { return this.rua; }
    this.getRuaUpper = function () { return this.rua.toUpperCase(); }
    this.getRuaLower = function () { return this.rua.toLowerCase(); }
    this.setRua = function (rua) { this.rua = rua; }

    this.getNumero = function () { return this.numero; }
    this.getNumeroUpper = function () { return this.numero.toUpperCase(); }
    this.getNumeroLower = function () { return this.numero.toLowerCase(); }
    this.setNumero = function (numero) { this.numero = numero; }

    this.getCidade = function () { return this.cidade; }
    this.getCidadeUpper = function () { return this.cidade.toUpperCase(); }
    this.getCidadeLower = function () { return this.cidade.toLowerCase(); }
    this.setCidade = function (cidade) { this.cidade = cidade; }

    this.getEstado = function () { return this.estado; }
    this.getEstadoUpper = function () { return this.estado.toUpperCase(); }
    this.getEstadoLower = function () { return this.estado.toLowerCase(); }
    this.setEstado = function (estado) { this.estado = estado; }
}

function Cliente(nome, telefoneCelular, email, endereco) {
    this.nome = nome;
    this.telefone = telefoneCelular;
    this.email = email;
    this.endereco = endereco;

    this.getNome = function () { return this.nome; }
    this.getNomeUpper = function () { return this.nome.toUpperCase(); }
    this.getNomeLower = function () { return this.nome.toLowerCase(); }
    this.setNome = function (nome) { this.nome = nome; }

    this.getEmail = function () { return this.email; }
    this.getEmailUpper = function () { return this.email.toUpperCase(); }
    this.getEmailLower = function () { return this.email.toLowerCase(); }
    this.setEmail = function (email) { this.email = email; }

    this.getCliente = function () {
        return `---------------------------------
Informações do cliente:
${this.getNome()}
-------------------------------
Telefone:
DDD: ${this.telefone.getDDD()}
Número: ${this.telefone.getNumero()}
--------------------------------
Cidade: ${this.endereco.getCidade()}
Estado: ${this.endereco.getEstado()}
--------------------------------`;
    }
}


let telefone1 = new Telefone("12", "9999999999");
let endereco1 = new Endereco("rua maritaca", "155", "SJC", "SP");
let cliente1 = new Cliente("Celso", telefone1, "lala@gmail.com", endereco1);


let telefone4 = new Telefone("11", "988888888");
let endereco4 = new Endereco("avenida brasil", "200", "São Paulo", "SP");
let cliente4 = new Cliente("Ana", telefone4, "ana@email.com", endereco4);


let telefone3 = new Telefone("21", "977777777");
let endereco3 = new Endereco("rua das flores", "45", "Rio de Janeiro", "RJ");
let cliente3 = new Cliente("Carlos", telefone3, "carlos@email.com", endereco3);

let telefone2 = new Telefone("31", "966666666");
let endereco2 = new Endereco("praça central", "10", "Belo Horizonte", "MG");
let cliente2 = new Cliente("Mariana", telefone2, "mariana@email.com", endereco2);


console.log(cliente1.getCliente());




//
let Lista =[
    cliente1,
    cliente2,
    cliente3,
    cliente4
]

//
let ListaO =[
    cliente1,
    cliente2,
    cliente3,
    cliente4
]




function receberCliente(clientes){
    listaCo=[]
    for(var i = 0; i< clientes.length; i++){
         listaCo.push(clientes[i].getNome());
        
    }
    listaCo = listaCo.sort()

    return listaCo

}

console.log(receberCliente(Lista))

