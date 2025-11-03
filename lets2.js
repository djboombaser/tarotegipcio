class card {
    constructor(id, name, description, image, number, arcano) {  
        this.id = id;
        this.name = name;
        this.description = description;
        this.image  = image;
        this.number = number;
        this.arcano = arcano;
      
    }
  /*
      id(){
    let nbm = this.id;
    return nbm;
    }*/
  
    deletar(id){
        for (let i in baralho) {
         if(baralho[i].id == id){
             baralho.splice(i,1);
             console.log('removido item do indice >' + id);
         }else{
            // console.log('PERCORRIDO ');
         }
            
        }
    }


    deletarSelect10(id){
        for (let i in select10) {
         if(select10[i].id == id){
            select10.splice(i,1);
             console.log('removido item do indice >' + id + ' em Select10');
         }else{
            // console.log('PERCORRIDO ');
         }
            
        }
    }

}


let actionsCard = new card();





/////////////Arrys qye receberao valores


let select10 = []; // AS 10 CARTAS SELECIONADAS PELO CONSULTANTE
let Set10 = 0; // FAZ A CONTA ATÉ CHEGAR A 10 E EXECUTAR UMA FUNÇÃO

///------------SELECIONA AS CARTAS POR ETAPA

////-------------FUTURO-------////

let futuro = []; // AS CARTAS SELECIONADAS PENSANDO NO FUTURO
let SetFuturo = 0; // FAZ A CONTA ATÉ CHEGAR A 3 E EXECUTAR UMA FUNÇÃO

let arcanoFuturo = []; // Arcano maior para interpretação do Futuro
let setArcanoFuturo = 0; // FAZ A CONTAGEM ATÉ CHEGAR A 1 E EXECUTA UMA FUNÇÃO

////-------------PONTO FORTE---------////

let PontoFORTE = []; // AS CARTAS SELECIONADAS PENSANDO NO PONTO FORTE
let SetPontoForte = 0; // FAZ A CONTA ATÉ CHEGAR A 3 E EXECUTAR UMA FUNÇÃO

let arcanoForte = []; // Arcano maior para interpretação do ponto forte
let setArcanoForte = 0; // FAZ A CONTAGEM ATÉ CHEGAR A 1 E EXECUTA UMA FUNÇÃO

////-------------PONTO FRACO ----------////

let PontoFraco = []; // AS CARTAS SELECIONADAS PENSANDO NO PONTO FRACO
let SetPontoFraco = 0; // FAZ A CONTA ATÉ CHEGAR A 3 E EXECUTAR UMA FUNÇÃO

let arcanoFraco = []; // Arcano maior para interpretação do ponto fraco
let setArcanoFraco = 0; // FAZ A CONTAGEM ATÉ CHEGAR A 1 E EXECUTA UMA FUNÇÃO

////-------------PERDIDA---------------/////

let CartaPerdida = []; // A CARTA NÃO ESCOLHIDA
let SetPerdido = 0; // FAZ A CONTA ATÉ CHEGAR A 1 E EXECUTAR UMA FUNÇÃO


///////PERFIL DO USUÁRIO

let UserName = [];
let Age = [];
let Sexo = [];
let email = [];