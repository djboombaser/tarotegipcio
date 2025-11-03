    
    
    
    
    ///Valores retornados aqui vem depois das somas.
    


    /////FUTURO RESULTADO FINAL

    let ArcM1, ArcM2; //Vlr Arc. Menores
    let cardFinal;
    let cardAntes;
    
    ////////////////////////////////

     /////PONTO FORTE RESULTADO FINAL

        let ForteArcM1, ForteArcM2; //Vlr Arc. Menores
        let FortecardFinal;
        let cardAntes2;
        
     ////////////////////////////////

         /////PONTO FRACO RESULTADO FINAL

    let FracoArcM1, FracoArcM2; //Vlr Arc. Menores
    let FracocardFinal;
    let cardAntes3;

    
    ////////////////////////////////


    function lerfuturo(){
      //Futuro
      
      let ValorArcanoMaior = +arcanoFuturo[0].number;
      let card1 = +futuro[0].number;
      let card2 = +futuro[1].number;   
      
      
      
      /// Arcano menor 1
      let promessa1 = new Promise((sim,nao)=>{
      
      function arcanoMenor1(){
      
      let num = card1;
      let digits = num.toString().split('');
      let realDigits = digits.map(Number);
      let somafinal = realDigits[0] + realDigits[1];
      let StringFinal1 = somafinal.toString();
      
      
      if(StringFinal1.length > 1 ){
      
      let finalString = StringFinal1.split('');
      let rFinal = finalString.map(Number);
      let Sfinal = rFinal[0] + rFinal[1];
      
      
      ArcM1 = Sfinal;
      if(ArcM1.toString() === 'NaN'){
      //alert('Arcano menor [1], não é um número somável por ele mesmo.');
      nao(alert('(FUTURO#) Arcano menor [1], não é um número somável por ele mesmo.'));
      }else{
      sim(console.log('(FUTURO#) A soma do primeiro arcano menor é '+Sfinal));
      }
      
      
      
      
      }else{
      
      
      
      
      //console.log('É um numero só. O resultado Final é ---' + somafinal);
      
      ArcM1 = somafinal;
      sim(console.log('(FUTURO#) [1] É um numero só. A soma do primeiro arcano menor é '+somafinal));
      
      }
      }
      
      
      setTimeout(arcanoMenor1(), 2000)
      
      }).then(
        function(value) { console.log(`Promessa 1 [RESOLVIDA] (FUTURO#) `+`${ArcM1}`) },
        function(error) {
        
        let errt;
        
        if(error == undefined){
          errt = '(FUTURO#) Lâmina não iterável.';
        }
        
        console.log('Promessa 1 [REJEITADA] (FUTURO#) ' + errt) }
      )
      
      
      
      /// Arcano menor 2
      let promessa2 = new Promise((sim,nao)=>{
      
      function arcanoMenor2(){
      
      let num = card2;
      let digits = num.toString().split('');
      let realDigits = digits.map(Number);
      let somafinal = realDigits[0] + realDigits[1];
      let StringFinal1 = somafinal.toString();
      
      
      if(StringFinal1.length > 1 ){
      
      let finalString = StringFinal1.split('');
      let rFinal = finalString.map(Number);
      let Sfinal = rFinal[0] + rFinal[1];
      
      
      ArcM2 = Sfinal;
      
      if(ArcM2.toString() === 'NaN'){
      ;
      nao(alert('(FUTURO#) Arcano menor [2], não é um número somável por ele mesmo.'));
      }else{
      //console.log('deu pra somar[2]');
      
      
      sim(console.log('(FUTURO#) A soma do segundo arcano menor é ' + Sfinal));
      }
      
      
      }else{
      
      
      ArcM2 = somafinal;
      
      if(ArcM2 == 'NaN'){
      alert('erro');
      nao(console.log('[2](FUTURO)  não é iterável.'));
      }else{
      sim(console.log('[2](FUTURO) É um numero só, Resultado do segundo arcano menor é ' + somafinal));
      }
      
      
      
      }}
      
      setTimeout(arcanoMenor2(), 2000)
      
      }).then(
        function(value) { console.log(`Promessa 2 [RESOLVIDA] (FUTURO#) `+`${ArcM2}`) },
        function(error) { 
        
        let errt;
        
        if(error == undefined){
          errt = '(FUTURO#) Lâmina não iterável.';
        }
        
        console.log('Promessa 2 [REJEITADA] (FUTURO#) ' + errt)
        
        }
      );
      
      
      /// SOMA DOS 2 Arcanos menores com o Arcano maior
      
      let promessa3 = new Promise((sim,nao,ext)=>{
      
      function somarTodos(){
      
      let rds;
      let antes;
      
       function sum(maior, menor1, menor2){
      
      let arcM = +maior;
      let mnr1 = +menor1;
      let mnr2 = +menor2;
      
       rds = arcM + mnr1 + mnr2;
      
      
      
      }
      
       
       sum(ValorArcanoMaior,ArcM2,ArcM1)
      
      let xxa = [rds];
      let asd = xxa.toString().split('');
      
      let lew = asd.map(Number);
      
      //console.log( rds + '-rds ' + typeof lew );
      //console.log(lew  +'-lew' );
      
      if(lew.length == 1){
      
      cardFinal = +lew;
      sim();
      
      }else if(rds.toString() == 2){
      
      let cardFinal2 = rds;
      console.log(cardFinal2)
      
      let card3 = cardFinal2.toString().split('');
      let separados = card3.map(Number);
      
      let soma1 = (separados[0] + separados[1]);
      
      console.log('(FUTURO#) '+soma1 + ' 1º Step');
      
      if(soma1.toString() > 1){
      
        let card4 = soma1.toString().split('');
        let separados2 = card4.map(Number);
        let soma2 = (separados2[0] + separados2[1]);
      console.log(soma2 + ' 2º Step');
      cardFinal = soma2;
      
      }else{console.log('(FUTURO#) [ERRO PROFUNDO AO SOMAR O 2º STEP]')}
      
      sim()
      }else{
      
      if(rds <= 22){
      
      
      cardAntes = rds;
      
      console.log('(FUTURO#) - [CARTA ANTES DA SOMA FINAL] '+ cardAntes);
      }
      
      let digits3 = rds.toString().split('');
      let realDigits3 = digits3.map(Number);
      let somafinalx = (realDigits3[0] + realDigits3[1]);
      let StringFinal1x = somafinalx.toString();
      
      
      if(StringFinal1x.length > 1 ){
      
      let finalString = StringFinal1x.split('');
      let rFinaly = finalString.map(Number);
      let Sfinaly = (rFinaly[0] + rFinaly[1]);
      
      let calc = (Sfinaly * 1);
      
      
      cardFinal = calc;
      
      if(cardFinal.toString() === 'NaN'){
      //alert('Arcano menor [1], não é um número somável por ele mesmo.');
      nao(alert('[FUTURO#] Erro ao somar resposta final.'));
      }else{
      
      if(rds > 22){
      let sp1 = rds.toString().split('');
      let sp2 = sp1.map(Number);
      
      let smt = sp2[0] + sp2[1];
      
      //console.log(smt);
      cardAntes = smt;
      }
      
      
      sim(console.log('(FUTURO#) **A resposta está na carta '+Sfinaly));
      }
      
      
      
      
      }else{
      
      
      
      
      //console.log('É um numero só. O resultado Final é ---' + somafinal);
      
      cardFinal = somafinalx;
      
      sim(/*console.log('[3](FUTURO) Resultado Final é um numero só. A resposta final está na carta '+somafinalx)*/);
      
      }
      
      
      }
      ///FIM DA FUNÇÃO [SOMAR TODOS]
      if(!cardAntes){
       /* alert('(FUTURO#)[Sem carta Atemporal]');*/
      }else{
      
      console.log(`(FUTURO#) Significado Primário é ${cardAntes}`)
      
      }
      }
      
      setTimeout(somarTodos(), 3000)
      
      }).then(
        function(value) { console.log(`Promessa 3 [RESOLVIDA] (FUTURO#) A resposta final para o (FUTURO#) está na carta `+`${cardFinal}`) },
        function(error) { 
        
        let errt;
        
        if(error == undefined){
            errt = '(FUTURO#) Impossível Somar as 3 cartas do futuro.';
        }
        
        console.log('Promessa 3 (FUTURO#) [REJEITADA] ' + errt)
        
        }
      );
      
      }


      function lerForte(){
        //PONTO FORTE
        
        let ValorArcanoMaior = +arcanoForte[0].number;
        let card1 = +PontoFORTE[0].number;
        let card2 = +PontoFORTE[1].number;   
        
        
        
        /// Arcano menor 1
        let promessa1 = new Promise((sim,nao)=>{
        
        function arcanoMenor1(){
        
        let num = card1;
        let digits = num.toString().split('');
        let realDigits = digits.map(Number);
        let somafinal = realDigits[0] + realDigits[1];
        let StringFinal1 = somafinal.toString();
        
        
        if(StringFinal1.length > 1 ){
        
        let finalString = StringFinal1.split('');
        let rFinal = finalString.map(Number);
        let Sfinal = rFinal[0] + rFinal[1];
        
        
        ForteArcM1 = Sfinal;
        if(ForteArcM1.toString() === 'NaN'){
        //alert('Arcano menor [1], não é um número somável por ele mesmo.');
        nao(alert('(FORTE#) Arcano menor [1], não é um número somável por ele mesmo.'));
        }else{
        sim(console.log('(FORTE#) A soma do primeiro arcano menor é '+Sfinal));
        }
        
        
        
        
        }else{
        
        
        
        
        //console.log('É um numero só. O resultado Final é ---' + somafinal);
        
        ForteArcM1 = somafinal;
        sim(console.log('(FORTE#) [1] É um numero só. A soma do primeiro arcano menor é '+somafinal));
        
        }
        }
        
        
        setTimeout(arcanoMenor1(), 2000)
        
        }).then(
          function(value) { console.log(`Promessa 1 [RESOLVIDA] (FORTE#) `+`${ForteArcM1}`) },
          function(error) {
          
          let errt;
          
          if(error == undefined){
            errt = '(FORTE#) Lâmina não iterável.';
          }
          
          console.log('Promessa 1 [REJEITADA] (FORTE#) ' + errt) }
        )
        
        
        
        /// Arcano menor 2
        let promessa2 = new Promise((sim,nao)=>{
        
        function arcanoMenor2(){
        
        let num = card2;
        let digits = num.toString().split('');
        let realDigits = digits.map(Number);
        let somafinal = realDigits[0] + realDigits[1];
        let StringFinal1 = somafinal.toString();
        
        
        if(StringFinal1.length > 1 ){
        
        let finalString = StringFinal1.split('');
        let rFinal = finalString.map(Number);
        let Sfinal = rFinal[0] + rFinal[1];
        
        
        ForteArcM2 = Sfinal;
        
        if(ForteArcM2.toString() === 'NaN'){
        ;
        nao(alert('(FORTE#) Arcano menor [2], não é um número somável por ele mesmo.'));
        }else{
        //console.log('deu pra somar[2]');
        
        
        sim(console.log('(FORTE#) A soma do segundo arcano menor é ' + Sfinal));
        }
        
        
        }else{
        
        
        ForteArcM2 = somafinal;
        
        if(ForteArcM2 == 'NaN'){
        alert('erro');
        nao(console.log('[2](FORTE)  não é iterável.'));
        }else{
        sim(console.log('[2](FORTE) É um numero só, Resultado do segundo arcano menor é ' + somafinal));
        }
        
        
        
        }}
        
        setTimeout(arcanoMenor2(), 2000)
        
        }).then(
          function(value) { console.log(`Promessa 2 [RESOLVIDA] (FORTE#) `+`${ForteArcM2}`) },
          function(error) { 
          
          let errt;
          
          if(error == undefined){
            errt = '(FORTE#) Lâmina não iterável.';
          }
          
          console.log('Promessa 2 [REJEITADA] (FORTE#) ' + errt)
          
          }
        );
        
        
        /// SOMA DOS 2 Arcanos menores com o Arcano maior
        
        let promessa3 = new Promise((sim,nao,ext)=>{
        
        function somarTodos(){
        
        let rds;
        let antes;
        
         function sum(maior, menor1, menor2){
        
        let arcM = +maior;
        let mnr1 = +menor1;
        let mnr2 = +menor2;
        
         rds = arcM + mnr1 + mnr2;
        
        
        
        }
        
         
         sum(ValorArcanoMaior,ForteArcM2,ForteArcM1)
        
        let xxa = [rds];
        let asd = xxa.toString().split('');
        
        let lew = asd.map(Number);
        
        //console.log( rds + '-rds ' + typeof lew );
        //console.log(lew  +'-lew' );
        
        if(lew.length == 1){
        
        FortecardFinal = +lew;
        sim();
        
        }else if(rds.toString() == 2){
        
        let cardFinal2 = rds;
        console.log(cardFinal2)
        
        let card3 = cardFinal2.toString().split('');
        let separados = card3.map(Number);
        
        let soma1 = (separados[0] + separados[1]);
        
        console.log('(FORTE#) '+soma1 + ' 1º Step');
        
        if(soma1.toString() > 1){
        
          let card4 = soma1.toString().split('');
          let separados2 = card4.map(Number);
          let soma2 = (separados2[0] + separados2[1]);
        console.log(soma2 + ' 2º Step');
        FortecardFinal = soma2;
        
        }else{console.log('(FORTE#) [ERRO PROFUNDO AO SOMAR O 2º STEP]')}
        
        sim()
        }else{
        
        if(rds <= 22){
        
        
        cardAntes2 = rds;
        
        console.log('(FORTE#) - [CARTA ANTES DA SOMA FINAL] '+ cardAntes2);
        }
        
        let digits3 = rds.toString().split('');
        let realDigits3 = digits3.map(Number);
        let somafinalx = (realDigits3[0] + realDigits3[1]);
        let StringFinal1x = somafinalx.toString();
        
        
        if(StringFinal1x.length > 1 ){
        
        let finalString = StringFinal1x.split('');
        let rFinaly = finalString.map(Number);
        let Sfinaly = (rFinaly[0] + rFinaly[1]);
        
        let calc = (Sfinaly * 1);
        
        
        FortecardFinal = calc;
        
        if(FortecardFinal.toString() === 'NaN'){
        //alert('Arcano menor [1], não é um número somável por ele mesmo.');
        nao(alert('[FORTE#] Erro ao somar resposta final.'));
        }else{
        
        if(rds > 22){
        let sp1 = rds.toString().split('');
        let sp2 = sp1.map(Number);
        
        let smt = sp2[0] + sp2[1];
        
        //console.log(smt);
        cardAntes2 = smt;
        }
        
        
        sim(console.log('(FORTE#) **A resposta está na carta '+Sfinaly));
        }
        
        
        
        
        }else{
        
        
        
        
        //console.log('É um numero só. O resultado Final é ---' + somafinal);
        
        FortecardFinal = somafinalx;
        
        sim(/*console.log('[3](FORTE) Resultado Final é um numero só. A resposta final está na carta '+somafinalx)*/);
        
        }
        
        
        }
        ///FIM DA FUNÇÃO [SOMAR TODOS]
        if(!cardAntes2){
          /*alert('(FORTE#)[Sem carta Atemporal]');*/
        }else{
        
        console.log(`(FORTE#) Significado Primário é ${cardAntes2}`)
        
        }
        }
        
        setTimeout(somarTodos(), 3000)
        
        }).then(
          function(value) { console.log(`Promessa 3 [RESOLVIDA] (FORTE#) A resposta final para o (FORTE#) está na carta `+`${FortecardFinal}`) },
          function(error) { 
          
          let errt;
          
          if(error == undefined){
              errt = '(FORTE#) Impossível Somar as 3 cartas do futuro.';
          }
          
          console.log('Promessa 3 (FORTE#) [REJEITADA] ' + errt)
          
          }
        );
        
        }


        function lerFraco(){
          //PONTO FRACO
          
          let ValorArcanoMaior = +arcanoFraco[0].number;
          let card1 = +PontoFraco[0].number;
          let card2 = +PontoFraco[1].number;   
          
          console.log(ValorArcanoMaior + ' !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!');
          
          /// Arcano menor 1
          let promessa1 = new Promise((sim,nao)=>{
          
          function arcanoMenor1(){
          /*
          FracoArcM2
          FracoArcM2
          FracoArcM2
          FracoArcM2
          */ 
          let num = card1;
          let digits = num.toString().split('');
          let realDigits = digits.map(Number);
          let somafinal = realDigits[0] + realDigits[1];
          let StringFinal1 = somafinal.toString();
          
          
          if(StringFinal1.length > 1 ){
          
          let finalString = StringFinal1.split('');
          let rFinal = finalString.map(Number);
          let Sfinal = rFinal[0] + rFinal[1];
          
          
          FracoArcM1 = Sfinal;
          if(FracoArcM1.toString() === 'NaN'){
          //alert('Arcano menor [1], não é um número somável por ele mesmo.');
          nao(alert('(FRACO#) Arcano menor [1], não é um número somável por ele mesmo.'));
          }else{
          sim(console.log('(FRACO#) A soma do primeiro arcano menor é '+Sfinal));
          }
          
          
          
          
          }else{
          
          
          
          
          //console.log('É um numero só. O resultado Final é ---' + somafinal);
          
          FracoArcM1 = somafinal;
          sim(console.log('(FRACO#) [1] É um numero só. A soma do primeiro arcano menor é '+somafinal));
          
          }
          }
          
          
          setTimeout(arcanoMenor1(), 2000)
          
          }).then(
            function(value) { console.log(`Promessa 1 [RESOLVIDA] (FRACO#) `+`${FracoArcM1}`) },
            function(error) {
            
            let errt;
            
            if(error == undefined){
              errt = '(FRACO#) Lâmina não iterável.';
            }
            
            console.log('Promessa 1 [REJEITADA] (FRACO#) ' + errt) }
          )
          
          
          
          /// Arcano menor 2
          let promessa2 = new Promise((sim,nao)=>{
          
          function arcanoMenor2(){
          
          let num = card2;
          let digits = num.toString().split('');
          let realDigits = digits.map(Number);
          let somafinal = realDigits[0] + realDigits[1];
          let StringFinal1 = somafinal.toString();
          
          
          if(StringFinal1.length > 1 ){
          
          let finalString = StringFinal1.split('');
          let rFinal = finalString.map(Number);
          let Sfinal = rFinal[0] + rFinal[1];
          
          
          FracoArcM2 = Sfinal;
          
          if(FracoArcM2.toString() === 'NaN'){
          ;
          nao(alert('(FRACO#) Arcano menor [2], não é um número somável por ele mesmo.'));
          }else{
          //console.log('deu pra somar[2]');
          
          
          sim(console.log('(FRACO#) A soma do segundo arcano menor é ' + Sfinal));
          }
          
          
          }else{
          
          
          FracoArcM2 = somafinal;
          
          if(FracoArcM2 == 'NaN'){
          alert('erro');
          nao(console.log('[2](FRACO#)  não é iterável.'));
          }else{
          sim(console.log('[2](FRACO#) É um numero só, Resultado do segundo arcano menor é ' + somafinal));
          }
          
          
          
          }}
          
          setTimeout(arcanoMenor2(), 2000)
          
          }).then(
            function(value) { console.log(`Promessa 2 [RESOLVIDA] (FRACO#) `+`${FracoArcM2}`) },
            function(error) { 
            
            let errt;
            
            if(error == undefined){
              errt = '(FRACO#) Lâmina não iterável.';
            }
            
            console.log('Promessa 2 [REJEITADA] (FRACO#) ' + errt)
            
            }
          );
          
          
          /// SOMA DOS 2 Arcanos menores com o Arcano maior
          
          let promessa3 = new Promise((sim,nao,ext)=>{
          
          function somarTodos(){
          
          let rds;
          let antes;
          
           function sum(maior, menor1, menor2){
          
          let arcM = +maior;
          let mnr1 = +menor1;
          let mnr2 = +menor2;
          
           rds = arcM + mnr1 + mnr2;
          
          
          
          }
          
           
           sum(ValorArcanoMaior,FracoArcM1,FracoArcM2)
          
          let xxa = [rds];
          let asd = xxa.toString().split('');
          
          let lew = asd.map(Number);
          
          //console.log( rds + '-rds ' + typeof lew );
          //console.log(lew  +'-lew' );
          
          if(lew.length == 1){
          
          FracocardFinal = +lew;
          sim();
          
          }else if(rds.toString() == 2){
          
          let cardFinal2 = rds;
          console.log(cardFinal2)
          
          let card3 = cardFinal2.toString().split('');
          let separados = card3.map(Number);
          
          let soma1 = (separados[0] + separados[1]);
          
          console.log('(FRACO#) '+soma1 + ' 1º Step');
          
          if(soma1.toString() > 1){
          
            let card4 = soma1.toString().split('');
            let separados2 = card4.map(Number);
            let soma2 = (separados2[0] + separados2[1]);
          console.log(soma2 + ' 2º Step');
          FracocardFinal = soma2;
          
          }else{console.log('(FRACO#) [ERRO PROFUNDO AO SOMAR O 2º STEP]')}
          
          sim()
          }else{
          
          if(rds <= 22){
          
          
          cardAntes3 = rds;
          
          console.log('(FRACO#) - [CARTA ANTES DA SOMA FINAL] '+ cardAntes3);
          }
          
          let digits3 = rds.toString().split('');
          let realDigits3 = digits3.map(Number);
          let somafinalx = (realDigits3[0] + realDigits3[1]);
          let StringFinal1x = somafinalx.toString();
          
          
          if(StringFinal1x.length > 1 ){
          
          let finalString = StringFinal1x.split('');
          let rFinaly = finalString.map(Number);
          let Sfinaly = (rFinaly[0] + rFinaly[1]);
          
          let calc = (Sfinaly * 1);
          
          
          FracocardFinal = +calc;
          console.log(typeof FracocardFinal + FracocardFinal + '******-*-*-*-*-*-*-*');
          
          if(FracocardFinal.toString() === 'NaN'){
          //alert('Arcano menor [1], não é um número somável por ele mesmo.');
          nao(alert('[FRACO#] Erro ao somar resposta final. [NaN]'));
          }else{
          
          if(rds > 22){
          let sp1 = rds.toString().split('');
          let sp2 = sp1.map(Number);
          
          let smt = sp2[0] + sp2[1];
          
          //console.log(smt);
          cardAntes3 = smt;
          }
          
          
          sim(console.log('(FRACO#) **A resposta está na carta '+Sfinaly));
          }
          
          
          
          
          }else{
          
          
          
          
          //console.log('É um numero só. O resultado Final é ---' + somafinal);
          
          FracocardFinal = somafinalx;
          
          sim(/*console.log('[3](FRACO) Resultado Final é um numero só. A resposta final está na carta '+somafinalx)*/);
          
          }
          
          
          }
          ///FIM DA FUNÇÃO [SOMAR TODOS]
          if(!cardAntes3){
            /*alert('(FRACO#)[Sem carta Atemporal]');*/
          }else{
          
          console.log(`(FRACO#) Significado Primário é ${cardAntes3}`)
          
          }
          }
          
          setTimeout(somarTodos(), 3000)
          
          }).then(
            function(value) { console.log(`Promessa 3 [RESOLVIDA] (FRACO#) A resposta
             final para o (FRACO#) está na carta `+`${FracocardFinal}`) },
            function(error) { 
            
            let errt;
            
            if(error == undefined){
                errt = '(FRACO#) Impossível Somar as 3 cartas do PONTO FRACO.';
            }
            
            console.log('Promessa 3 (FRACO#) [REJEITADA] ' + errt)
            
            }
          );
          
          }



/////////////////////////////////////
//////////////////////////////////
////////////////////////////////////////
    ///////////////////////////