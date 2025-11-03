
   function leng() {
    imca = document.querySelectorAll('.imgCard');
   imca.forEach(element => {
       element.className = 'imgCardJunto';
   });
}

function leng2() {
    //imca = document.querySelectorAll('.imgCard');
   imca.forEach(element => {
       element.className = 'imgCard';
   });
}

///////////////////////////

function leng3() {
    imca2 = document.querySelectorAll('.imgCard');
   imca2.forEach(element => {
       element.className = 'imgCardJunto';
   });
}
function leng4() {
    imca2 = document.querySelectorAll('.imgCardJunto');
   imca2.forEach(element => {
       element.className = 'imgCard';
   });
}
/////////////////

function junSep(){
        
    switch (clCard) {
        case 'imgCard':
            
           // alert('junto');
        
            selectJunSep.innerText = 'SEPARAR';
            clCard = 'imgCardJunto';
            vlJunSep = 'SEPARAR';
            imca2 = document.querySelectorAll(`.imgCardJunto`);
            leng3();

            break;
        case 'imgCardJunto':
          //  alert('SEPARADO');
     
            selectJunSep.innerText = 'JUNTAR';
            clCard = 'imgCard';
            vlJunSep = 'JUNTAR';
            imca2 = document.querySelectorAll(`.imgCard`);
            leng4();
            break;
        default:
            break;
    }
    


};




 function steps() {

    let dti = document.querySelector('.Titulo');
    let btnMostrar = document.querySelector('.mostrar');
   

    imca = document.querySelector('.imgCard');

    tess  = !clCard ? clCard = 'imgCard' : clCard;
 //   selectJunSep = document.querySelector(`.${tess}`);


    looper();

    dti.removeChild(btnMostrar);



  


    





    let divTitulo = document.querySelector('.Titulo');
    

    let CbtnM = document.createElement('button');
    CbtnM.className = 'embaralhar';
    CbtnM.innerText = 'JUNTAR';
    CbtnM.onclick = function (){
        
        switch (CbtnM.innerText) {
            case 'JUNTAR':
                
               // alert('junto');
                CbtnM.innerText = 'SEPARAR';
                clCard = 'imgCardJunto';
                leng();
               // imca = document.querySelector(`.imgCardJunto`);

                break;
            case 'SEPARAR':
              //  alert('SEPARADO');
                CbtnM.innerText = 'JUNTAR';
                clCard = 'imgCard';
                leng2();
                //imca = document.querySelector(`.imgCard`);
            default:
                break;
        }
        
    
    
    };

    

    function vrfJS() {
        switch (vlJunSep) {
            case 'SEPARAR':
                CbtnM.innerText = 'JUNTAR';
                break;
            case 'JUNTAR':
                CbtnM.innerText = 'SEPARAR';
                    break;    
        
            default:
                break;
        }
    }


    divTitulo.appendChild(CbtnM);
    selectJunSep = document.querySelector(`.embaralhar`);






//westboard jotacamf93
        function looper() {

            let DivImgCard = document.querySelector('.imagemdacarta');
            let embaralhar = document.querySelector('.embaralhar');
            let aditional = document.querySelector('.adicional');

            let actionsCard = new card(); /// <<<<------ IMPORTANTE

            aditional.textContent = "Escolha 1 Arcano maior pensando no Futuro.";
/*
       

*/

        baralho.forEach((elem, inds)=>{
            setTimeout(() => {
                let DivParaImagem = document.createElement("div");
                DivParaImagem.className = 'itemIMGchildren';
    
    
                let CriarImagemDaCarta = document.createElement("img");
                CriarImagemDaCarta.className = 'imgCard';
                CriarImagemDaCarta.tagName = 'imgCard';
                CriarImagemDaCarta.src = './Imagens/' + elem.fundo + '.jpg';
                /////actionsCard.deletar VAI DELETAR DO ARRAY (baralho)
                CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletar("+ elem.id +")");// <IMPORTANTE!!!!
    
                function dclk() {
                    DivParaImagem.addEventListener('click', function(){
    
                        arcanoFuturo.push(elem);
                        setArcanoFuturo++;
                        console.log(arcanoFuturo);
                        DivImgCard.removeChild(DivParaImagem);
                        
                        let vrf = async()=>{if (setArcanoFuturo >= 1) {
                           // alert('SELECIONOU 1 Arcano maio para o Futuro');
                           aditional.textContent = "Aguarde...";
                            DivImgCard.textContent = '';
                                setTimeout(looper2, 1000);
                        }}
                        vrf();
        
                    })
                }
                setTimeout(dclk, delayRmvClk);
            
    
                /////
                DivImgCard.appendChild(DivParaImagem);
                DivParaImagem.appendChild(CriarImagemDaCarta);
                //console.log(elem.id);
    
            
              

            
            }, 50 * inds);
        })



       
               //////////////////////////////////////////////////////////
     //////////////////////////////LOOPER 2////////////////////
     //////////////////////////////////////////////////////////
     
     
     function looper2() {

    //    
 
        let DivImgCard = document.querySelector('.imagemdacarta');
        let embaralhar = document.querySelector('.embaralhar');
    
    // let actionsCard = new card();
    
    
    //vrfJS();
  //  tess  = clCard === 'imgCard' ? 'imgCard' : 'imgCardJunto';
    //selectJunSep = document.querySelector(`.${tess}`);



    
    aditional.textContent = "Escolha um arcano maior pensando no seu ponto forte.";
    
       baralho.forEach((elem, ids)=>{
         setTimeout(() => {
           let DivParaImagem = document.createElement("div");
           DivParaImagem.className = 'itemIMGchildren';
       
       
           let CriarImagemDaCarta = document.createElement("img");
           CriarImagemDaCarta.className = !clCard ? 'imgCard' : `${clCard}`;
           CriarImagemDaCarta.src = './Imagens/' + elem.fundo + '.jpg';
       
            function dclick() {
                DivParaImagem.addEventListener('click', function(){
       
                    arcanoForte.push(elem);
                    setArcanoForte++;
                    console.log(arcanoForte);
                    DivImgCard.removeChild(DivParaImagem);
                    
                    let vrf = ()=>{if (setArcanoForte >= 1) {

                    //    alert('selecionou 1 arcano mair para o ponto forte');
                    aditional.textContent = "Aguarde...";
                        DivImgCard.textContent = "";
                        setTimeout(looper3, 1000);
                    }}
                    vrf();
            
                })
            }

           setTimeout(dclick, delayRmvClk);
       
               /////actionsCard.deletarm AI DELETAR DO ARRAY (baralho)
           CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletar("+ elem.id +")");//<<IMPORTANTE
           DivImgCard.appendChild(DivParaImagem);
           DivParaImagem.appendChild(CriarImagemDaCarta);
           //console.log(elem.id);
         }, 50 * ids);
       
       });
       selectJunSep.onclick = function(){
        switch (clCard) {
       case 'imgCard':
           
          // alert('junto');
       
           selectJunSep.innerText = 'SEPARAR';
           clCard = 'imgCardJunto';
           vlJunSep = 'SEPARAR';
           imca2 = document.querySelectorAll(`.imgCardJunto`);
           leng3();

           break;
       case 'imgCardJunto':
         //  alert('SEPARADO');
    
           selectJunSep.innerText = 'JUNTAR';
           clCard = 'imgCard';
           vlJunSep = 'JUNTAR';
           imca2 = document.querySelectorAll(`.imgCard`);
           leng4();
           break;
       default:
           break;
   }
   
   }

    }

      //////////////////////////////////////////////////////////
     //////////////////////////////LOOPER 3////////////////////
     //////////////////////////////////////////////////////////
     
     function looper3() {
 
        let DivImgCard = document.querySelector('.imagemdacarta');
        let embaralhar = document.querySelector('.embaralhar');
    
    // let actionsCard = new card();

    aditional.textContent = "Escolha um arcano maior pensando no seu ponto fraco";
    

       baralho.forEach((elem, ids) => {
           setTimeout(() => {
               let DivParaImagem = document.createElement("div");
               DivParaImagem.className = 'itemIMGchildren';
           
           
               let CriarImagemDaCarta = document.createElement("img");
               CriarImagemDaCarta.className = !clCard ? 'imgCard' : `${clCard}`;
               CriarImagemDaCarta.src = './Imagens/' + elem.fundo + '.jpg';
           
              function dlk() {
                DivParaImagem.addEventListener('click', function(){
           
                    arcanoFraco.push(elem);
                    setArcanoFraco++;
                    console.log(arcanoFraco);
                    DivImgCard.removeChild(DivParaImagem);
                    
                    let vrf = ()=>{if (setArcanoFraco >= 1) {
                        //alert('Selecionou 1 ponto fraco');
                        aditional.textContent = "Aguarde...";
                        DivImgCard.textContent = "";
                        setTimeout(looper4, 1000);
                    }}
                    vrf();
            
                })
              }
              setTimeout(dlk, delayRmvClk);
               /////actionsCard.deletarbaralho VAI DELETAR DO ARRAY (baralho)
               CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletar("+ elem.id +")");//<IMPORTANTE
               DivImgCard.appendChild(DivParaImagem);
               DivParaImagem.appendChild(CriarImagemDaCarta);
               //console.log(elem.id);  
           }, 100 * ids);
       });

       selectJunSep.onclick = function(){
        switch (clCard) {
       case 'imgCard':
           
          // alert('junto');
       
           selectJunSep.innerText = 'SEPARAR';
           clCard = 'imgCardJunto';
           vlJunSep = 'SEPARAR';
           imca2 = document.querySelectorAll(`.imgCardJunto`);
           leng3();

           break;
       case 'imgCardJunto':
         //  alert('SEPARADO');
    
           selectJunSep.innerText = 'JUNTAR';
           clCard = 'imgCard';
           vlJunSep = 'JUNTAR';
           imca2 = document.querySelectorAll(`.imgCard`);
           leng4();
           break;
       default:
           break;
   }
   
   }


    }

       //////////////////////////////////////////////////////////
     //////////////////////////////LOOPER 4////////////////////
     //////////////////////////////////////////////////////////
     
     function looper4() {
 
        let DivImgCard = document.querySelector('.imagemdacarta');
        let embaralhar = document.querySelector('.embaralhar');
    
    // let actionsCard = new card();

    aditional.textContent = "Escolha duas Cartas pensando em seu futuro";
    
    baralhoMenor.forEach((elem, ids) => {
        setTimeout(() => {
           let DivParaImagem = document.createElement("div");
           DivParaImagem.className = 'itemIMGchildren';
       
       
           let CriarImagemDaCarta = document.createElement("img");
           CriarImagemDaCarta.className = !clCard ? 'imgCard' : `${clCard}`;
           CriarImagemDaCarta.src = './Imagens/' + elem.fundo + '.jpg';
       
           function dkk() {
            DivParaImagem.addEventListener('click', function(){
       
                futuro.push(elem);
                SetFuturo++;
                console.log(futuro);
                DivImgCard.removeChild(DivParaImagem);
                
                let vrf = ()=>{if (SetFuturo >= 2) {
                    //alert('2 futuro');
                    aditional.textContent = "Aguarde...";
                    DivImgCard.textContent = "";
                    setTimeout(looper5, 1000);
                }}
                vrf();
        
            })
           }

           setTimeout(dkk, delayRmvClk * 2);

           /////actionsCard.deletarbaralho VAI DELETAR DO ARRAY (baralho)
           CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletarBaralhoMenor("+ elem.id +")");//<IMPORTANTE
           DivImgCard.appendChild(DivParaImagem);
           DivParaImagem.appendChild(CriarImagemDaCarta);
           //console.log(elem.id);       
            
        }, 50 * ids);
    });

    selectJunSep.onclick = function(){
        switch (clCard) {
       case 'imgCard':
           
          // alert('junto');
       
           selectJunSep.innerText = 'SEPARAR';
           clCard = 'imgCardJunto';
           vlJunSep = 'SEPARAR';
           imca2 = document.querySelectorAll(`.imgCardJunto`);
           leng3();

           break;
       case 'imgCardJunto':
         //  alert('SEPARADO');
    
           selectJunSep.innerText = 'JUNTAR';
           clCard = 'imgCard';
           vlJunSep = 'JUNTAR';
           imca2 = document.querySelectorAll(`.imgCard`);
           leng4();
           break;
       default:
           break;
   }
   
   }


    }

           //////////////////////////////////////////////////////////
     //////////////////////////////LOOPER 5////////////////////
     //////////////////////////////////////////////////////////

     function looper5() {
 
        let DivImgCard = document.querySelector('.imagemdacarta');
        let embaralhar = document.querySelector('.embaralhar');
    
    // let actionsCard = new card();

    aditional.textContent = "Escolha duas Cartas pensando em seu ponto forte";
    
       baralhoMenor.forEach((elem, ids) => {
           setTimeout(() => {
               let DivParaImagem = document.createElement("div");
        DivParaImagem.className = 'itemIMGchildren';
    
    
        let CriarImagemDaCarta = document.createElement("img");
        CriarImagemDaCarta.className = !clCard ? 'imgCard' : `${clCard}`;
        CriarImagemDaCarta.src = './Imagens/' + elem.fundo + '.jpg';
    
     function dll() {
        DivParaImagem.addEventListener('click', function(){
    
            PontoFORTE.push(elem);
            SetPontoForte++;
            console.log(PontoFORTE);
            DivImgCard.removeChild(DivParaImagem);
            
            let vrf = ()=>{if (SetPontoForte >= 2) {
               // alert('Selecionou duas cartas para o ponto forte.');
               aditional.textContent = "Aguarde...";
               DivImgCard.textContent = "";
               setTimeout(looper6, 1000);
            }}
            vrf();
    
        })
     }
        setTimeout(dll,delayRmvClk * 2); 


        /////actionsCard.deletarbaralho VAI DELETAR DO ARRAY (baralho)
        CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletarBaralhoMenor("+ elem.id +")");//<IMPORTANTE
        DivImgCard.appendChild(DivParaImagem);
        DivParaImagem.appendChild(CriarImagemDaCarta);
        //console.log(elem.id);    
           }, 50 * ids);
       });

       selectJunSep.onclick = function(){
        switch (clCard) {
       case 'imgCard':
           
          // alert('junto');
       
           selectJunSep.innerText = 'SEPARAR';
           clCard = 'imgCardJunto';
           vlJunSep = 'SEPARAR';
           imca2 = document.querySelectorAll(`.imgCardJunto`);
           leng3();

           break;
       case 'imgCardJunto':
         //  alert('SEPARADO');
    
           selectJunSep.innerText = 'JUNTAR';
           clCard = 'imgCard';
           vlJunSep = 'JUNTAR';
           imca2 = document.querySelectorAll(`.imgCard`);
           leng4();
           break;
       default:
           break;
   }
   
   }

    }

               //////////////////////////////////////////////////////////
     //////////////////////////////LOOPER 6////////////////////
     //////////////////////////////////////////////////////////

     function looper6() {
 
        let DivImgCard = document.querySelector('.imagemdacarta');
        let embaralhar = document.querySelector('.embaralhar');
    
    // let actionsCard = new card();

    aditional.textContent = "Escolha duas Cartas pensando em seu ponto fraco.";
    
       baralhoMenor.forEach((elem, inds) => {
           setTimeout(() => {
               let DivParaImagem = document.createElement("div");
        DivParaImagem.className = 'itemIMGchildren';
    
    
        let CriarImagemDaCarta = document.createElement("img");
        CriarImagemDaCarta.className = !clCard ? 'imgCard' : `${clCard}`;
        CriarImagemDaCarta.src = './Imagens/' + elem.fundo + '.jpg';
    
       function dkkl() {
        DivParaImagem.addEventListener('click', function(){
    
            PontoFraco.push(elem);
            SetPontoFraco++;
            console.log(PontoFraco);
            DivImgCard.removeChild(DivParaImagem);
            
            let vrf = async()=>{if (SetPontoFraco >= 2) {

                let ctgaral = document.querySelector('.container-geral');
               
               
                //alert('Selecionou duas cartas para o ponto fraco.');
                DivImgCard.textContent = "";
                aditional.textContent = "";
                ctgaral.style.display = "none";
              
                //looper5();

               await lerfuturo();
                await setTimeout(lerForte, 1000);
                await setTimeout(lerFraco, 2000);
                await setTimeout(criarElementos, 3000);

                

            }}
          
            vrf();
    
        })
       }
       setTimeout(dkkl, delayRmvClk * 2);


        /////actionsCard.deletarbaralho VAI DELETAR DO ARRAY (baralho)
        CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletarBaralhoMenor("+ elem.id +")");//<IMPORTANTE
        DivImgCard.appendChild(DivParaImagem);
        DivParaImagem.appendChild(CriarImagemDaCarta);
        //console.log(elem.id);     
           }, 50 * inds);
       });

    }


        function lostCard() {
            
            let DivImgCard = document.querySelector('.imagemdacarta');
                let embaralhar = document.querySelector('.embaralhar');
            
            // let actionsCard = new card();

            aditional.textContent = "Mentalize a carta esquecida por alguns segundos";
            
            for (let elem of baralho) {
            
            
            
                let DivParaImagem = document.createElement("div");
                DivParaImagem.className = 'itemIMGchildren';
            
            
                let CriarImagemDaCarta = document.createElement("img");
                CriarImagemDaCarta.className = 'imgCard';
                CriarImagemDaCarta.src = './Imagens/' + elem.fundo + '.jpg';
            
            
            setTimeout(() => {
                CartaPerdida.push(elem);
                SetPerdido++;
                console.log(CartaPerdida + ' < carta perdida');
                DivImgCard.removeChild(DivParaImagem);
                
                
                baralho.splice(elem, 1);

               // alert('carta perdida inserida');

            }, 7000);

                DivImgCard.appendChild(DivParaImagem);
                DivParaImagem.appendChild(CriarImagemDaCarta);
                
            }

        }


        }

        


    }

   
      