






/*


function card(id, name, description, image, number, arcano){
        this.id = id;
    this.name = name;
    this.description = description;
    this.image  = image;
    this.number = number;
    this.arcano = arcano;

}

*/
//////////////////////////////////////
///////AQUI ESTÁ O OBJETO QUE NO CASO SERIA O BARALHO COMPLETO E ELE É UM OBJETO DO TIPO ARRAY, OU SEJA, TEM VÁRIOS OBJETOS DENTRO DE UM OBJETO/////
///// 
let qf = 4;

//////ARCANOS MAIORES [0] // ARCANOS MENORES [1]
 const baralho = [
    new card('01','O Mago',interMago,'01-Omago',1, 0, `fundo${Math.floor(Math.random() * qf)}`),
    new card('02','A Sacerdotisa',inter02,'02-Asacerdotisa',2, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('03','A Imperatriz',inter03,'03-Aimperatriz',3, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('04','O Imperador',inter4,'04-Oimperador',4, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('05','O Hierarca',inter05, '05-Ohierarca',5, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('06','A Indecisão',inter06,'06-Aindecisao',6, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('07','O Triunfo',inter07,'07-Otriunfo',7, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('08','A Justiça',inter08,'08-Ajustica',8, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('09','O Eremita',inter09,'09-Oeremita',9, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('10','A Retribuição',inter10,'10-Aretribuicao',10, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('11','A Persuasão',inter11,'11-Apersuasao',11, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('12','O Apostolado',inter12,'12-Oapostolado',12, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('13','A imortalidade',inter13,'13-Aimortalidade',13, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('14','A Temperança',inter14,'14-Atemperanca',14, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('15','A Paixão',inter15,'15-Apaixao',15, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('16','A Fragilidade',inter16,'16-Afragilidade',16, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('17','A Esperança',inter17,'17-Aesperanca',17, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('18','O Crepúsculo',inter18,'18-Ocrepusculo',18, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('19','A inspiração',inter19,'19-Ainspiracao',19, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('20','A Ressureição',inter20,'20-Aressureicao',20, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('21','A Transmutação',inter21,'21-Atransmutacao',21, 0,`fundo${Math.floor(Math.random() * qf)}`),
    new card('22','O Regresso',inter22,'22-Oregresso',22, 0,`fundo${Math.floor(Math.random() * qf)}`)];

 

        const baralhoMenor = [
                
                new card('23','O Lavrador','###','23-OLavrador',23, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('24','A Tecelã','###', '24-ATecela',24, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('25','O Argonauta','###','25-argonauta', 25, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('26','O Prodigio','###','26-prodigio',26, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('27','O Inesperado','###','27-OInesperado',27, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('28','A Incerteza','###','28-AIncerteza',28, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('29','A Domesticidade','###','29-ADomesticidade',29, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('30','O Intercâmbio','###','30-intercambio',30, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('31','Os Impedimentos','###','31-OsImpedimentos',31, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('32','A Magnificencia','###','32-AMagnificencia',32, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('33','A Aliança','###','33-alianca',33, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('34','A Inovacao','###','34-AInovacao',34, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('35','O Desconsolo','###','35-ODesconsolo',35, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('36','A Iniciacao','###','36-AIniciacao',36, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('37','A Arte e A Ciencia','###','37-AArteeACiencia',37, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('38','A Duplicidade','###','38-ADuplicidade',38, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('39','O Testemunho','###','39-OTestemunho',39, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('40','O Pressentimento','###','40-OPressentimento',40, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('41','O Desassossego','###','41-desassossego',41, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('42','A Preeminencia','###','42-APreeminencia',42, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('43','A Alucinação','###','43-AAlucinacao',43, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('44','O Pensamento','###','44-pensamento',44, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('45','A Regeneração','###','45-ARegeneracao',45, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('46','O Patrimonio','###','46-OPatrimonio',46, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('47','A Conjectura','###','47-AConjectura',47, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('48','A Consumação','###','48-AConsumacao',48, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('49','A Versatilidade','###','49-AVersatilidade',49, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('50','A Afinidade','###','50-AAfinidade',50, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('51','O Assessoramento','###','51-OAssessoramento',51, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('52','A Premeditacao','###','52-APremeditacao',52, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('53','O Ressentimento','###','53-ORessentimento',53, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('54','O Exame','###','54-OExame',54, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('55','A Contricao','###','55-AContricao',55, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('56','A Peregrinagem','###','56-peregrinagem',56, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('57','A Rivalidade','###','57-ARivalidade',57, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('58','A Recapacitacao','###','58-ARecapacitacao',58, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('59','Revelacao','###','59-revelacao',59, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('60','A Evolucao','###','60-AEvolucao',60, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('61','A Solidão','###','61-ASolidaao',61, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('62','A Proscrição','###','62-AProscricao',62, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('63','A Comunhao','###','63-AComunhao',63, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('64','A Veemencia','###','64-AVeemencia',64, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('65','A Aprendizagem','###','65-AAprendizagem',65, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('66','A Perplexidade','###','66-APerplexidade',66, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('67','A Amizade','###','67-AAmizade',67, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('68','A Especulação','###','68-AEspeculacao',68, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('69','O Azar','###','69-OAzar',69, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('70','A Cooperação','###','70-ACooperacao',70, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('71','A Avareza','###','71-AAvareza',71, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('72','A Purificação','###','72-APurificacao',72, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('73','O Amor e O Desejo','###','73-O-AmoreODesejo',73, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('74','A Oferenda','###','74-AOferenda',74, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('75','A Generosidade','###','75-AGenerosidade',75, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('76','O Dispensador','###','76-ODispensador',76, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('77','A Desorientação','###','77-ADesorientacao',77, 1,`fundo${Math.floor(Math.random() * qf)}`),
                new card('78','O Renascimento','###','78-ORenascimento',78, 1,`fundo${Math.floor(Math.random() * qf)}`),
                


];



             //////////////////////BARALHO DE INTERPRETAÇÃO


             const baralhoInter = [
                new card('01','O Mago',interMago,'01-Omago',1, 0, `fundo${Math.floor(Math.random() * qf)}`),
                new card('02','A Sacerdotisa',inter02,'02-Asacerdotisa',2, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('03','A Imperatriz',inter03,'03-Aimperatriz',3, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('04','O Imperador',inter4,'04-Oimperador',4, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('05','O Hierarca',inter05, '05-Ohierarca',5, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('06','A Indecisão',inter06,'06-Aindecisao',6, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('07','O Triunfo',inter07,'07-Otriunfo',7, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('08','A Justiça',inter08,'08-Ajustica',8, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('09','O Eremita',inter09,'09-Oeremita',9, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('10','A Retribuição',inter10,'10-Aretribuicao',10, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('11','A Persuasão',inter11,'11-Apersuasao',11, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('12','O Apostolado',inter12,'12-Oapostolado',12, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('13','A imortalidade',inter13,'13-Aimortalidade',13, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('14','A Temperança',inter14,'14-Atemperanca',14, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('15','A Paixão',inter15,'15-Apaixao',15, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('16','A Fragilidade',inter16,'16-Afragilidade',16, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('17','A Esperança',inter17,'17-Aesperanca',17, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('18','O Crepúsculo',inter18,'18-Ocrepusculo',18, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('19','A inspiração',inter19,'19-Ainspiracao',19, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('20','A Ressureição',inter20,'20-Aressureicao',20, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('21','A Transmutação',inter21,'21-Atransmutacao',21, 0,`fundo${Math.floor(Math.random() * qf)}`),
                new card('22','O Regresso',inter22,'22-Oregresso',22, 0,`fundo${Math.floor(Math.random() * qf)}`)];
            