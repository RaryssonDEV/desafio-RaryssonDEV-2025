class RecintosZoo {

    constructor() {
        this.animaisValidos = ["MACACO", "CROCODILO"];
        this.recintos = [
            { id: 1, total: 10, ocupado: 5 }, 
            { id: 2, total: 5, ocupado: 2 },  
            { id: 3, total: 7, ocupado: 5 },  
            { id: 4, total: 8, ocupado: 3 },   
        ];

        this.recintosPorAnimal = {
            "CROCODILO": [4],
            "MACACO": [1, 2, 3]
        };
    }

    analisaRecintos(animal, quantidade) {
       
        if (!this.animaisValidos.includes(animal)) {
            return { erro: "Animal inválido", recintosViaveis: false };
        }

        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            return { erro: "Quantidade inválida", recintosViaveis: false };
        }

        
        const idsPermitidos = this.recintosPorAnimal[animal] || [];

        const recintosViaveis = this.recintos
            .filter(r => idsPermitidos.includes(r.id) && (r.total - r.ocupado) >= quantidade)
            .map(r => `Recinto ${r.id} (espaço livre: ${r.total - r.ocupado} total: ${r.total})`);

        if (recintosViaveis.length === 0) {
            return { erro: "Não há recinto viável", recintosViaveis: false };
        }

        return { erro: false, recintosViaveis };
    }
}

export { RecintosZoo as RecintosZoo };
