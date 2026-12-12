/* =====================================================
   PREÇOS DO CARDÁPIO · Braga's Burger e Petiscaria
   -----------------------------------------------------
   Pra mudar um preço: troque SÓ o número.
   Pode escrever 27.50 ou 27,50.
   Não mude os nomes entre aspas.
   Item com preço apagado ou 0 some do site.
   -----------------------------------------------------
   ACABOU UM ITEM? Escreva  // esgotado  no fim da linha:
       "X-Tudo":    18,  // esgotado
   Ele aparece apagado no site e ninguém consegue pedir.
   VOLTOU? É só apagar o  // esgotado
   ===================================================== */

const PRECOS = {

  // ARTESANAIS
  "Braga's Burger":                      27,
  "Smash Simples":                       26,
  "Smash Duplo":                         35,
  "Mec Shoyo Duplo":                     40,
  "Renanzinho":                          29,
  "Luk's":                               26,
  "Fast Burger":                         30,
  "Galinhetto":                          28,
  "Senhor dos Anéis":                    27,
  "Pão com Linguiça":                    24,
  "Kid's":                               18,
  "Cheddar Mec Bacon":                   28,
  "X-Bermuda":                           27,

  // PICANHA
  "Picanha Tudo":                        26,
  "Picanha Cheddar Shoyo":               25,
  "X-Picanha":                           17,

  // CLÁSSICOS DO BRAGA'S
  "Hambúrguer":                          10,
  "X-Burger":                            12,
  "Superbonzão":                         26,
  "X-Salada":                            13,
  "X-Bacon":                             14,
  "X-Bacon Salada":                      15,
  "X-Egg":                               14,
  "X-Egg Bacon":                         17,
  "X-Egg Salada":                        15,
  "X-Tudo":                              18,

  // PORÇÕES
  "Fritas 200 g":                        14,
  "Fritas 400 g":                        24,
  "Fritas completa":                     30,
  "Fritas rústicas 200 g":               18,
  "Fritas rústicas 400 g":               24,
  "Anel de cebola 200 g":                18,
  "Anel de cebola 400 g":                24,
  "Isca de frango 200 g":                24,
  "Isca de frango 400 g":                40,
  "Linguiça com fritas":                 35,
  "Linguiça acebolada":                  30,

  // CALDOS
  "Caldo de abóbora":                    20,  // esgotado
  "Caldo de mocotó":                     20,  // esgotado
  "Caldo de frango com mandioca":        20,  // esgotado
  "Caldo de ervilha":                    20,  // esgotado

  // BEBIDAS
  "Coca-Cola KS":                        6,
  "Coca-Cola lata 350 ml":               8,
  "Guaraná Antarctica lata 350 ml":      8,
  "Fanta":                               8,
  "H2OH!":                               8,
  "Limoneto":                            8,
  "Guaraviton":                          5,
  "Del Valle (sabores)":                 8,
  "Guaravita":                           4,
  "Mate Leão":                           6,
  "Água sem gás":                        2.50,
  "Água com gás":                        4,

  // CERVEJAS
  "Heineken lata 350 ml":                12,
  "Original latão 473 ml":               10,
  "Antarctica latão 473 ml":             10,
  "Heineken long neck 330 ml":           12   // esgotado
};

/* =====================================================
   CUPOM DE DESCONTO
   ligado: true  = o campo de cupom aparece no site
   ligado: false = o campo some
   ===================================================== */
const CUPOM = {
  ligado: false,
  codigo: 'BRAGA10',   // só letras e números, sem espaço
  desconto: 10         // em %, ex.: 10 = 10% de desconto
};
