  function step2() {
  

    function aTemporal(id){
        for(let i in baralhoInter){

            if(baralhoInter[i].id === String(id)){



                let mkAtemp = document.createElement('img');
                mkAtemp.src = `./Imagens/${baralhoInter[i].image}.jpg`;
                mkAtemp.className = 'cardLeitura2';


                let criarDivs = document.createElement("div");
                criarDivs.className = "caixaCard";


               // criarDivs.appendChild(mkAtemp);
                
                makeDivCards.appendChild(criarDivs);
                makeDivInter.innerHTML = `
                <div class="Lpt1"><img src="./Imagens/${baralhoInter[i].image}.jpg" 
                class="cardLeitura2"><p>${baralhoInter[i].description}</p></div>`;

            }

    }

  }   
  
      
  function aTemporal2(id){
    for(let i in baralhoInter){

        if(baralhoInter[i].id === String(id)){



            let mkAtemp = document.createElement('img');
            mkAtemp.src = `./Imagens/${baralhoInter[i].image}.jpg`;
            mkAtemp.className = 'cardLeitura2';


            let criarDivs = document.createElement("div");
            criarDivs.className = "caixaCard";


           // criarDivs.appendChild(mkAtemp);
            
            makeDivCards2.appendChild(criarDivs);
            makeDivInter2.innerHTML = `
            <div class="Lpt1"><img src="./Imagens/${baralhoInter[i].image}.jpg" 
            class="cardLeitura2"><p>${baralhoInter[i].description}</p></div>`;

        }

}

}   



let makeContainer = document.createElement("div");//ContainerPai
makeContainer.className = 'containerL';

let makeTitulo1 = document.createElement("div");///////////
makeTitulo1.className = 'topotitle';////////////////DIV PARA O H1
let makeH1 = document.createElement("h1");/////////// ELEMENTO H1
makeH1.innerHTML = 'INTERPRETAÇÃO DAS CARTAS';///////
const comment1 = document.createComment("Título príncipal");

let makeDivInner = document.createElement("div");///////////
makeDivInner.className = 'inner';////////////////

let makeDivFuturo = document.createElement("div");///////////
makeDivFuturo.className = 'futuroL';////////////////
const comment2 = document.createComment("Leitura para o Ponto Forte");
let makeH2 = document.createElement("h2");
makeH2.className = 'nameCards';/////////////////Nome das cartas

let makeDivCards = document.createElement("div");////////
makeDivCards.className = 'cards';////////////////////////////////

let makeDivCards2 = document.createElement("div");////////
makeDivCards2.className = 'cards';////////////////////////////////  

let makeDivInter = document.createElement("div");///////////
makeDivInter.className = 'interpretacao';////////////////DIV PARA O H1
const comment3 = document.createComment("Interpretação");////////////////////////////////        

let makeDivInter2 = document.createElement("div");///////////
makeDivInter2.className = 'interpretacao';////////////////DIV PARA O interoretação
//const comment4 = document.createComment("Interpretação 2");////////////////////////////////  


document.body.appendChild(makeContainer);//1
makeContainer.appendChild(makeTitulo1);//2
makeTitulo1.appendChild(makeH1),makeTitulo1.appendChild(comment1);//3
makeTitulo1.appendChild(makeDivInner);//4
makeDivInner.appendChild(makeDivFuturo),makeDivFuturo.appendChild(comment2);//5
makeDivFuturo.appendChild(makeH2);//6
makeDivFuturo.appendChild(makeDivCards);
makeDivFuturo.appendChild(makeDivInter);



let futuroCartas = document.querySelector('.futuroL');

makeH2.textContent = `Suas cartas para o seu ponto forte foram: ${arcanoForte[0].name}, ${PontoFORTE[0].name} e ${PontoFORTE[1].name}`;

let allFuturo = [...arcanoForte, ...PontoFORTE];
//  let cardPlace1 = document.querySelector('.cards');

// futuroCartas.textContent = `${testCard[0].name}, ${testCard[1].name} e ${testCard[2].name}`;

  
for(let indx of allFuturo){

let criarDivs = document.createElement("div");
criarDivs.className = "caixaCard";

let criarImgCard = document.createElement("img");
criarImgCard.className = 'cardLeitura1';
criarImgCard.src = `./Imagens/${indx.image}.jpg`;

criarDivs.appendChild(criarImgCard);
makeDivCards.appendChild(criarDivs);

}



if(!cardAntes2){
alert('Somente o Card Final [PONTO FORTE]');



// Sexo = ['masculino']
if(FortecardFinal < 10){

cardProce = String(`0${FortecardFinal}`);
aTemporal(cardProce);
}else{
aTemporal(FortecardFinal);
}




}else{

alert('Card atemporal + Final [PONTO FORTE]' );


//Sexo = ['masculino']


makeDivFuturo.appendChild(makeDivInter2);
makeDivInter2.appendChild(makeDivCards2);


if(FortecardFinal < 10){

cardProce = String(`0${FortecardFinal}`);
aTemporal(cardAntes2);
aTemporal2(cardProce);

}else{
aTemporal(cardAntes2);
aTemporal2(FortecardFinal);

}


}

}
