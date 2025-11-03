
async function steps() {

  await  looper();


        function looper() {
        
            let DivImgCard = document.querySelector('.imagemdacarta');
            let embaralhar = document.querySelector('.embaralhar');
            let aditional = document.querySelector('.adicional');

            let actionsCard = new card(); /// <<<<------ IMPORTANTE

            aditional.textContent = "Escolha 10 Cartas";

        for (let elem of baralho) {

        

            let DivParaImagem = document.createElement("div");
            DivParaImagem.className = 'itemIMGchildren';


            let CriarImagemDaCarta = document.createElement("img");
            CriarImagemDaCarta.className = 'imgCard';
            CriarImagemDaCarta.src = './Imagens/' + elem.image + '.jpg';

            DivParaImagem.addEventListener('click', function(){

                select10.push(elem);
                Set10++;
                console.log(select10);
                DivImgCard.removeChild(DivParaImagem);
                
                let vrf = async()=>{if (Set10 >= 10) {
                    alert('SELECIONOU 10');
                    DivImgCard.textContent = "";
                        looper2();
                }}
                vrf();

            })


            /////
            /////actionsCard.deletar VAI DELETAR DO ARRAY (baralho)
            CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletar("+ elem.id +")");// <IMPORTANTE!!!!!
            
        
        
        
            DivImgCard.appendChild(DivParaImagem);
            DivParaImagem.appendChild(CriarImagemDaCarta);
            //console.log(elem.id);


            //////////////////////////////////////////////////////////
            //////////////////////////////LOOPER 2////////////////////
            //////////////////////////////////////////////////////////
            
            function looper2() {
        
                let DivImgCard = document.querySelector('.imagemdacarta');
                let embaralhar = document.querySelector('.embaralhar');
            
            // let actionsCard = new card();

            aditional.textContent = "Escolha 3 Cartas pensando em seu futuro";
            
            for (let elem of select10) {
            
            
            
                let DivParaImagem = document.createElement("div");
                DivParaImagem.className = 'itemIMGchildren';
            
            
                let CriarImagemDaCarta = document.createElement("img");
                CriarImagemDaCarta.className = 'imgCard';
                CriarImagemDaCarta.src = './Imagens/' + elem.image + '.jpg';
            
                DivParaImagem.addEventListener('click', function(){
            
                    futuro.push(elem);
                    SetFuturo++;
                    console.log(futuro);
                    DivImgCard.removeChild(DivParaImagem);
                    
                    let vrf = ()=>{if (SetFuturo >= 3) {
                        alert('tres');
                        DivImgCard.textContent = "";
                        looper3();
                    }}
                    vrf();
            
                })
            
                    /////actionsCard.deletarSelect10 VAI DELETAR DO ARRAY (Select10)
                CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletarSelect10("+ elem.id +")");//<<IMPORTANTE
                DivImgCard.appendChild(DivParaImagem);
                DivParaImagem.appendChild(CriarImagemDaCarta);
                //console.log(elem.id);
            
            }
            }

            //////////////////////////////////////////////////////////
            //////////////////////////////LOOPER 3////////////////////
            //////////////////////////////////////////////////////////
            
            function looper3() {
        
                let DivImgCard = document.querySelector('.imagemdacarta');
                let embaralhar = document.querySelector('.embaralhar');
            
            // let actionsCard = new card();

            aditional.textContent = "Escolha 3 Cartas pensando em seus pontos fortes";
            
            for (let elem of select10) {
            
            
            
                let DivParaImagem = document.createElement("div");
                DivParaImagem.className = 'itemIMGchildren';
            
            
                let CriarImagemDaCarta = document.createElement("img");
                CriarImagemDaCarta.className = 'imgCard';
                CriarImagemDaCarta.src = './Imagens/' + elem.image + '.jpg';
            
                DivParaImagem.addEventListener('click', function(){
            
                    PontoFORTE.push(elem);
                    SetPontoForte++;
                    console.log(PontoFORTE);
                    DivImgCard.removeChild(DivParaImagem);
                    
                    let vrf = ()=>{if (SetPontoForte >= 3) {
                        alert('3 PONTO FORTE');
                        DivImgCard.textContent = "";
                        looper4();
                    }}
                    vrf();
            
                })
            
                /////actionsCard.deletarSelect10 VAI DELETAR DO ARRAY (Select10)
                CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletarSelect10("+ elem.id +")");//<IMPORTANTE
                DivImgCard.appendChild(DivParaImagem);
                DivParaImagem.appendChild(CriarImagemDaCarta);
                //console.log(elem.id);       
            }
            }

            //////////////////////////////////////////////////////////
            //////////////////////////////LOOPER 4////////////////////
            //////////////////////////////////////////////////////////
            
            function looper4() {
        
                let DivImgCard = document.querySelector('.imagemdacarta');
                let embaralhar = document.querySelector('.embaralhar');
            
            // let actionsCard = new card();

            aditional.textContent = "Escolha 3 Cartas pensando em seus pontos fracos";
            
            for (let elem of select10) {
            
            
            
                let DivParaImagem = document.createElement("div");
                DivParaImagem.className = 'itemIMGchildren';
            
            
                let CriarImagemDaCarta = document.createElement("img");
                CriarImagemDaCarta.className = 'imgCard';
                CriarImagemDaCarta.src = './Imagens/' + elem.image + '.jpg';
            
                DivParaImagem.addEventListener('click', function(){
            
                    PontoFraco.push(elem);
                    SetPontoFraco++;
                    console.log(PontoFraco);
                    DivImgCard.removeChild(DivParaImagem);
                    
                    let vrf = ()=>{if (SetPontoFraco >= 3) {
                        alert('3 PONTO FRACO');
                        DivImgCard.textContent = "";
                        lostCard();
                    }}
                    vrf();
            
                })
                /////actionsCard.deletarSelect10 VAI DELETAR DO ARRAY (select10)
                CriarImagemDaCarta.setAttribute("onclick","actionsCard.deletarSelect10("+ elem.id +")");//<IMPORTANTE
                DivImgCard.appendChild(DivParaImagem);
                DivParaImagem.appendChild(CriarImagemDaCarta);
                //console.log(elem.id);       
            }
            }
        }

        function lostCard() {
            
            let DivImgCard = document.querySelector('.imagemdacarta');
                let embaralhar = document.querySelector('.embaralhar');
            
            // let actionsCard = new card();

            aditional.textContent = "Mentalize a carta esquecida por alguns segundos";
            
            for (let elem of select10) {
            
            
            
                let DivParaImagem = document.createElement("div");
                DivParaImagem.className = 'itemIMGchildren';
            
            
                let CriarImagemDaCarta = document.createElement("img");
                CriarImagemDaCarta.className = 'imgCard';
                CriarImagemDaCarta.src = './Imagens/' + elem.image + '.jpg';
            
            
            setTimeout(() => {
                CartaPerdida.push(elem);
                SetPerdido++;
                console.log(CartaPerdida + ' < carta perdida');
                DivImgCard.removeChild(DivParaImagem);
                
                
                select10.splice(elem, 1);

                alert('carta perdida inserida');

            }, 7000);

                DivImgCard.appendChild(DivParaImagem);
                DivParaImagem.appendChild(CriarImagemDaCarta);
                
            }

        }


        }

        


    }