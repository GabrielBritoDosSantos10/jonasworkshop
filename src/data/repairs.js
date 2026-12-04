
export const repairs = [
    {
        id: "screen_repair",
        name: "Troca de tela",
        component: "screen",
        title: "Tela quebrada",
        description: "O aparelho sofreu uma queda e sua tela está trincada.",
        difficulty: "easy",

        materialQuestions: [
            {
                question: "Qual material é utilizado na cobertura transparente de muitas telas de smartphones?",
                options: [
                    { id: "glass", name: "Vidro" },
                    { id: "copper", name: "Cobre" },
                    { id: "graphite", name: "Grafite" }
                ],
                correctMaterialId: "glass",
                explanation: "O vidro apresenta transparência e dureza superficial, sendo utilizado na cobertura de telas."
            },
            {
                question: "Qual material pode ser utilizado para fixar componentes durante a montagem de uma tela?",
                options: [
                    { id: "adhesive", name: "Adesivo próprio para eletrônicos" },
                    { id: "wood", name: "Madeira" },
                    { id: "paper", name: "Papel comum" }
                ],
                correctMaterialId: "adhesive",
                explanation: "Adesivos específicos para eletrônicos permitem a fixação adequada de componentes."
            },
            {
                question: "Qual material é adequado para limpar uma superfície de tela delicada?",
                options: [
                    { id: "microfiber", name: "Pano de microfibra" },
                    { id: "sandpaper", name: "Lixa" },
                    { id: "steel", name: "Palha de aço" }
                ],
                correctMaterialId: "microfiber",
                explanation: "A microfibra permite limpar superfícies delicadas sem a abrasividade de materiais rígidos."
            }
        ],

        steps: [
            "diagnosis",
            "material_selection",
            "replacement",
            "testing",
            "recycling"
        ]
    },

    {
        id: "battery_repair",
        name: "Substituição de bateria",
        component: "battery",
        title: "Bateria com baixa autonomia",
        description: "O aparelho está descarregando rapidamente.",
        difficulty: "medium",

        materialQuestions: [
            {
                question: "Qual material é utilizado como ânodo em muitas baterias de íons de lítio?",
                options: [
                    { id: "graphite", name: "Grafite" },
                    { id: "glass", name: "Vidro" },
                    { id: "rubber", name: "Borracha" }
                ],
                correctMaterialId: "graphite",
                explanation: "O grafite é utilizado como material do ânodo em muitas baterias de íons de lítio."
            },
            {
                question: "Qual material pode ser utilizado como isolante elétrico em componentes?",
                options: [
                    { id: "plastic", name: "Plástico isolante" },
                    { id: "copper", name: "Cobre" },
                    { id: "aluminum", name: "Alumínio" }
                ],
                correctMaterialId: "plastic",
                explanation: "Materiais plásticos isolantes ajudam a evitar contatos elétricos indesejados."
            },
            {
                question: "Qual característica é importante em materiais utilizados no isolamento de baterias?",
                options: [
                    { id: "insulation", name: "Isolamento elétrico" },
                    { id: "conductivity", name: "Alta condutividade elétrica" },
                    { id: "transparency", name: "Transparência óptica" }
                ],
                correctMaterialId: "insulation",
                explanation: "O isolamento elétrico ajuda a evitar contatos indevidos entre partes condutoras."
            }
        ],

        steps: [
            "diagnosis",
            "material_selection",
            "replacement",
            "testing",
            "recycling"
        ]
    },

    {
        id: "charging_port_repair",
        name: "Reparo do conector de carga",
        component: "charging_port",
        title: "Celular não carrega",
        description: "O aparelho não reconhece o carregador.",
        difficulty: "medium",

        materialQuestions: [
            {
                question: "Qual metal é amplamente utilizado em contatos elétricos devido à sua alta condutividade?",
                options: [
                    { id: "copper", name: "Cobre" },
                    { id: "glass", name: "Vidro" },
                    { id: "wood", name: "Madeira" }
                ],
                correctMaterialId: "copper",
                explanation: "O cobre possui alta condutividade elétrica e é utilizado em contatos e trilhas de circuitos."
            },
            {
                question: "Qual propriedade é importante para os contatos de um conector de carga?",
                options: [
                    { id: "conductivity", name: "Condutividade elétrica" },
                    { id: "absorption", name: "Absorção de água" },
                    { id: "transparency", name: "Transparência" }
                ],
                correctMaterialId: "conductivity",
                explanation: "A condutividade elétrica permite a passagem adequada de corrente pelos contatos."
            },
            {
                question: "Qual material pode ajudar a proteger componentes próximos contra contatos elétricos indesejados?",
                options: [
                    { id: "insulator", name: "Material isolante" },
                    { id: "copper", name: "Cobre" },
                    { id: "aluminum", name: "Alumínio" }
                ],
                correctMaterialId: "insulator",
                explanation: "Materiais isolantes ajudam a separar eletricamente componentes e conexões."
            }
        ],

        steps: [
            "diagnosis",
            "material_selection",
            "replacement",
            "testing",
            "recycling"
        ]
    }
];
