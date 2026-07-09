export interface DietDay {
  title: string;
  breakfast: string;
  snack1: string;
  lunch: string;
  snack2: string;
  dinner: string;
  supper: string;
}

export interface DietOption {
  name: string;
  days: {
    seg: DietDay;
    ter: DietDay;
    qua: DietDay;
    qui: DietDay;
    sex: DietDay;
    sab: DietDay;
    dom: DietDay;
  };
}

export interface DietSuggestions {
  option1: DietOption;
  option2: DietOption;
  option3: DietOption;
}

export const getDietSuggestions = (goal: string): DietSuggestions => {
  if (goal === 'hipertrofia') {
    return {
      option1: {
        name: "Opção 1: Hipertrofia Tradicional Proteica",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "4 ovos inteiros mexidos + 2 fatias de pão integral com creme de ricota + 1 banana média salpicada com canela e aveia.",
            snack1: "Shake proteico: 30g de Whey Protein + 40g de farinha de aveia + 1 colher de pasta de amendoim + 300ml de leite integral.",
            lunch: "200g de peito de frango grelhado + 250g de arroz branco cozido + 100g de feijão preto + salada de folhas verdes à vontade com 1 colher de azeite.",
            snack2: "150g de iogurte natural grego + 80g de morango fatiado + 30g de castanhas de caju picadas.",
            dinner: "180g de patinho moído + 250g de purê de batata inglesa ou mandioca cozida + brócolis cozido no vapor à vontade.",
            supper: "Panqueca proteica: 1 ovo + 2 claras + 30g de aveia + 1 scoop de whey cozido na frigideira com mel."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "Omelete de 3 ovos + 50g de queijo minas + 150g de cuscuz nordestino temperado com manteiga.",
            snack1: "2 fatias de pão de forma com 80g de patê de atum (atum em lata, iogurte natural e ervas) + 1 copo de suco de uva integral.",
            lunch: "200g de filé de tilápia grelhado + 300g de batata doce cozida + mix de legumes (cenoura, vagem, abobrinha) salteados no azeite.",
            snack2: "Vitamina de abacate: 150g de abacate + 30g de albumina ou whey protein + 250ml de leite desnatado.",
            dinner: "200g de peito de frango desfiado + 250g de macarrão ao molho vermelho caseiro + salada de rúcula e tomate com azeite.",
            supper: "40g de mix de oleaginosas (nozes, castanhas) + 1 xícara de chá de camomila + 30g de caseína ou whey."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "Vitamina hipercalórica: 1 banana grande + 50g de aveia + 30g de whey + 1 colher de mel + 300ml de leite integral.",
            snack1: "4 ovos cozidos salpicados com sal e orégano + 150g de mamão formosa com sementes de chia.",
            lunch: "200g de tiras de alcatra acebolada + 250g de arroz integral + 100g de feijão carioca + abóbora cabotiá cozida + folhas.",
            snack2: "2 fatias de pão integral com 100g de frango desfiado e ricota + 1 maçã vermelha.",
            dinner: "200g de filé de pescada grelhado + 300g de purê de mandioca + salada de tomate, pepino e cebola com azeite.",
            supper: "150g de iogurte natural + 30g de granola + 1 colher de sopa de pasta de amendoim."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "Tapioca com 3 ovos mexidos e queijo + 1 copo de suco de laranja natural (sem coar para manter as fibras).",
            snack1: "Mingau de aveia: 40g de aveia em flocos cozida em 200ml de leite + 1 scoop de whey protein + morangos por cima.",
            lunch: "200g de peito de frango ao forno + 250g de arroz de forno com legumes + salada de folhas com azeite de oliva extra virgem.",
            snack2: "1 shake de iogurte com whey + 1 banana nanica amassada com 1 colher de farelo de aveia.",
            dinner: "180g de carne de panela cozida + 250g de purê de batata doce + legumes grelhados à sua escolha.",
            supper: "3 ovos mexidos com 1 fatia de pão de forma tostado."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "4 ovos estalados + 2 fatias de pão de forma integral tostados com manteiga + 1 taça de salada de frutas com chia.",
            snack1: "30g de Whey Protein + 1 banana prata + 30g de pasta de amendoim batidos com água e gelo.",
            lunch: "220g de lombo de porco magro grelhado + 250g de arroz branco + salada de feijão fradinho com cebola e pimentão.",
            snack2: "2 sanduíches naturais com pão integral, creme de ricota light e peito de peru defumado.",
            dinner: "180g de filé de frango grelhado + 300g de nhoque de batata ao suco + brócolis refogado com alho.",
            supper: "1 xícara de leite morno com 1 colher de cacau em pó 100% e adoçante + 30g de castanha de caju."
          },
          sab: {
            title: "Sábado",
            breakfast: "3 ovos mexidos + 2 fatias de queijo coalho grelhado + 150g de batata doce assada + café preto sem açúcar.",
            snack1: "Iogurte grego integral + 20g de sementes de abóbora + 50g de mirtilo ou uva.",
            lunch: "250g de salmão ao forno ou tilápia + 250g de arroz integral com brócolis + salada verde com azeite de oliva.",
            snack2: "Mingau de aveia com whey + 1 fatia de abacaxi para ajudar na digestão das proteínas.",
            dinner: "200g de patinho moído cozido com cenoura picada + 250g de arroz + salada de folhas de alface e tomate.",
            supper: "Omelete de 2 ovos + chá de erva-cidreira relaxante."
          },
          dom: {
            title: "Domingo",
            breakfast: "Panquecas americanas fit: 2 ovos + 1 banana amassada + 40g de farinha de aveia na frigideira, servido com mel e morangos.",
            snack1: "Whey protein batido com 200ml de água de coco + 10g de glutamina + 1 maçã.",
            lunch: "200g de peito de frango grelhado + 250g de arroz integral + salada de grão de bico.",
            snack2: "150g de iogurte grego com mel + mix de amêndoas e nozes.",
            dinner: "180g de iscas de carne aceboladas + 250g de batata baroa cozida + legumes cozidos no vapor.",
            supper: "Mingau de maizena proteico: leite desnatado + amido de milho + canela + whey protein."
          }
        }
      },
      option2: {
        name: "Opção 2: Hipertrofia Prática (Fácil Preparo)",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "Shake hiperproteico: 400ml de leite desnatado + 2 bananas pratas + 40g de aveia em flocos finos + 30g de whey + 2 colheres de pasta de amendoim.",
            snack1: "3 ovos cozidos com sal e fio de azeite + 1 fatia de pão de forma integral simples.",
            lunch: "180g de carne moída rápida (patinho) + 200g de arroz branco + folhas verdes.",
            snack2: "200g de iogurte natural integral desnatado + 1 maçã cortada em fatias com canela.",
            dinner: "200g de peito de frango grelhado rápido + 250g de purê de batatas instantâneo ou cozido rápido no microondas.",
            supper: "40g de amendoim torrado + 1 copo de leite morno com mel."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "3 ovos mexidos rápidos + 2 fatias de pão de forma tostadas na sanduicheira + café puro.",
            snack1: "Sanduíche rápido: pão de forma integral + 1 lata de atum light drenada + 1 colher de requeijão light.",
            lunch: "200g de sobrecoxa de frango assada sem pele + 250g de macarrão espaguete simples + tomate cereja.",
            snack2: "Whey protein batido com água e gelo + 2 bananas pratas médias.",
            dinner: "180g de carne moída + 250g de batata inglesa cozida no micro-ondas por 6 minutos com casca + brócolis congelado refogado rápido.",
            supper: "3 claras de ovos cozidas + 1 fatia de mamão com aveia."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "Crepioca rápida: 2 ovos inteiros + 2 colheres de goma de tapioca + recheio de 2 fatias de queijo muçarela.",
            snack1: "Iogurte natural + 30g de whey protein + 1 banana cortada.",
            lunch: "200g de lombo suíno fatiado e grelhado + 250g de arroz branco rápido + salada de pepino e tomate.",
            snack2: "3 ovos cozidos inteiros + 20g de castanhas de caju.",
            dinner: "200g de frango em cubos grelhado + 250g de mandioca cozida pré-pronta embalada a vácuo + folhas.",
            supper: "1 copo de iogurte grego simples + 1 colher de mel."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "4 ovos mexidos com cebolinha + 1 fatia grossa de queijo minas + 1 banana com aveia.",
            snack1: "Shake rápido de whey protein, aveia e pasta de amendoim com água fria.",
            lunch: "180g de carne vermelha moída + 250g de macarrão integral simples de cozinhar + salada rápida.",
            snack2: "Sanduíche de pão integral com queijo muçarela e peito de peru grelhado rápido.",
            dinner: "200g de peito de frango desfiado rápido + 250g de purê de batata + seleta de legumes em lata cozidos.",
            supper: "Mingau rápido de aveia com leite e canela no microondas."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "2 fatias de pão com creme de ricota + 3 ovos fritos antiaderente + café com leite desnatado.",
            snack1: "1 lata de atum misturado com iogurte grego natural + torradas integrais multipreparo.",
            lunch: "200g de filé de tilápia grelhado rápido + 250g de arroz branco + salada de alface.",
            snack2: "1 maçã + 30g de whey protein batido com leite.",
            dinner: "200g de tiras de patinho grelhadas na frigideira rápida + 250g de purê de batata doce fácil + brócolis.",
            supper: "2 ovos cozidos com fio de azeite antes de dormir."
          },
          sab: {
            title: "Sábado",
            breakfast: "Omeletão de 4 ovos com tomate e cebola + café preto com adoçante + 1 fatia de melão.",
            snack1: "1 banana picada com 2 colheres de pasta de amendoim e granola por cima.",
            lunch: "200g de carne de sol acebolada magra + 250g de arroz de panela + vinagrete simples.",
            snack2: "Vitamina de frutas com whey protein e leite desnatado.",
            dinner: "200g de frango grelhado + 250g de macarrão cozido rápido + cenoura ralada crua.",
            supper: "Iogurte natural com adoçante e coco ralado sem açúcar."
          },
          dom: {
            title: "Domingo",
            breakfast: "Crepioca de queijo: 2 ovos + tapioca na frigideira + copo de suco de laranja.",
            snack1: "3 ovos cozidos rápidos + 1 maçã vermelha.",
            lunch: "Peito de frango grelhado + arroz branco simples + feijão rápido + salada de folhas.",
            snack2: "Iogurte de morango fit + aveia em flocos grossos.",
            dinner: "180g de patinho moído + 250g de batata inglesa cozida + mix de folhas rápidas.",
            supper: "Shake proteico simples com água e gelo."
          }
        }
      },
      option3: {
        name: "Opção 3: Hipertrofia Funcional / Anti-inflamatória",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "3 ovos mexidos feitos no óleo de coco + 1/2 abacate médio com limão e chia + suco verde (couve, limão, gengibre).",
            snack1: "Mingau de aveia sem glúten: 40g de aveia + 300ml de leite de amêndoas ou aveia + 30g de proteína de ervilha ou whey protein + mirtilos.",
            lunch: "200g de filé de salmão ou sardinha assada com ervas + 250g de batata baroa cozida + mix de folhas verdes com sementes de girassol e azeite.",
            snack2: "150g de coco fresco fatiado + 30g de castanhas do pará + 1 xícara de chá verde.",
            dinner: "200g de peito de frango orgânico grelhado + 250g de arroz integral com cúrcuma e pimenta preta + legumes assados.",
            supper: "Abacate amassado com mel ou adoçante stévia + 1 colher de sementes de linhaça moída."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "Omelete de 3 ovos com espinafre e cogumelos shimeji frescos + 1 batata doce pequena assada.",
            snack1: "Iogurte de coco natural sem açúcar ou iogurte grego sem lactose + sementes de abóbora + morangos frescos.",
            lunch: "180g de tiras de mignon grelhadas com alho e cebola + 250g de quinua real cozida + salada de brócolis, repolho roxo e azeite.",
            snack2: "Smoothie anti-inflamatório: 30g de whey isolado + 1 colher de semente de linhaça dourada + 1/2 colher de gengibre em pó + bagas de goji.",
            dinner: "200g de filé de pescada branca cozida no vapor + 250g de purê de abóbora moranga + espargos grelhados no azeite.",
            supper: "1 xícara de Golden Milk (leite de coco morno com cúrcuma, canela, gengibre e mel) + nozes pecãs."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "Panqueca de aveia e banana fit com 1 colher de canela e cacau 100% + omelete de 2 claras de ovos adicionais.",
            snack1: "Mix de castanhas e amêndoas torradas + 1 porção de melão fatiado rico em potássio.",
            lunch: "200g de peito de frango assado + 250g de arroz negro ou integral + legumes cozidos no vapor temperados com alecrim.",
            snack2: "Frutas vermelhas frescas (morango, amora, framboesa) com sementes de chia hidratadas.",
            dinner: "200g de polvo ou peixe grelhado + 250g de purê de batata doce com açafrão + salada de rúcula com limão.",
            supper: "Chá de ervas calmante (erva doce e camomila) + 3 ovos mexidos rápidos."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "Tapioca de chia recheada com 3 ovos mexidos + café expresso puro + mamão papaya.",
            snack1: "Shake proteico de whey com espirulina verde, água de coco e 1 colher de farelo de aveia.",
            lunch: "180g de patinho grelhado + 250g de mandioca cozida com azeite + couve refogada no alho.",
            snack2: "Iogurte kefir natural com bagas vermelhas e sementes de cânhamo.",
            dinner: "200g de atum selado com gergelim + 250g de quinua + aspargos e brócolis salteados no azeite.",
            supper: "Creme de abacate com limão e hortelã."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "4 ovos mexidos com tomate cereja e manjericão + 2 fatias de pão sem glúten tostadas com azeite.",
            snack1: "Pudim de chia: sementes de chia hidratadas no leite de coco com mel e mirtilos frescos por cima.",
            lunch: "200g de peito de frango ao molho pesto natural + 250g de arroz integral + salada de rúcula, agrião e romã.",
            snack2: "30g de castanha de caju crua + 1 xícara de chá de hibisco gelado.",
            dinner: "180g de contra-filé grelhado magro + 250g de batata baroa assada com alecrim + legumes grelhados.",
            supper: "Mingau de aveia sem lactose cozido com cacau e canela."
          },
          sab: {
            title: "Sábado",
            breakfast: "Tapioca com queijo cottage e gergelim preto + omelete de 3 ovos mexidos + 1 xícara de chá verde orgânico.",
            snack1: "Whey Protein + 1 banana prata amassada com aveia e canela.",
            lunch: "200g de lombo de bacalhau ao forno com cebola, pimentão e muito azeite de oliva + batatas rústicas com casca.",
            snack2: "1 fatia de mamão com sementes de chia polvilhadas + iogurte de ovelha ou cabra.",
            dinner: "180g de carne de panela acebolada magra + 250g de purê de batata doce roxa + salada de repolho e azeite.",
            supper: "4 ovos de codorna cozidos + chá de camomila."
          },
          dom: {
            title: "Domingo",
            breakfast: "Smoothie bowl de açaí puro (sem xarope): açaí batido com banana + scoop de whey + sementes de chia por cima.",
            snack1: "4 ovos cozidos com sal do himalaia e orégano + mix de amêndoas.",
            lunch: "200g de filé de frango grelhado + 250g de arroz integral + couve flor gratinada com creme de ricota.",
            snack2: "Morango e kiwi fatiados com granola proteica sem açúcar.",
            dinner: "180g de tilápia assada no papelote com limão e ervas + 250g de batata inglesa assada rústica.",
            supper: "Golden Milk morno relaxante antes de dormir."
          }
        }
      }
    };
  } else if (goal === 'emagrecimento') {
    return {
      option1: {
        name: "Opção 1: Low Carb Controlado",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "Omelete de 3 ovos com espinafre e tomate cereja cozido no azeite + café preto com adoçante stévia.",
            snack1: "150g de morango fresco (baixo IG) + 20g de castanhas de caju cruas.",
            lunch: "150g de peito de frango grelhado com ervas + espaguete de abobrinha ao molho pesto + salada de folhas à vontade.",
            snack2: "1 iogurte grego zero açúcar + 1 colher de sementes de chia.",
            dinner: "150g de patinho moído cozido com vagem + salada de rúcula, tomate e cebola roxa com 1 colher de chá de azeite.",
            supper: "2 claras de ovos cozidas salpicadas com sal de ervas."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "3 ovos mexidos feitos na manteiga ghee + 1/2 abacate pequeno com gotas de limão.",
            snack1: "Whey protein isolado batido apenas com água e gelo + 3 amêndoas.",
            lunch: "150g de filé de tilápia grelhada + brócolis e couve-flor cozidos no vapor e regados com azeite.",
            snack2: "1 xícara de chá de hibisco + 30g de queijo minas frescal light.",
            dinner: "150g de coxão mole grelhado em tiras + couve refogada no alho + mix de folhas com limão.",
            supper: "Chá de camomila morno com gotas de própolis."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "Omelete de 2 ovos inteiros e 2 claras + café espresso + 1 fatia fina de mamão com chia.",
            snack1: "1 kiwi fatiado + 15g de nozes pecãs descascadas.",
            lunch: "150g de sobrecoxa de frango assada sem pele + purê de couve-flor + salada de alface e pepino.",
            snack2: "150g de queijo cottage light com orégano e tomate cereja.",
            dinner: "150g de filé de pescada grelhado + abóbora cabotiá cozida à vontade + folhas verdes variadas.",
            supper: "1 ovo cozido simples salpicado com páprica doce."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "3 ovos estalados na frigideira antiaderente + fatias de pepino e tomate + chá verde sem açúcar.",
            snack1: "Apenas 1 fatia de abacaxi com raspas de limão e canela.",
            lunch: "150g de patinho moído acebolado + berinjela assada com tomate e queijo minas ralado.",
            snack2: "Shake proteico de whey com água de coco gelada.",
            dinner: "150g de frango em cubos grelhado + salada de repolho roxo ralado fino, cenoura e agrião.",
            supper: "Chá de cidreira relaxante."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "3 ovos mexidos + 1 xícara de morangos picados + café expresso puro.",
            snack1: "30g de castanha de caju + 1 taça de gelatina zero sabor morango.",
            lunch: "150g de lombo de porco magro grelhado + legumes grelhados (abobrinha, pimentão, cebola).",
            snack2: "150g de iogurte natural desnatado com sementes de linhaça moída.",
            dinner: "150g de filé de tilápia grelhado + purê de abóbora moranga + salada de rúcula com azeite.",
            supper: "2 claras de ovos cozidas."
          },
          sab: {
            title: "Sábado",
            breakfast: "Omelete de 3 ovos com queijo cottage e manjericão + 1 fatia de melão fatiado.",
            snack1: "Smoothie de morango: morangos congelados batidos com whey isolado e água gelada.",
            lunch: "180g de salmão grelhado ou sardinha fresca + aspargos refogados no azeite.",
            snack2: "30g de lascas de coco seco desidratado.",
            dinner: "150g de carne vermelha magra acebolada + salada verde de alface crespa e agrião.",
            supper: "Chá de ervas sem açúcar."
          },
          dom: {
            title: "Domingo",
            breakfast: "Crepioca fit: 1 ovo + 2 claras + 1 colher de sopa de goma de tapioca + café puro.",
            snack1: "1 maçã pequena verde de baixo índice glicêmico.",
            lunch: "150g de peito de frango assado + mix de legumes no vapor (brócolis, couve flor e cenoura).",
            snack2: "Iogurte grego zero açúcar com canela.",
            dinner: "150g de tilápia assada no papelote + salada de folhas verdes com azeite.",
            supper: "Chá de camomila morno."
          }
        }
      },
      option2: {
        name: "Opção 2: Foco em Fibras e Alta Saciedade",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "2 ovos inteiros + 2 claras mexidos + 1 fatia de pão integral 100% grãos + café com gotas de leite desnatado.",
            snack1: "1 maçã inteira consumida com casca (rica em pectina para dar saciedade).",
            lunch: "150g de peito de frango grelhado + 3 colheres de sopa de arroz integral + 1 concha pequena de feijão preto + salada farta.",
            snack2: "Mingau de aveia saciante: 30g de aveia em flocos cozida com água + 1 colher de sobremesa de whey protein.",
            dinner: "130g de filé de tilápia grelhada + 100g de batata doce cozida + brócolis cozido à vontade.",
            supper: "1 xícara de chá de hortelã sem açúcar."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "Crepioca de aveia: 2 ovos + 2 colheres de farelo de aveia na frigideira + recheio de creme de ricota leve.",
            snack1: "1 pera com casca + 3 amêndoas torradas.",
            lunch: "150g de patinho moído com cenoura picada + 3 colheres de arroz integral + salada de folhas roxas.",
            snack2: "150g de iogurte desnatado com sementes de chia (fibras solúveis que inflam no estômago).",
            dinner: "150g de cubos de frango acebolados + vagem cozida + cenoura baby no vapor.",
            supper: "2 claras de ovos cozidas."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "Omelete de 3 ovos mexidos + 1/2 mamão papaia salpicado com 1 colher de sopa de farelo de aveia.",
            snack1: "1 copo de suco verde funcional (couve, limão, hortelã e água) - excelente diurético.",
            lunch: "150g de lombo de porco grelhado + 3 colheres de grão de bico cozido + couve refogada à vontade.",
            snack2: "3 ovos cozidos de codorna + 1 taça de morangos picados.",
            dinner: "150g de filé de pescada branca + 100g de purê de abóbora moranga + salada de alface e tomate.",
            supper: "Chá de erva doce."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "2 fatias de pão integral com queijo cottage light + omelete de 2 claras de ovos + café preto.",
            snack1: "1 laranja inteira com o bagaço (não em suco, para preservar as fibras).",
            lunch: "150g de patinho grelhado + 3 colheres de sopa de lentilha cozida + rúcula e rabanete salpicados com limão.",
            snack2: "Vitamina de morangos congelados, leite desnatado e sementes de chia.",
            dinner: "150g de frango grelhado + salada morna de legumes ralados no vapor.",
            supper: "Chá de camomila."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "Omelete de 2 ovos inteiros e 2 claras com tomate picado + 1 banana média prata amassada com canela.",
            snack1: "150g de melão fatiado + 15g de sementes de abóbora tostadas.",
            lunch: "150g de tiras de carne grelhadas + 3 colheres de arroz integral com brócolis picado + folhas variadas.",
            snack2: "1 xícara de iogurte natural + 15g de granola integral sem açúcar.",
            dinner: "150g de tilápia grelhada + salada de repolho cru ralado com cenoura e vinagre de maçã.",
            supper: "1 ovo cozido polvilhado com orégano."
          },
          sab: {
            title: "Sábado",
            breakfast: "3 ovos mexidos com cebola e tomate + 1 copo de água de coco + 1 pêssego pequeno.",
            snack1: "30g de mix de oleaginosas (amêndoas, nozes e avelãs).",
            lunch: "150g de filé de frango ao molho vermelho natural + 100g de batata baroa cozida + mix de folhas.",
            snack2: "Iogurte grego zero açúcar com calda de fruits vermelhas.",
            dinner: "150g de patinho moído cozido com abóbora + salada de rúcula e azeite.",
            supper: "Chá de capim cidreira."
          },
          dom: {
            title: "Domingo",
            breakfast: "Panqueca de banana fit: 1 ovo + 1 banana amassada + 2 colheres de aveia em flocos finos.",
            snack1: "1 maçã vermelha cortada com canela em pó.",
            lunch: "150g de peito de frango grelhado + salada fria de grão de bico com cebola e tomate.",
            snack2: "30g de whey protein batido com água fria.",
            dinner: "130g de tilápia assada com limão + abobrinha grelhada à vontade.",
            supper: "Chá de mulungu ou camomila."
          }
        }
      },
      option3: {
        name: "Opção 3: Prática e Conveniente (Custo-Benefício)",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "3 ovos mexidos simples + café preto puro com adoçante de sua preferência.",
            snack1: "1 banana prata simples (prática e econômica).",
            lunch: "130g de filé de peito de frango grelhado + 3 colheres de arroz branco comum + salada de alface e tomate.",
            snack2: "1 copo de iogurte natural desnatado comum + 1 colher de sopa de farelo de aveia.",
            dinner: "120g de carne moída rápida + salada de repolho temperado com limão.",
            supper: "2 ovos de codorna cozidos simples."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "Omelete simples de 2 ovos inteiros e 1 clara + 1 fatia de pão de forma tostada na sanduicheira comum.",
            snack1: "1 maçã nacional comum vermelha.",
            lunch: "1 lata de atum light (drenada) com 3 colheres de arroz branco + cenoura ralada crua.",
            snack2: "2 ovos cozidos com pitada de sal.",
            dinner: "150g de peito de frango desfiado rápido + couve refogada no alho.",
            supper: "Chá de camomila."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "3 ovos mexidos simples + café preto comum + 1 fatia média de melancia.",
            snack1: "1 iogurte natural desnatado comum.",
            lunch: "150g de carne moída simples + 3 colheres de arroz branco + folhas de alface à vontade.",
            snack2: "1 banana prata amassada com 1 colher de sopa de aveia em flocos.",
            dinner: "150g de peito de frango grelhado + legumes congelados cozidos rápido no vapor.",
            supper: "1 ovo cozido simples."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "2 ovos cozidos inteiros + 1 fatia de pão integral simples com requeijão light.",
            snack1: "1 laranja média inteira descascada com bagaço.",
            lunch: "130g de frango grelhado em cubos + 3 colheres de arroz + salada de folhas.",
            snack2: "Iogurte natural batido com 1 banana prata rápida.",
            dinner: "150g de carne de panela acebolada simples + abobrinha ralada cozida na água e sal.",
            supper: "Chá de cidreira comum."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "Omelete de 3 ovos mexidos simples + café com adoçante.",
            snack1: "1 banana prata simples.",
            lunch: "150g de tilápia grelhada comum + 3 colheres de arroz + salada de repolho e tomate.",
            snack2: "2 ovos cozidos com sal e limão.",
            dinner: "150g de patinho moído + folhas de alface.",
            supper: "Chá morno de camomila."
          },
          sab: {
            title: "Sábado",
            breakfast: "3 ovos mexidos simples + 1 fatia de pão de forma tostada + café preto.",
            snack1: "1 maçã vermelha simples.",
            lunch: "Frango grelhado simples + arroz branco + feijão rápido + salada.",
            snack2: "Iogurte desnatado com canela.",
            dinner: "Carne moída refogada + repolho roxo cru picado.",
            supper: "Chá verde ou de camomila simples."
          },
          dom: {
            title: "Domingo",
            breakfast: "Omelete de 3 ovos simples + fatia de mamão com aveia.",
            snack1: "1 xícara de morangos comuns lavados.",
            lunch: "Coxa de frango assada sem pele + arroz branco + salada de folhas comuns.",
            snack2: "2 ovos cozidos simples.",
            dinner: "Iscas de peito de frango grelhadas + abobrinha no vapor.",
            supper: "Chá de cidreira comum."
          }
        }
      }
    };
  } else {
    // Manutenção / Outros
    return {
      option1: {
        name: "Opção 1: Equilibrada & Saudável",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "3 ovos inteiros mexidos + 2 fatias de pão integral tostados + café preto.",
            snack1: "1 banana prata + 20g de amêndoas.",
            lunch: "180g de peito de frango grelhado + 180g de arroz integral + 1 concha de feijão + salada.",
            snack2: "150g de iogurte grego natural + 50g de morango com aveia.",
            dinner: "150g de contra-filé magro + 180g de purê de batata doce + brócolis.",
            supper: "Panqueca fit de aveia com 1 ovo."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "Crepioca simples: 2 ovos + 2 colheres de tapioca + café com leite desnatado.",
            snack1: "1 maçã vermelha + 15g de nozes.",
            lunch: "180g de pescada grelhada + 180g de batata doce assada + legumes.",
            snack2: "Vitamina de abacate simples ou shake proteico.",
            dinner: "150g de patinho moído + 180g de arroz branco + salada verde.",
            supper: "Iogurte desnatado com canela."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "3 ovos mexidos + 1 fatia de queijo branco + cuscuz temperado simples + café.",
            snack1: "1 taça de salada de frutas com sementes de linhaça.",
            lunch: "180g de lombo suíno grelhado + 180g de arroz integral + salada de grão de bico.",
            snack2: "Sanduíche de pão integral com peito de peru e ricota light.",
            dinner: "150g de peito de frango grelhado + purê de abóbora moranga + legumes.",
            supper: "2 claras de ovos cozidas."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "Tapioca com 2 ovos mexidos + copo de suco de laranja natural.",
            snack1: "Mingau de aveia cozido simples com mel.",
            lunch: "180g de carne vermelha moída + 180g de macarrão ao suco + mix de legumes.",
            snack2: "Iogurte natural + 1 colher de farelo de aveia + banana.",
            dinner: "150g de tilápia assada + batata rústica assada + salada.",
            supper: "Chá com 2 ovos mexidos."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "3 ovos estalados + 2 fatias de pão integral + melão picado.",
            snack1: "Iogurte natural desnatado + morangos + sementes de chia.",
            lunch: "180g de peito de frango grelhado + 180g de arroz branco + feijão + salada.",
            snack2: "Vitamina de banana com leite desnatado e aveia.",
            dinner: "150g de carne de panela + batata doce cozida + couve refogada.",
            supper: "Chá quente e amendoins."
          },
          sab: {
            title: "Sábado",
            breakfast: "Omelete de 3 ovos com espinafre + café puro + fatia de mamão.",
            snack1: "Smoothie proteico com morangos.",
            lunch: "Salmão ou sardinhas assadas com legumes + arroz integral.",
            snack2: "1 maçã + 20g de castanhas do caju.",
            dinner: "Hamburguer de patinho no prato com ovo frito + salada.",
            supper: "Chá de camomila morno."
          },
          dom: {
            title: "Domingo",
            breakfast: "Panqueca de banana fit na frigideira + ovos mexidos.",
            snack1: "Salada de frutas com chia.",
            lunch: "Peito de frango assado com batatas rústicas + feijão + arroz + salada.",
            snack2: "Iogurte com aveia e granola.",
            dinner: "Sopa de legumes com carne magra e mandioca.",
            supper: "Chá morno relaxante antes de dormir."
          }
        }
      },
      option2: {
        name: "Opção 2: Estilo Mediterrâneo Pro",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "3 ovos mexidos no azeite + 1 fatia de pão integral com tomate cereja grelhado e rúcula.",
            snack1: "1 iogurte grego sem açúcar com 5 amêndoas.",
            lunch: "180g de tilápia assada com azeite de oliva + 180g de arroz integral + brócolis cozido.",
            snack2: "Azeitonas verdes ou pretas + queijo branco minas.",
            dinner: "150g de frango ao molho pesto + salada colorida (alface, rúcula, cenoura) com limão e azeite.",
            supper: "Chá de ervas morno."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "Tapioca com cottage e sementes de chia + café + 1 kiwi.",
            snack1: "Morangos frescos fatiados + 2 nozes descascadas.",
            lunch: "150g de polvo ou filé de pescada + 150g de batata baroa cozida com azeite + aspargos.",
            snack2: "Smoothie de iogurte grego natural, hortelã, limão e 1 banana.",
            dinner: "150g de frango ao forno com tomate e cebola + berinjela e abobrinha assadas com orégano.",
            supper: "Chá morno relaxante de camomila."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "Omelete de 3 ovos com cogumelos e tomate em fio de azeite + café preto.",
            snack1: "150g de melão picado + sementes de abóbora.",
            lunch: "180g de atum grelhado + 180g de quinua real + salada de agrião com azeite.",
            snack2: "Sanduíche de pão integral com patê de atum (iogurte e salsa).",
            dinner: "150g de coxão mole grelhado + abóbora cabotiá + folhas escuras.",
            supper: "Chá de erva doce."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "Omelete de 3 ovos com cottage + 1/2 abacate fatiado.",
            snack1: "Mix de castanha do pará, nozes e amêndoas.",
            lunch: "180g de frango grelhado + 180g de arroz integral com lentilhas + vinagrete com azeite.",
            snack2: "1 maçã fatiada polvilhada com canela.",
            dinner: "150g de tilápia grelhada + mix de legumes salteados no azeite.",
            supper: "Chá de camomila."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "Crepioca fit: 2 ovos + 1 colher de tapioca + café com leite desnatado.",
            snack1: "Iogurte de morango fit + granola.",
            lunch: "180g de lombo de bacalhau cozido com batatas, brócolis, ovo cozido e azeite abundante.",
            snack2: "Vitamina de amêndoas com sementes de chia.",
            dinner: "150g de peito de frango ao curry + arroz de couve-flor + legumes grelhados.",
            supper: "Chá morno."
          },
          sab: {
            title: "Sábado",
            breakfast: "3 ovos estalados em óleo de coco + pão sem glúten com tomate + chá verde.",
            snack1: "Uvas frescas + queijo minas light.",
            lunch: "180g de salmão ao forno + 180g de mandioca com azeite + salada verde.",
            snack2: "Frutas vermelhas congeladas batidas com iogurte desnatado.",
            dinner: "150g de carne moída + abóbora cozida + salada.",
            supper: "Chá morno."
          },
          dom: {
            title: "Domingo",
            breakfast: "Panqueca de aveia e banana fit + café + mamão picado.",
            snack1: "Mix de nozes e passas.",
            lunch: "Frango grelhado + arroz integral colorido + salada de grão de bico mediterrâneo com azeite.",
            snack2: "3 ovos de codorna cozidos.",
            dinner: "150g de pescada branca cozida com legumes e limão.",
            supper: "Chá morno relaxante antes de deitar."
          }
        }
      },
      option3: {
        name: "Opção 3: Prática e Saborosa",
        days: {
          seg: {
            title: "Segunda-feira",
            breakfast: "3 ovos mexidos rápidos + 1 pão francês sem miolo com requeijão light + café preto.",
            snack1: "1 banana prata simples.",
            lunch: "150g de peito de frango grelhado + 180g de arroz branco + salada de alface e tomate.",
            snack2: "1 copo de iogurte natural comum + 1 maçã vermelha.",
            dinner: "150g de carne moída simples + vagem cozida.",
            supper: "2 ovos de codorna cozidos simples."
          },
          ter: {
            title: "Terça-feira",
            breakfast: "Crepioca rápida: 2 ovos + 1 colher de sopa de tapioca + recheio de 2 fatias de muçarela.",
            snack1: "3 fatias de abacaxi com canela.",
            lunch: "150g de sobrecoxa assada sem pele + 180g de espaguete simples + tomate cereja.",
            snack2: "Whey protein batido com água gelada + banana prata.",
            dinner: "150g de patinho moído + batata inglesa cozida.",
            supper: "Chá de camomila."
          },
          qua: {
            title: "Quarta-feira",
            breakfast: "3 ovos mexidos + café puro + 1 fatia de mamão com aveia.",
            snack1: "1 xícara de morangos comuns.",
            lunch: "1 lata de atum light drenada com 180g de arroz cozido e cenoura ralada.",
            snack2: "3 ovos cozidos inteiros simples.",
            dinner: "150g de frango grelhado em cubos + mandioca cozida.",
            supper: "Chá morno de hortelã."
          },
          qui: {
            title: "Quinta-feira",
            breakfast: "2 ovos cozidos + 1 fatia de pão com queijo cottage + café com leite desnatado.",
            snack1: "1 laranja inteira descascada com bagaço.",
            lunch: "150g de carne de panela acebolada simples + 180g de arroz + feijão + salada.",
            snack2: "Iogurte de morango comum + aveia.",
            dinner: "150g de filé de frango grelhado + legumes grelhados na frigideira.",
            supper: "Chá de capim cidreira."
          },
          sex: {
            title: "Sexta-feira",
            breakfast: "Omelete de 3 ovos mexidos simples + café com adoçante + 1 banana.",
            snack1: "30g de amendoim torrado.",
            lunch: "150g de filé de tilápia grelhada + 180g de arroz branco + salada.",
            snack2: "2 ovos cozidos com sal e limão.",
            dinner: "150g de patinho moído + abobrinha cozida.",
            supper: "Chá quente e repouso."
          },
          sab: {
            title: "Sábado",
            breakfast: "Omelete de 2 ovos com queijo coalho grelhado + café preto.",
            snack1: "1 maçã vermelha simples.",
            lunch: "Frango grelhado simples + arroz + feijão rápido + salada simples.",
            snack2: "Vitamina de banana com leite desnatado.",
            dinner: "Carne moída refogada + purê de batata fácil.",
            supper: "Chá de camomila."
          },
          dom: {
            title: "Domingo",
            breakfast: "Panqueca de banana fit na frigideira com mel.",
            snack1: "Salada de frutas simples.",
            lunch: "Coxa de frango assada sem pele + arroz branco + salada.",
            snack2: "2 ovos cozidos rápidos.",
            dinner: "Filé de peito de frango grelhado + abobrinha no vapor.",
            supper: "Chá de cidreira comum."
          }
        }
      }
    };
  }
};
