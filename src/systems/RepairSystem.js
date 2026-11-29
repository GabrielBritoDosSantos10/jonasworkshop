
import { repairs } from "../data/repairs.js";
import { materials } from "../data/materials.js";
import { MaterialSystem } from "./MaterialSystem.js";

export class RepairSystem {
    constructor() {
        this.currentRepair = null;
        this.currentStepIndex = 0;
        this.selectedMaterial = null;
        this.attempts = 0;
        this.status = "idle";
        this.history = [];

        //Tipos de reparos
        this.repairtypes = [
            "insideRepair",
            "screenRepair",
            "softwareRepair"
        ]

    }


    // Inicia um reparo pelo ID
    startRepair(repairId) {
        const repair = repairs.find(item => item.id === repairId);

        if (!repair) {
            return {
                success: false,
                message: "Reparo não encontrado."
            };
        }

        if (this.status === "in_progress") {
            return {
                success: false,
                message: "Já existe um reparo em andamento."
            };
        }

        this.currentRepair = repair;
        this.currentStepIndex = 0;
        this.selectedMaterial = null;
        this.attempts = 0;
        this.status = "in_progress";

        return {
            success: true,
            message: "Reparo iniciado!",
            repair: this.currentRepair,
            repairtypes: this.repairtypes,
            currentStep: this.getCurrentStep()
        };
    }

    // Retorna o reparo atual
    getCurrentRepair() {
        //checa o tipo do reparo

        switch (this.currentRepair.type) {
            case "insideRepair": alert("necessita fazer um reparo interno")
                break;

            case "screenRepair": alert("necessita fazer reparo externo")
                break;

            default: alert("necessita fazer reparo no software")
        }

        return this.currentRepair;
    }

    //pega o dispositivo danificado e o componente compatível
    defineDamagedEffect() {

        const damageEffect = new MaterialSystem();
        damageEffect.checagem(order);

        const device = damageEffect.checagem(order);
        console.log(device)

        const componente = damageEffect.checagem(order);
        console.log(componente)

        //tipo do problema identificado
        // let damageEffectIdentified = Math.floor(Math.random() * 5) + 0
        // console.log(damageEffectIdentified)
    }

    //identifica qual alternativa foi escolhida
    pergunta() {

        let questaoA = document.querySelector("#questaoA")
        let questaoB = document.querySelector("#questaoB")
        let questaoC = document.querySelector("#questaoC")
        let questaoD = document.querySelector("#questaoD")

        questaoA.addEventListener("click", () => {
            alert("A foi clicada")
        })
        questaoB.addEventListener("click", () => {
            alert("B foi clicada")
        })
        questaoC.addEventListener("click", () => {
            alert("C foi clicada")
        })
        questaoD.addEventListener("click", () => {
            alert("D foi clicada")
        })
    }

    //faz questões científicas relacionadas ao componente e ao produto
    questionMaker() {
        let scienceQuestion = [
            "Qual elemento química é responsável pelo funcionamento da tela?",

            "As baterias recarregáveis funcionam por meio de reações eletroquímicas. Qual é o nome do processo responsável pela conversão de energia química em energia elétrica?",

            "Qual elemento é responsável pela reação de semiconutores?",

            "Qual elemento químico é utilizado na fabricação de telas sensíveis ao toque por meio do óxido de índio e estanho (ITO)?",

            "Qual metal é utilizado em baterias de íons de lítio, muito comuns em celulares?",

            "Qual metal é bastante utilizado na fabricação de fios e componentes condutores responsáveis pela passagem de corrente elétrica nos celulares?"
        ]

        let valor = Math.floor(Math.random() * 1)

        pergunta(scienceQuestion[valor])
    }

    //respostas do questionmaker OBS: Falta concluir essa parte
    answers() {
        let scienceAnswer = [
            "Resposta: Índio (In). É utilizado na forma de óxido de índio e estanho (ITO), um material transparente e condutor presente em telas sensíveis ao toque.",

            "Resposta: Conversão eletroquímica de energia, por meio de reações de oxidação e redução (redox).",

            "Resposta: Silício (Si). É amplamente utilizado na fabricação de chips e circuitos integrados.",

            "Resposta: Índio (In)",

            "Resposta: Lítio (Li)",

            "Resposta: Cobre (Cu)"
        ]
    }

    // Retorna a etapa atual
    getCurrentStep() {
        if (!this.currentRepair) {
            return null;
        }

        return this.currentRepair.steps[this.currentStepIndex] ?? null;
    }

    // Verifica se o material escolhido é adequado
    submitMaterial(materialId) {
        if (this.status !== "in_progress") {
            return {
                success: false,
                message: "Não existe um reparo em andamento."
            };
        }

        if (this.getCurrentStep() !== "material_selection") {
            return {
                success: false,
                message: "Não é o momento de selecionar um material."
            };
        }

        const material = materials.find(item => item.id === materialId);

        if (!material) {
            return {
                success: false,
                message: "Material não encontrado."
            };
        }

        this.attempts++;

        const correctMaterialId =
            this.currentRepair.materialQuestion.correctMaterialId;

        if (materialId === correctMaterialId) {
            this.selectedMaterial = material;

            return {
                success: true,
                correct: true,
                message: "Material correto!",
                explanation: this.currentRepair.materialQuestion.explanation,
                material,
                status: this.status = "in_progress",
                step: this.currentStepIndex
            };
        }

        return {
            success: true,
            correct: false,
            message: "Esse material não é o mais adequado.",
            explanation: this.currentRepair.materialQuestion.explanation,
            selectedMaterial: material
        };

    }

    // Avança para a próxima etapa
    completeStep() {
        if (this.status !== "in_progress") {
            return {
                success: false,
                message: "Não existe um reparo em andamento."
            };
        }

        const currentStep = this.getCurrentStep();

        if (!currentStep) {
            return {
                success: false,
                message: "Nenhuma etapa disponível."
            };
        }

        if (
            currentStep === "material_selection" &&
            !this.selectedMaterial
        ) {
            return {
                success: false,
                message: "Escolha o material correto antes de continuar."
            };
        }

        this.currentStepIndex++;

        if (this.currentStepIndex >= this.currentRepair.steps.length) {
            return this.finishRepair();
        }

        return {
            success: true,
            message: "Etapa concluída!",
            nextStep: this.getCurrentStep(),
            progress: this.getProgress(),
            status: this.status = "in_progress"
        };
    }

    // Finaliza o reparo
    finishRepair() {
        this.status = "completed";

        const result = {
            repairId: this.currentRepair.id,
            repairName: this.currentRepair.name,
            selectedMaterial: this.selectedMaterial,
            attempts: this.attempts,
            status: this.status,
            completedAt: new Date().toISOString()
        };

        this.history.push(result);

        return {
            success: true,
            message: "Reparo concluído com sucesso!",
            result
        };
    }

    // Retorna o progresso do reparo
    getProgress() {
        if (!this.currentRepair) {
            return 0;
        }

        return Math.round(
            (this.currentStepIndex / this.currentRepair.steps.length) * 100
        );
    }

    // Retorna o resultado do reparo atual
    getResult() {
        if (this.status !== "completed") {
            return null;
        }

        return this.history[this.history.length - 1] ?? null;
    }

    // Cancela o reparo atual
    cancelRepair() {
        if (this.status !== "in_progress") {
            return {
                success: false,
                message: "Não existe um reparo em andamento."
            };
        }

        this.currentRepair = null;
        this.currentStepIndex = 0;
        this.selectedMaterial = null;
        this.attempts = 0;
        this.status = "idle";

        return {
            success: true,
            message: "Reparo cancelado."
        };
    }

}
