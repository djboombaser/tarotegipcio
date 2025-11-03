 //Criação dos elementos;
      function criarElementos(){

        let divSig = document.createElement("div");
        divSig.className='divSig';
        document.body.appendChild(divSig);



        function step1() {
  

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


      function aTemporal3menor(id){
        for(let i in baralhoInter){

            if(baralhoInter[i].id === String(id)){
                console.log('[CHEGOU ATÉ AQUI] '+ id );

            
                let mkAtemp = document.createElement('img');
                mkAtemp.src = `./Imagens/${baralhoInter[i].image}.jpg`;
                mkAtemp.className = 'cardLeitura2';


                let criarDivs = document.createElement("div");
                criarDivs.className = "caixaCardFlex";

                criarDivs.appendChild(mkAtemp);

                let grid50 = document.createElement("div");
                grid50.className = "grid50";

               
                
                grid50.appendChild(criarDivs);
             
                makeDivInter3.innerHTML = `
                <div class="Lpt1"><img src="./Imagens/${baralhoInter[i].image}.jpg" 
                class="cardLeitura2"><p>${baralhoInter[i].description}</p></div>`;

                makeArkMenor.appendChild(grid50);
                makeH1.appendChild(makeArkMenor);
           
            
            }

    }

  }     
      


    let makeContainer = document.createElement("div");//ContainerPai
    makeContainer.className = 'containerL';
    
    let makeTitulo1 = document.createElement("div");///////////
    makeTitulo1.className = 'topotitle';////////////////DIV PARA O H1
    let makeH1 = document.createElement("h1");/////////// ELEMENTO H1
    //makeH1.innerHTML = 'INTERPRETAÇÃO DAS CARTAS';///////
    const comment1 = document.createComment("Título príncipal");
    
    let makeArkMenor = document.createElement("div");/////////// ELEMENTO H1
      //  makeArkMenor.innerHTML = 'INTERPRETAÇÃO DAS CARTAS';///////
        makeArkMenor.className = 'gridArcMenor';////////////////


    let makeDivInner = document.createElement("div");///////////
    makeDivInner.className = 'inner';////////////////
    
  
    let makeDivFuturo = document.createElement("div");///////////
    makeDivFuturo.className = 'futuroL';////////////////
    const comment2 = document.createComment("Leitura para o futuro");

    let divh2 = document.createElement("div");///////////
    divh2.className = 'ttt';////////////////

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
    makeDivFuturo.appendChild(divh2);
    divh2.appendChild(makeH2);
    //makeDivFuturo.appendChild(makeH2);//6
    makeDivFuturo.appendChild(makeDivCards);
    makeDivFuturo.appendChild(makeDivInter);

    
  
    let futuroCartas = document.querySelector('.futuroL');
  
    makeH2.innerHTML = `<p>Suas cartas para o futuro foram: <br /><br /> ${arcanoFuturo[0].name}, <br /> ${futuro[0].name} e <br /> ${futuro[1].name}</p>`;
  
        let allFuturo = [...arcanoFuturo, ...futuro];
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
  


  if(!cardAntes){
      /*alert('Somente o Card Final');*/


 
     // Sexo = ['masculino']
    if(cardFinal < 10){

        cardProce = String(`0${cardFinal}`);

           aTemporal(cardProce);
         //  aTemporal3menor(futuro[0].id);

        
    }else{
        aTemporal(cardFinal);
       // aTemporal3menor(futuro[0].id);
    }

 


  }else{

    /*alert('Card atemporal + Final [FUTURO]');*/

    
    //Sexo = ['masculino']


    makeDivFuturo.appendChild(makeDivInter2);
    makeDivInter2.appendChild(makeDivCards2);
    

    if(cardFinal < 10){

        cardProce = String(`0${cardFinal}`);

        

        aTemporal(cardAntes);
        aTemporal2(cardProce);
       // aTemporal3menor(futuro[0].id);
        

    }else{
        aTemporal(cardAntes);
        aTemporal2(cardFinal);
        //aTemporal3menor(futuro[0].id);

    }


   


}




  
  
        }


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
      //  let makeH1 = document.createElement("div");/////////// ELEMENTO H1
       // makeH1.innerHTML = 'INTERPRETAÇÃO DAS CARTAS';///////
      //  makeH1.className = 'gridArcMenor';////////////////
        const comment1 = document.createComment("Título príncipal");
        
        let makeDivInner = document.createElement("div");///////////
        makeDivInner.className = 'inner';////////////////
        
        let makeDivFuturo = document.createElement("div");///////////
        makeDivFuturo.className = 'futuroL';////////////////
        const comment2 = document.createComment("Leitura para o Ponto Forte");
      
        let divh2 = document.createElement("div");///////////
        divh2.className = 'ttt';////////////////
    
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
        
        let makeDivInter3 = document.createElement("div");///////////
        makeDivInter3.className = 'gridArcMenor';////////////////DIV PARA O interoretação
        //const comment4 = document.createComment("Interpretação 2");////////////////////

        
        document.body.appendChild(makeContainer);//1
        makeContainer.appendChild(makeTitulo1);//2
     makeTitulo1.appendChild(comment1);//3    makeTitulo1.appendChild(makeH1)
        makeTitulo1.appendChild(makeDivInner);//4
        makeDivInner.appendChild(makeDivFuturo),makeDivFuturo.appendChild(comment2);//5
        makeDivFuturo.appendChild(divh2);
        divh2.appendChild(makeH2);
      //  makeDivFuturo.appendChild(makeH2);//6
        makeDivFuturo.appendChild(makeDivCards);
        makeDivFuturo.appendChild(makeDivInter);
     

        
        
        
        let futuroCartas = document.querySelector('.futuroL');
        
        makeH2.innerHTML = `<p>Suas cartas para o seu ponto forte foram:<br /><br/> ${arcanoForte[0].name}, <br/>${PontoFORTE[0].name} e <br />${PontoFORTE[1].name}</p>`;
        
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
        /*alert('Somente o Card Final [PONTO FORTE]');*/
        
        
        
        // Sexo = ['masculino']
        if(FortecardFinal < 10){
        
        cardProce = String(`0${FortecardFinal}`);
        aTemporal(cardProce);
        }else{
        aTemporal(FortecardFinal);
        }
        
        
        
        
        }else{
        
        /*alert('Card atemporal + Final [PONTO FORTE]' );*/
        
        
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
        
        function step3() {
  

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
    //  let makeH1 = document.createElement("div");/////////// ELEMENTO H1
     // makeH1.innerHTML = 'INTERPRETAÇÃO DAS CARTAS';///////
    //  makeH1.className = 'gridArcMenor';////////////////
      const comment1 = document.createComment("Título príncipal");
      
      let makeDivInner = document.createElement("div");///////////
      makeDivInner.className = 'inner';////////////////
      
      let makeDivFuturo = document.createElement("div");///////////
      makeDivFuturo.className = 'futuroL';////////////////
      const comment2 = document.createComment("Leitura para o Ponto Fraco");
    
      let divh2 = document.createElement("div");///////////
      divh2.className = 'ttt';////////////////
  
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
      
      let makeDivInter3 = document.createElement("div");///////////
      makeDivInter3.className = 'gridArcMenor';////////////////DIV PARA O interoretação
      //const comment4 = document.createComment("Interpretação 2");////////////////////

      
      document.body.appendChild(makeContainer);//1
      makeContainer.appendChild(makeTitulo1);//2
   makeTitulo1.appendChild(comment1);//3    makeTitulo1.appendChild(makeH1)
      makeTitulo1.appendChild(makeDivInner);//4
      makeDivInner.appendChild(makeDivFuturo),makeDivFuturo.appendChild(comment2);//5
      makeDivFuturo.appendChild(divh2);
      divh2.appendChild(makeH2);
    //  makeDivFuturo.appendChild(makeH2);//6
      makeDivFuturo.appendChild(makeDivCards);
      makeDivFuturo.appendChild(makeDivInter);
   

      
      
      
      let futuroCartas = document.querySelector('.futuroL');
      
      makeH2.innerHTML = `<p>Suas cartas para o seu ponto fraco foram:<br /><br/> ${arcanoFraco[0].name}, <br/>${PontoFraco[0].name} e <br />${PontoFraco[1].name}</p>`;
      
      let allFuturo = [...arcanoFraco, ...PontoFraco];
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
      
      
      
      if(!cardAntes3){
      /*alert('Somente o Card Final [PONTO FRACO]');*/
      
      
      
      // Sexo = ['masculino']
      if(FracocardFinal < 10){
      
      cardProce = String(`0${FracocardFinal}`);
      aTemporal(cardProce);
      }else{
      aTemporal(FracocardFinal);
      }
      
      
      
      
      }else{
      
      /*alert('Card atemporal + Final [PONTO FRACO]' );*/
      
      
      //Sexo = ['masculino']
      
      
      makeDivFuturo.appendChild(makeDivInter2);
      makeDivInter2.appendChild(makeDivCards2);
      
      
      if(FracocardFinal < 10){
      
      cardProce = String(`0${FracocardFinal}`);
      aTemporal(cardAntes3);
      aTemporal2(cardProce);
      
      }else{
      aTemporal(cardAntes3);
      aTemporal2(FracocardFinal);
      
      }
      
      
      }
      
      }
      
      function criarFooter() {
        let elmen = document.createElement("footer");
        elmen.className="footer";

        document.body.appendChild(elmen);

      }




////////////////////////////////////////////////////
////////////////////////////////////////////////////
////////CHAMADA PARA AS FUNÇÕES/////////        
         step1();
        step2();
        step3();
        criarFooter();
  
  
  
    }