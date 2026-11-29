
export class MaterialSystem {
    constructor(dados) {
        this.componente = dados.a;
        this.device = dados.b;
        this.quantidade = dados.c;
        this.situacao = dados.d;
        this.ID = dados.e;

        //device representa o dispositivo que o elemento conserta
    }

    //consulta(order) {

    // if (this.situacao == "Inexistente") {
    //     alert("Dispositivo não é comercializado em nossa loja")
    // }

    //}

    //consulta todos os materiais
    consultaEstoque() {
        elementos.forEach((material) => {
            console.log(material.componente);
        });
    }

    consultaID(ide) {
        elementos.forEach((material) => {
            if (material.ID == ide) {
                console.log(material.componente);
            }
        });
    }

    //checa se tem materiais disponíveis para a manutenção e se o player escolheu o material certo
    checagem(order) {

        if (
            this.componente == order.componente &&
            this.device == order.device &&
            this.situacao == "Existente" &&
            this.quantidade > 0
        ) {
            alert("O dispositivo é compatível, é possível fazer o reparo!");

            return this.device;
        }

        else if (
            this.componente == order.componente &&
            this.device == order.device &&
            this.situacao == "Inexistente"
        ) {
            alert("Dispositivo não é comercializado em nossa loja");
            return null;
        }

        else if (
            this.componente == order.componente &&
            this.device == order.device &&
            this.quantidade == 0
        ) {
            alert("Peça " + this.quantidade + " em falta, não é possível fazer o reparo");
            return null;
        }

        else {
            alert("Dispositivo não compatível");
            return null;
        }
    }
}


//Compatibilidade de cada um
//inexistente indica que o elemento não existe na loja
//c indica estoque do b
let cobre = new MaterialSystem({
    a: "Cobre",
    b: "Celular",
    c: 2,
    d: "Inexistente",
    e: 1
});

let ouro = new MaterialSystem({
    a: "Ouro",
    b: "Conectores",
    c: 3,
    d: "Existente",
    e: 2
});

let silicio = new MaterialSystem({
    a: "Silício",
    b: "chips",
    c: 0,
    d: "Inexistente",
    e: 3
});

let indio = new MaterialSystem({
    a: "Indio",
    b: "Película",
    c: 5,
    d: "Existente",
    e: 4
});

let estanho = new MaterialSystem({
    a: "Estanho",
    b: "Soldagem",
    c: 1,
    d: "Existente",
    e: 5
});

let litio = new MaterialSystem({
    a: "Lítio",
    b: "Baterias",
    c: 4,
    d: "Inexistente",
    e: 6
});


//Array que lista todos os objetos
export let elementos = [
    cobre,
    ouro,
    silicio,
    indio,
    estanho,
    litio
];

//Todos os componentes que tem no jogo
let componente = [
    "Cobre",
    "Ouro",
    "Silício",
    "Índio",
    "Estanho",
    "Lítio"
];

//Todos os dispositivos que tem no jogo
let dispositivo = [
    "Celular",
    "Conectores",
    "Chips",
    "Película",
    "Soldagem",
    "Baterias"
];

function pedido() {

    let valor = Math.floor(Math.random() * 3);

    let questions = [
        {
            questao: "Pode me ajudar? Meu celular trincou a tela",
            componente: "Indio",
            device: "Película"
        },
        {
            questao: "Meu celular está descarregando muito rápido, o que pode ser?",
            componente: "Lítio",
            device: "Baterias"
        },
        {
            questao: "Com licença, meu celular não está ligando, pode consertá-lo?",
            componente: "Silício",
            device: "chips"
        },
        {
            questao: "Meu celular liga, vibra e recebe notificações, mas a tela permanece completamente preta. O que pode estar acontecendo?",
            componente: "Índio",
            device: "Película"
        },

        {
            questao: "Percebi que a parte traseira do meu celular está deformada e parece estar sendo pressionada por dentro. O que pode ser?",
            componente: "Lítio",
            device: "Baterias"
        },
        {
            questao: "Meu celular demora muito para carregar, mesmo utilizando um carregador original. O que pode estar causando isso?",
            componente: "Bateria",
            device: "Cobre (Cu)"
        }
    ];

    let order = questions[valor];

    alert(order.questao);

    return order;
}

const order = pedido();

const material = elementos.find(item =>
    item.componente == order.componente &&
    item.device == order.device
);

if (material) {
    const device = material.checagem(order);

    console.log(device);
}


// function pedido() {

//     valor = Math.floor(Math.random() * 5) + 0
//     valorDois = Math.floor(Math.random() * 5) + 0

//     let order = {
//         material: elementos[valor],
//         componente: componente[valor],
//         dispositivo: dispositivo[valorDois],
//         quantidade: elementos[valor].quantidade
//     }

//     alert(order.componente + " " + order.dispositivo + " " + order.quantidade)
//     elementos[valor].consulta(order.componente + order.dispositivo + order.quantidade)
// }

// pedido()


//ANOTAÇÕES SOBRE O QUE CADA ELEMENTO QUÍMICO PARTICIPA EM DETERMINADA MANUTENÇÃO

// Elemento químico    Propriedade    Aplicação no celular
//- Cobre (Cu)    Alta condutividade elétrica    Contatos e circuitos elétricos.
//- Ouro (Au)    Alta condutividade e resistência à corrosão    Conectores e contatos eletrônicos.
//- Silício (Si)    Propriedades semicondutoras    Processadores e chips.
//- Índio (In)    Forma compostos transparentes e condutores    Telas sensíveis ao toque (ITO).
//-Estanho (Sn)    Baixo ponto de fusão em ligas de solda    Soldagem de componentes eletrônicos.
//- Lítio (Li)    Alta capacidade eletroquímica    Baterias recarregáveis.
// Cobalto (Co)    Estabilidade eletroquímica em determinados compostos    Baterias de íons de lítio.
// Níquel (Ni)    Participa de reações eletroquímicas    Baterias recarregáveis.
// Alumínio (Al)    Baixa densidade e boa resistência à corrosão    Estrutura e componentes internos.
// Neodímio (Nd)    Forte propriedade magnética em ligas    Alto-falantes e motores de vibração.
// Tântalo (Ta)    Forma óxidos com propriedades dielétricas    Capacitores eletrônicos.
// Prata (Ag)    Excelente condutividade elétrica    Materiais e contatos condutores.

// Exemplos específicos de manutenção
// - Troca de tela: o vidro temperado utiliza materiais à base de sílica, enquanto o ITO utiliza índio e estanho.
// - Reparo de placa-mãe: o estanho é utilizado em ligas de solda para fixar componentes.
// - Substituição de bateria: o lítio é um dos elementos fundamentais das baterias recarregáveis.
// - Reparo de conectores: o ouro é utilizado em contatos por sua resistência à corrosão.
// - Reparo de alto-falantes: o neodímio pode compor os ímãs utilizados no sistema.
