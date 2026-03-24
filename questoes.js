const QUESTOES = [
  // MÓDULO 1 - Placas, Cores e Caminhos
  {
    id: 1, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Ao ver a placa de 'Área Escolar', o que o motorista deve fazer?",
    correta: "Reduzir a velocidade e redobrar a atenção com crianças e pedestres.",
    incorretas: ["Seguir na mesma velocidade, já que é uma rua comum.", "Buzinar para avisar os pedestres.", "Acelerar para passar antes do sinal vermelho."],
    comentario: "A placa alerta o condutor sobre o risco aumentado e exige prudência."
  },
  {
    id: 2, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Ao virar à direita ou à esquerda, qual atitude básica?",
    correta: "Sinalizar a manobra antes de virar.",
    incorretas: ["Virar em alta velocidade.", "Parar sobre a faixa de pedestres.", "Buzinar e entrar sem olhar."],
    comentario: "O condutor deve sempre sinalizar a direção antes de virar para avisar os demais usuários da via e evitar acidentes."
  },
  {
    id: 3, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Cruzamento sem semáforo. Você vai virar à esquerda e há pedestres iniciando a travessia na faixa. Ao mesmo tempo, vem carro no sentido contrário. O que fazer?",
    correta: "Parar, ceder passagem aos pedestres e também aos veículos do sentido contrário, só convertendo quando tudo estiver seguro e sinalizado.",
    incorretas: ["Virar rápido no espaço entre eles.", "Buzinar para todos saírem.", "Forçar a entrada com farol alto."],
    comentario: "O pedestre que já iniciou a travessia na faixa tem prioridade absoluta (Art. 70 e Art. 214, inciso IV do CTB)."
  },
  {
    id: 4, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Cruzamento sem sinalização entre uma rodovia e uma via local. Quem tem preferência?",
    correta: "Quem trafega pela rodovia.",
    incorretas: ["Quem vem mais rápido pela via local.", "Quem buzina.", "Quem chega primeiro."],
    comentario: "Conforme o art. 29, inciso III, alínea 'a' do CTB, quem estiver circulando pela rodovia tem preferência."
  },
  {
    id: 5, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Em um cruzamento, se o agente de trânsito ordenar ao condutor que avance, mas o semáforo estiver vermelho, qual ordem deve ser obedecida?",
    correta: "Seguir a ordem do agente, avançando com cuidado.",
    incorretas: ["Ficar parado por causa do vermelho.", "Buzinar e exigir o verde.", "Fazer retorno para evitar a ordem."],
    comentario: "Conforme o art. 89, inciso I do CTB, as ordens do agente de trânsito prevalecem sobre o semáforo."
  },
  {
    id: 6, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Em um cruzamento de área escolar sem semáforo, onde há pedestres esperando para atravessar, qual é a conduta obrigatória do motorista?",
    correta: "Parar e dar preferência de passagem aos pedestres.",
    incorretas: ["Acelerar e passar antes.", "Parar sobre a faixa para mostrar presença.", "Buzinar para liberar a passagem."],
    comentario: "Conforme o art. 214, inciso IV do CTB, não ceder passagem ao pedestre na faixa é infração gravíssima."
  },
  {
    id: 7, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Em um cruzamento não sinalizado, qual é a ordem de preferência de passagem entre os veículos?",
    correta: "O veículo que vem pela direita.",
    incorretas: ["Quem buzina mais.", "Quem chegar primeiro e acelerar.", "O maior veículo."],
    comentario: "Conforme o Art. 29, inciso III do CTB, a preferência é do veículo que vier pela direita do condutor."
  },
  {
    id: 8, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Em cruzamento sem sinalização, quem tem preferência?",
    correta: "O veículo que vem pela sua direita.",
    incorretas: ["O maior veículo sempre.", "Quem buzina mais.", "Quem vem pela esquerda."],
    comentario: "Conforme o Art. 29, inciso III do CTB, a preferência é do veículo que vier pela direita do condutor."
  },
  {
    id: 9, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Um condutor que está em uma estrada de terra, em via rural, não vê placa de sinalização e conduz o veículo com velocidade superior a 60 km/h. A ação está correta?",
    correta: "Errado. Em estrada não pavimentada a máxima é 60 km/h, reduzir ainda mais se houver poeira, buracos, animais ou pessoas.",
    incorretas: ["Certo, porque não tem fiscalização.", "Certo, se não tiver curva.", "Certo, se for de dia."],
    comentario: "Art. 61, §1º inciso II, alínea 'c' do CTB. Deve reduzir por menor aderência dos pneus em vias não pavimentadas."
  },
  {
    id: 10, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Em um cruzamento com semáforo apagado, o que fazer?",
    correta: "Reduzir a velocidade e utilizar a regra da direita.",
    incorretas: ["Avançar normalmente.", "Parar apenas se quiser.", "Acelerar para passar antes."],
    comentario: "Com semáforo apagado, deve-se aplicar as normas gerais de preferência."
  },
  {
    id: 11, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Faixa de pedestre elevada serve para:",
    correta: "Forçar redução de velocidade e dar prioridade segura ao pedestre.",
    incorretas: ["Enfeitar a rua sem função prática.", "Servir de estacionamento temporário.", "Facilitar ultrapassagens."],
    comentario: "Dispositivo físico de acalmamento de tráfego."
  },
  {
    id: 12, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "A presença de uma faixa de pedestres exige do motorista:",
    correta: "Parar e dar preferência ao pedestre.",
    incorretas: ["Acelerar para liberar logo a via.", "Tocar buzina para o pedestre correr.", "Virar o volante sobre a faixa."],
    comentario: "Prioridade máxima ao pedestre."
  },
  {
    id: 13, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Faixa exclusiva de ônibus (no horário válido), o motorista de carro:",
    correta: "Não pode usar a faixa, só cruzar para conversão onde permitido.",
    incorretas: ["Pode usar para adiantar a viagem.", "Pode estacionar 'rapidinho'.", "Pode trafegar à noite sempre."],
    comentario: "Exclusividade melhora o transporte coletivo e a segurança."
  },
  {
    id: 14, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Motociclista em semáforo deve parar:",
    correta: "No bolsão de motos, se existir, ou atrás da faixa de pedestres.",
    incorretas: ["No meio dos carros.", "Depois da faixa de pedestres, já na esquina.", "Em cima da faixa de pedestres."],
    comentario: "O bolsão é espaço seguro; caso não exista, respeita-se a faixa."
  },
  {
    id: 15, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Como os veículos são identificados formalmente?",
    correta: "São identificados por meio de placas externas dianteiras e traseiras, com letras e números.",
    incorretas: ["Com cores que o proprietário escolhe.", "Com enfeites ou adesivos colocados pelo condutor.", "O condutor coloca cada roda de uma cor."],
    comentario: "A identificação de veículos por placas está prevista no art. 115 do CTB."
  },
  {
    id: 16, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Por que o motociclista deve sinalizar antes de virar para direita ou para a esquerda?",
    correta: "Para avisar aos outros a sua intenção e evitar colisões.",
    incorretas: ["Só por educação.", "Para evitar multa apenas.", "Para chamar atenção."],
    comentario: "A sinalização é um ato de segurança, não apenas obrigação."
  },
  {
    id: 17, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Quais veículos têm apenas placa traseira?",
    correta: "Motocicletas e motonetas.",
    incorretas: ["Todos os carros de passeio.", "Somente ônibus.", "Apenas caminhões."],
    comentario: "De acordo com o art. 115, § 6º do CTB."
  },
  {
    id: 18, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Qual é a função das faixas da esquerda em uma via de várias faixas?",
    correta: "Servem para ultrapassagem e para veículos mais rápidos.",
    incorretas: ["Para caminhões e ônibus.", "Para veículos lentos.", "Para estacionar."],
    comentario: "Isso mantém o fluxo seguro e organizado."
  },
  {
    id: 19, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Quando há obras na via e sinalização provisória para acesso a imóveis, o condutor deve:",
    correta: "Seguir as orientações dos agentes ou trabalhadores da obra.",
    incorretas: ["Forçar a passagem.", "Ignorar as barreiras.", "Fazer manobra pela contramão."],
    comentario: "A sinalização provisória garante segurança durante intervenções."
  },
  {
    id: 20, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Aproximação de rotatória sem placa de pare nem semáforo. O que fazer?",
    correta: "Reduzir, observar e dar passagem a quem já circula dentro.",
    incorretas: ["Entrar acelerando porque não tem placa.", "Parar dentro da rotatória para decidir a saída.", "Parar o veículo completamente."],
    comentario: "Preferência interna é a regra. Art. 29, inciso III, alínea b do CTB."
  },
  {
    id: 21, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Como se classifica uma pista urbana elevada, com acesso controlado, sem cruzamentos, com placas de 80 km/h?",
    correta: "Via de trânsito rápido.",
    incorretas: ["Via coletora.", "Via local.", "Estrada."],
    comentario: "A classificação de vias encontra-se no anexo do CTB."
  },
  {
    id: 22, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Você está em uma via coletora (40 km/h) e vê uma placa de 30 km/h. Qual conduta adotar?",
    correta: "Obedecer o limite de 30 km/h, pois sinalização específica prevalece.",
    incorretas: ["Manter 40 km/h da coletora.", "Seguir na velocidade que entender melhor.", "Ignorar porque é temporária."],
    comentario: "Placa vigente regula a via naquele trecho."
  },
  {
    id: 23, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Em certa rotatória há placas dando preferência a quem se aproxima. Qual é a regra que vale?",
    correta: "Vale a sinalização do local, pois essa prevalece.",
    incorretas: ["Vale a regra geral sempre.", "Vale quem buzina.", "Vale quem está mais rápido."],
    comentario: "Sinalização pode alterar a preferência local."
  },
  {
    id: 24, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Quando o semáforo passa para a cor amarela, o que um condutor consciente deve fazer?",
    correta: "Reduzir a velocidade e preparar-se para parar.",
    incorretas: ["Acelerar para aproveitar o sinal.", "Parar bruscamente no meio da via.", "Buzinar para os pedestres atravessarem rápido."],
    comentario: "A interpretação correta do sinal é uma ação cognitiva essencial."
  },
  {
    id: 25, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Qual a conduta a ser adotada quando ver uma escola e alunos na calçada?",
    correta: "Reduzir bem a velocidade e ficar atento a travessias.",
    incorretas: ["Seguir no limite da via sem reduzir.", "Buzinar para avisar.", "Acelerar para passar rápido."],
    comentario: "Devem ser respeitadas as sinalizações de trânsito e as áreas de segurança."
  },
  {
    id: 26, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "No contexto da sinalização horizontal de estacionamentos, o que a cor azul das vagas representa?",
    correta: "Vaga destinada a pessoas com deficiência.",
    incorretas: ["Vaga rotativa.", "Vaga para idosos.", "Vaga para carga e descarga."],
    comentario: "O símbolo azul identifica vagas PCD, complementado pelo símbolo internacional de acesso."
  },
  {
    id: 27, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Um motorista vê uma placa de curva perigosa. O que deve fazer?",
    correta: "Reduzir a velocidade e manter controle do veículo.",
    incorretas: ["Frear bruscamente no meio da curva.", "Acelerar para sair logo.", "Ignorar a sinalização."],
    comentario: "A Direção Defensiva exige redução de velocidade antes da curva para manter a estabilidade."
  },
  {
    id: 28, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Um motorista, dirigindo em excesso de velocidade, vê uma placa de curva perigosa e continua na mesma velocidade. Qual o risco?",
    correta: "Perder o controle e causar um sinistro.",
    incorretas: ["Melhorar o tempo de viagem.", "Reduzir o consumo de combustível.", "Evitar filas."],
    comentario: "A força centrífuga pode jogar o veículo para a contramão ou para fora da pista."
  },
  {
    id: 29, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Carlos estaciona seu veículo de passeio em uma vaga com a placa 'Exceto Carga e Descarga – 30 min'. Ele pode permanecer ali?",
    correta: "Não, pois a vaga é exclusiva para veículos de carga por até 30 minutos.",
    incorretas: ["Sim, se não houver caminhões.", "Sim, por menos de 10 minutos.", "Sim, desde que com pisca-alerta ligado."],
    comentario: "Art. 181, inciso XVII do CTB: estacionar em desacordo com as condições regulamentadas é infração grave."
  },
  {
    id: 30, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Uma placa de proibição está acompanhada de outra com o texto 'Exceto veículos de emergência'. O que isso significa?",
    correta: "A restrição não se aplica a veículos de emergência, como ambulâncias, em serviço.",
    incorretas: ["Todos os veículos estão liberados.", "Somente ônibus podem passar.", "É uma placa de advertência."],
    comentario: "A placa adicional atua como painel complementar, estabelecendo uma exceção à regra geral de proibição."
  },
  {
    id: 31, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Cláudia está de moto e vê uma placa de proibição de trânsito de veículos automotores. Ela pode seguir?",
    correta: "Não, pois motocicletas também são veículos automotores.",
    incorretas: ["Sim, pois vale apenas para carros.", "Sim, se estiver em baixa velocidade.", "Apenas se for moradora da rua."],
    comentario: "A proibição se aplica a todos os veículos automotores, incluindo motocicletas, motonetas e triciclos."
  },
  {
    id: 32, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Em curvas indicadas por placa, por que é importante olhar para o ponto de saída da curva?",
    correta: "Para orientar o traçado da direção e manter a trajetória estável.",
    incorretas: ["Para observar o retrovisor direito.", "Para reduzir o consumo de combustível.", "Para verificar o velocímetro."],
    comentario: "Antecipar o olhar ajuda a guiar o veículo com suavidade e segurança."
  },
  {
    id: 33, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "O formato circular com borda vermelha da placa indica:",
    correta: "Uma proibição expressa ao condutor.",
    incorretas: ["Uma informação turística.", "Uma advertência temporária.", "Um serviço de utilidade pública."],
    comentario: "As placas circulares de fundo branco e borda vermelha pertencem à classe de regulamentação."
  },
  {
    id: 34, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "A placa com formato triangular invertido tem como função:",
    correta: "Facilitar o reconhecimento mesmo à distância e indicar atenção.",
    incorretas: ["Diferenciar as placas de informação turística.", "Servir apenas para fins estéticos.", "Indicar uma área de estacionamento."],
    comentario: "O triângulo invertido é símbolo internacional de advertência e cortesia no trânsito."
  },
  {
    id: 35, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "A placa 'PARE' (R-1) exige que o motorista:",
    correta: "Faça parada total e só siga após garantir segurança.",
    incorretas: ["Diminua a marcha e buzine antes de cruzar.", "Avance se tiver prioridade.", "Pare apenas se houver pedestres."],
    comentario: "Parar completamente é uma obrigação legal, mesmo se o cruzamento parecer livre."
  },
  {
    id: 36, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "A placa 'Sentido Proibido' serve para:",
    correta: "Indicar que a entrada de veículos naquela via ou faixa é proibida, pois o tráfego flui no sentido contrário.",
    incorretas: ["Avisar sobre obras na pista.", "Indicar estacionamento regulamentado.", "Mostrar a existência de pedágio."],
    comentario: "É usada para manter a ordem de fluxo e evitar entrada em vias de sentido único no sentido contrário."
  },
  {
    id: 37, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "A principal diferença entre a placa 'Dê a Preferência' e a placa 'PARE' é que:",
    correta: "Na placa 'Dê a Preferência' o condutor só para se houver necessidade; na placa 'PARE' a parada é obrigatória.",
    incorretas: ["Ambas obrigam parada total.", "A 'Dê a Preferência' é usada em rodovias e a 'PARE' apenas em cidades.", "A 'Dê a Preferência' indica via sem cruzamento."],
    comentario: "'Dê a Preferência' exige atenção e redução de velocidade; 'PARE' exige parada total."
  },
  {
    id: 38, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Ao aproximar-se de uma interseção sinalizada com 'Dê a Preferência', o condutor deve:",
    correta: "Reduzir a velocidade, observar o tráfego na via principal e só avançar se for seguro.",
    incorretas: ["Parar sobre a faixa de pedestres.", "Seguir direto, pois tem prioridade.", "Buzinar para indicar sua intenção de cruzar."],
    comentario: "Essa placa exige comportamento prudente e observação antes de atravessar, sem necessidade de parada total."
  },
  {
    id: 39, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Ao ver a placa 'Proibido Virar à Esquerda', o motorista deve:",
    correta: "Seguir em frente ou virar à direita, respeitando a proibição.",
    incorretas: ["Fazer a conversão à esquerda com cuidado.", "Parar o veículo no cruzamento.", "Reduzir a velocidade e virar rapidamente."],
    comentario: "Essa placa impede qualquer conversão à esquerda naquele ponto."
  },
  {
    id: 40, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Ao ver a placa com uma buzina cortada por uma faixa vermelha, o condutor deve entender que:",
    correta: "É proibido usar buzina ou qualquer sinal sonoro no local.",
    incorretas: ["Deve buzinar para avisar pedestres.", "Só pode buzinar durante o dia.", "O uso da buzina é obrigatório."],
    comentario: "A placa R-20 indica proibição de sons que possam causar incômodo ou perturbação."
  },
  {
    id: 41, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "João para o carro por alguns segundos em local com placa de 'Proibido Parar e Estacionar' para deixar um passageiro. Ele está correto?",
    correta: "Não, pois a placa proíbe qualquer parada, mesmo rápida.",
    incorretas: ["Sim, se o passageiro descer rápido.", "Sim, se mantiver o pisca-alerta ligado.", "Sim, se o motor permanecer ligado."],
    comentario: "Essa placa proíbe imobilizar o veículo por qualquer motivo, mesmo por tempo curto."
  },
  {
    id: 42, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Qual o significado da placa que indica o início de uma pista dividida (separação por canteiro)?",
    correta: "Alertar o motorista sobre o início de uma pista com separação física entre os sentidos.",
    incorretas: ["Informar que há pedágio adiante.", "Indicar pista escorregadia.", "Anunciar a presença de curvas perigosas."],
    comentario: "A placa orienta o condutor sobre mudança física na via, melhorando a organização do tráfego."
  },
  {
    id: 43, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "A forma octogonal da placa 'PARE' tem como objetivo:",
    correta: "Ser reconhecida facilmente.",
    incorretas: ["Indicar um tipo de serviço.", "Mostrar que é uma placa temporária.", "Reduzir o custo de fabricação."],
    comentario: "O formato octogonal é exclusivo da R-1 para garantir alta identificação visual em qualquer ângulo."
  },
  {
    id: 44, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O fundo vermelho e as letras brancas da placa 'PARE' significam:",
    correta: "Proibição e ordem obrigatória de parada total.",
    incorretas: ["Alerta de obras na via.", "Indicação de preferência.", "Orientação de trajeto alternativo."],
    comentario: "A cor vermelha nas placas de regulamentação indica proibição ou obrigação."
  },
  {
    id: 45, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Quando o condutor encontra a placa de 'Sentido Obrigatório para Frente', ele:",
    correta: "Deve seguir em frente, sem realizar conversões.",
    incorretas: ["Pode virar à direita.", "Deve parar imediatamente.", "Pode fazer retorno."],
    comentario: "A placa indica a única direção permitida naquele ponto da via."
  },
  {
    id: 46, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que indica a placa de 'Circulação Exclusiva de Bicicletas'?",
    correta: "Circulação exclusiva de bicicletas.",
    incorretas: ["Proibição de circulação de bicicletas.", "Faixa compartilhada entre carros e bicicletas.", "Proibição de pedestres."],
    comentario: "A placa R-34 garante o uso exclusivo da via ou faixa aos ciclistas."
  },
  {
    id: 47, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que indica a placa de 'Via com Duplo Sentido de Circulação'?",
    correta: "Que a via passa a ter duplo sentido de circulação.",
    incorretas: ["Que há mão única à direita.", "Que o sentido é obrigatório para frente.", "Que a via é exclusiva para ônibus."],
    comentario: "As duas setas em direções opostas representam tráfego nos dois sentidos."
  },
  {
    id: 48, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que indica a placa de 'Via com Pista Dividida' (início)?",
    correta: "Que a via passará a ter duas pistas separadas por canteiro central.",
    incorretas: ["Que a via terá apenas uma faixa estreita.", "Que há obras no local.", "Que o trânsito será interrompido."],
    comentario: "A placa adverte o motorista sobre o início de uma pista com separação física entre os sentidos."
  },
  {
    id: 49, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que indica a placa de 'Proibido Circular (Motocicletas, Motonetas e Ciclomotores)'?",
    correta: "Que é proibida a circulação de motocicletas, motonetas e ciclomotores.",
    incorretas: ["Que é obrigatória a circulação de motocicletas.", "Que é permitida a circulação de bicicletas.", "Que é exclusivo para caminhões."],
    comentario: "Essa placa restringe completamente a entrada e circulação de veículos motorizados de duas rodas."
  },
  {
    id: 50, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que indica a placa de 'Cruzamento com Linha Férrea com Cancela'?",
    correta: "Que existe cruzamento com linha férrea à frente, protegido por cancelas.",
    incorretas: ["Que há um pedágio na via.", "Que a pista está bloqueada por obras.", "Que o trânsito é exclusivo para trens."],
    comentario: "A placa alerta para cruzamento ferroviário onde há cancelas automáticas ou manuais."
  },
  {
    id: 51, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que a placa de 'Via sem Saída' indica ao condutor?",
    correta: "Que a via termina adiante e não possui saída para outra rua.",
    incorretas: ["Que há um cruzamento logo à frente.", "Que o trânsito é de mão dupla.", "Que existe um pedágio adiante."],
    comentario: "A placa alerta o motorista de que a via termina; deve ser observada antes de entrar na rua."
  },
  {
    id: 52, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que indica a placa de 'Semáforo à Frente'?",
    correta: "Que há um semáforo à frente.",
    incorretas: ["Que a via é preferencial.", "Que há uma lombada dupla.", "Que é permitido ultrapassar."],
    comentario: "A placa alerta que o condutor se aproxima de um cruzamento com controle de semáforo."
  },
  {
    id: 53, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que indica a placa de 'Lombada ou Saliência'?",
    correta: "Que há uma lombada ou saliência na pista à frente.",
    incorretas: ["Que há um buraco na via.", "Que o trânsito está livre.", "Que há pedágio."],
    comentario: "A placa alerta o motorista sobre a presença de uma elevação na pista."
  },
  {
    id: 54, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que o condutor deve fazer ao ver placa de aviso de lombada?",
    correta: "Reduzir a velocidade para passar com segurança sobre a lombada.",
    incorretas: ["Acelerar para não sentir o impacto.", "Frear bruscamente em cima da lombada.", "Buzinar para avisar os pedestres."],
    comentario: "A passagem deve ser feita em baixa velocidade, de forma suave e contínua."
  },
  {
    id: 55, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que o motorista deve fazer ao ver placa de aviso de presença de animais na via?",
    correta: "Reduzir a velocidade e ficar atento a possíveis animais na via.",
    incorretas: ["Usar buzina para afastar os animais.", "Continuar na mesma velocidade.", "Desviar para o acostamento."],
    comentario: "Animais podem cruzar de repente; a velocidade reduzida aumenta o tempo de reação."
  },
  {
    id: 56, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "O que significa a placa de 'Proibido o Trânsito de Pedestres'?",
    correta: "É proibida a circulação de pedestres.",
    incorretas: ["É permitido o trânsito de pedestres.", "É área de travessia de pedestres.", "É passagem obrigatória para pedestres."],
    comentario: "A faixa vermelha sobre o símbolo do pedestre indica proibição de circulação."
  },
  {
    id: 57, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Rogério passa por um hospital e vê a placa de proibição de buzina. O que ele deve fazer?",
    correta: "Evitar qualquer uso de buzina, para não causar ruído desnecessário.",
    incorretas: ["Buzinar brevemente para alertar pedestres.", "Aumentar o volume do som.", "Acelerar para sair rápido da área."],
    comentario: "O uso de buzina é proibido em áreas sensíveis, como hospitais e escolas."
  },
  {
    id: 58, modulo: "Placas, Cores e Caminhos", dificuldade: "Fácil",
    pergunta: "Paula dirige à noite e passa por um bairro residencial com placa de proibição de buzina. Qual é a conduta correta?",
    correta: "Evitar buzinar, inclusive para cumprimentos.",
    incorretas: ["Usar buzina curta para se anunciar.", "Tocar a buzina em intervalos.", "Reduzir o som, mas buzinar se quiser."],
    comentario: "O ruído noturno é ainda mais perturbador e deve ser evitado."
  },
  {
    id: 59, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Beatriz estaciona rapidamente com o pisca-alerta ligado em local com placa de 'Proibido Estacionar'. Essa ação é permitida?",
    correta: "Não, pois o pisca-alerta não autoriza desrespeitar a proibição.",
    incorretas: ["Sim, se o tempo for inferior a 5 minutos.", "Sim, desde que permaneça dentro do carro.", "Sim, se não houver fiscalização."],
    comentario: "A sinalização deve ser obedecida independentemente do tempo ou da presença de agentes."
  },
  {
    id: 60, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Em pista molhada, qual é a conduta segura ao encontrar placa de curva acentuada?",
    correta: "Reduzir mais a velocidade e evitar movimentos bruscos no volante.",
    incorretas: ["Manter a velocidade e frear com força no meio da curva.", "Ligar o pisca-alerta e parar.", "Utilizar apenas o freio de mão."],
    comentario: "A aderência diminui e a curva torna-se mais perigosa em piso molhado."
  },
  {
    id: 61, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Ao entrar em uma curva com excesso de velocidade, o veículo tende a:",
    correta: "Seguir reto.",
    incorretas: ["Fazer a curva com mais facilidade.", "Reduzir automaticamente a tração.", "Girar sobre o próprio eixo."],
    comentario: "A força centrífuga empurra o veículo para fora da curva."
  },
  {
    id: 62, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "O que acontece se o condutor circular na rotatória no sentido contrário ao indicado pela sinalização?",
    correta: "Comete infração grave e põe em risco os demais usuários.",
    incorretas: ["Apenas recebe advertência verbal.", "É permitido em horários de pouco movimento.", "Nenhuma consequência."],
    comentario: "Circular no sentido contrário da via é infração grave, conforme art. 186, inciso I, do CTB."
  },
  {
    id: 63, modulo: "Placas, Cores e Caminhos", dificuldade: "Difícil",
    pergunta: "Ao ver a placa de limite de velocidade '60 km/h', o condutor deve entender que:",
    correta: "Essa é a velocidade máxima permitida para aquele trecho da via.",
    incorretas: ["É a velocidade obrigatória.", "É apenas uma recomendação.", "É a velocidade mínima."],
    comentario: "A placa R-19 fixa o limite máximo permitido, não a velocidade obrigatória."
  },
  {
    id: 64, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Em qual situação a velocidade deve ser reduzida mesmo abaixo da indicada na placa de limite?",
    correta: "Sob chuva, neblina, buracos ou presença de pedestres.",
    incorretas: ["Quando o veículo está novo.", "Apenas à noite.", "Quando não há radares."],
    comentario: "A velocidade deve sempre ser compatível com as condições da via e da visibilidade."
  },
  {
    id: 65, modulo: "Placas, Cores e Caminhos", dificuldade: "Intermediário",
    pergunta: "Por que as placas de limite de velocidade podem ter diferentes valores em um mesmo trajeto?",
    correta: "Porque o limite é ajustado conforme o tipo de via, tráfego e entorno.",
    incorretas: ["Porque são colocadas aleatoriamente.", "Porque indicam o limite mínimo.", "Porque servem apenas de orientação."],
    comentario: "As condições locais determinam o limite adequado de velocidade."
  },

  // MÓDULO 2 - Velocidade e Limites
  {
    id: 66, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "Qual o limite de velocidade em vias urbanas com múltiplas faixas e acesso controlado?",
    correta: "90 km/h.",
    incorretas: ["60 km/h.", "80 km/h.", "110 km/h."],
    comentario: "Vias arteriais urbanas com múltiplas faixas e acesso controlado têm limite de 90 km/h conforme o CTB."
  },
  {
    id: 67, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "Qual o limite de velocidade máxima em rodovias federais para automóveis?",
    correta: "110 km/h.",
    incorretas: ["80 km/h.", "100 km/h.", "120 km/h."],
    comentario: "Em rodovias de pista dupla o limite para automóveis é 110 km/h, conforme CTB Art. 61."
  },
  {
    id: 68, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "O limite de velocidade em vias urbanas de trânsito rápido é:",
    correta: "80 km/h.",
    incorretas: ["60 km/h.", "100 km/h.", "40 km/h."],
    comentario: "O Art. 61 do CTB estabelece 80 km/h para vias de trânsito rápido urbano."
  },
  {
    id: 69, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "Em vias urbanas do tipo arterial, o limite máximo de velocidade é:",
    correta: "60 km/h.",
    incorretas: ["40 km/h.", "80 km/h.", "100 km/h."],
    comentario: "Vias arteriais urbanas têm limite de 60 km/h quando não há sinalização específica."
  },
  {
    id: 70, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "Em vias urbanas coletoras, sem sinalização específica, o limite de velocidade é:",
    correta: "40 km/h.",
    incorretas: ["60 km/h.", "80 km/h.", "30 km/h."],
    comentario: "Vias coletoras urbanas têm limite padrão de 40 km/h conforme CTB."
  },
  {
    id: 71, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "Em vias urbanas locais, o limite de velocidade é:",
    correta: "30 km/h.",
    incorretas: ["40 km/h.", "20 km/h.", "60 km/h."],
    comentario: "Vias locais urbanas têm limite de 30 km/h conforme o CTB."
  },
  {
    id: 72, modulo: "Velocidade e Limites", dificuldade: "Intermediário",
    pergunta: "Em rodovias de pista simples, o limite de velocidade para automóveis é:",
    correta: "100 km/h.",
    incorretas: ["80 km/h.", "110 km/h.", "120 km/h."],
    comentario: "Em rodovias de pista simples o limite para automóveis é 100 km/h, conforme CTB Art. 61."
  },
  {
    id: 73, modulo: "Velocidade e Limites", dificuldade: "Intermediário",
    pergunta: "Qual a velocidade máxima para caminhões em rodovias de pista dupla?",
    correta: "90 km/h.",
    incorretas: ["110 km/h.", "80 km/h.", "100 km/h."],
    comentario: "Veículos de carga têm limite menor do que automóveis em rodovias."
  },
  {
    id: 74, modulo: "Velocidade e Limites", dificuldade: "Intermediário",
    pergunta: "Um veículo trafega 20% acima do limite de velocidade. Que tipo de infração comete?",
    correta: "Gravíssima.",
    incorretas: ["Grave.", "Média.", "Leve."],
    comentario: "Exceder o limite em mais de 20% é infração gravíssima conforme o CTB Art. 218."
  },
  {
    id: 75, modulo: "Velocidade e Limites", dificuldade: "Intermediário",
    pergunta: "Qual a penalidade para quem trafega entre 20% e 50% acima do limite de velocidade?",
    correta: "Infração gravíssima com multa e suspensão da CNH.",
    incorretas: ["Apenas multa leve.", "Infração média sem suspensão.", "Advertência verbal."],
    comentario: "O CTB prevê penalidades progressivas para excesso de velocidade."
  },
  {
    id: 76, modulo: "Velocidade e Limites", dificuldade: "Difícil",
    pergunta: "Um condutor trafega a 130 km/h em rodovia com limite de 110 km/h. Qual percentual acima do limite e qual é a infração?",
    correta: "18% acima, infração gravíssima.",
    incorretas: ["18% acima, infração grave.", "20% acima, infração média.", "15% acima, infração leve."],
    comentario: "Velocidade acima de 20% do limite é gravíssima. Aqui: (130-110)/110 ≈ 18%, que é infração gravíssima."
  },
  {
    id: 77, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "O que deve fazer o condutor ao se aproximar de um radar de velocidade?",
    correta: "Manter a velocidade dentro do limite permitido.",
    incorretas: ["Reduzir somente perto do radar e depois acelerar.", "Ignorar o radar se estiver com pressa.", "Parar o veículo antes do radar."],
    comentario: "O condutor deve sempre respeitar os limites, independentemente da presença de radares."
  },
  {
    id: 78, modulo: "Velocidade e Limites", dificuldade: "Intermediário",
    pergunta: "Em condições de neblina densa, como deve ser a velocidade do veículo?",
    correta: "Muito abaixo do limite legal, adaptada às condições de visibilidade.",
    incorretas: ["No limite máximo permitido.", "20 km/h acima do normal para sair da neblina.", "Mantida igual, mas com pisca-alerta ligado."],
    comentario: "Em neblina, a visibilidade reduzida exige velocidade muito menor que o limite legal."
  },
  {
    id: 79, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "A velocidade máxima em estradas não pavimentadas é:",
    correta: "60 km/h.",
    incorretas: ["80 km/h.", "40 km/h.", "100 km/h."],
    comentario: "Estradas não pavimentadas (de terra) têm limite de 60 km/h, podendo ser menos em condições adversas."
  },
  {
    id: 80, modulo: "Velocidade e Limites", dificuldade: "Fácil",
    pergunta: "Qual o limite de velocidade para motocicletas em rodovias de pista simples?",
    correta: "100 km/h.",
    incorretas: ["80 km/h.", "120 km/h.", "60 km/h."],
    comentario: "Motocicletas seguem os mesmos limites que automóveis em rodovias de pista simples."
  },

  // MÓDULO 3 - Ultrapassagem e Manobras
  {
    id: 81, modulo: "Ultrapassagem e Manobras", dificuldade: "Fácil",
    pergunta: "Onde é proibido realizar ultrapassagem?",
    correta: "Em faixas contínuas, curvas, topos de morro e cruzamentos.",
    incorretas: ["Apenas em zonas escolares.", "Somente à noite.", "Em vias de pista simples."],
    comentario: "Ultrapassagem é proibida em locais de visibilidade reduzida e risco elevado."
  },
  {
    id: 82, modulo: "Ultrapassagem e Manobras", dificuldade: "Intermediário",
    pergunta: "Para realizar uma ultrapassagem segura, o condutor deve:",
    correta: "Certificar-se de ter espaço suficiente, sinalizar, verificar os retrovisores e a faixa oposta.",
    incorretas: ["Acelerar bruscamente e entrar na faixa oposta.", "Buzinar e entrar na contramão.", "Esperar o carro da frente acelerar para ultrapassar."],
    comentario: "A ultrapassagem exige verificação completa do ambiente antes da manobra."
  },
  {
    id: 83, modulo: "Ultrapassagem e Manobras", dificuldade: "Intermediário",
    pergunta: "É permitido ultrapassar pelo lado direito?",
    correta: "Apenas em situações específicas, como quando o veículo à frente vai virar à esquerda.",
    incorretas: ["Sim, sempre que houver espaço.", "Não, nunca é permitido ultrapassar pela direita.", "Sim, mas somente em rodovias."],
    comentario: "A ultrapassagem pela direita é exceção, não regra, e deve ocorrer em situações específicas do CTB."
  },
  {
    id: 84, modulo: "Ultrapassagem e Manobras", dificuldade: "Fácil",
    pergunta: "O que indica a faixa contínua amarela na pista?",
    correta: "Proibição de ultrapassagem nos dois sentidos.",
    incorretas: ["Área de estacionamento.", "Apenas redução de velocidade.", "Faixa exclusiva de pedestres."],
    comentario: "Faixa contínua amarela proíbe cruzar para o lado oposto da pista."
  },
  {
    id: 85, modulo: "Ultrapassagem e Manobras", dificuldade: "Fácil",
    pergunta: "A faixa tracejada na pista indica:",
    correta: "Que a ultrapassagem é permitida quando houver visibilidade e segurança.",
    incorretas: ["Proibição absoluta de ultrapassagem.", "Local de parada obrigatória.", "Área de pedestres."],
    comentario: "Faixa tracejada permite cruzar para ultrapassagem quando as condições são seguras."
  },
  {
    id: 86, modulo: "Ultrapassagem e Manobras", dificuldade: "Intermediário",
    pergunta: "Ao retornar para a faixa após ultrapassagem, o que o condutor deve fazer?",
    correta: "Certificar-se de ter espaço seguro, sinalizar e retornar gradualmente.",
    incorretas: ["Retornar bruscamente para economizar tempo.", "Acelerar e entrar sem sinalizar.", "Esperar o veículo ultrapassado reduzir."],
    comentario: "A volta para a faixa deve ser sinalizada e gradual, garantindo segurança."
  },
  {
    id: 87, modulo: "Ultrapassagem e Manobras", dificuldade: "Difícil",
    pergunta: "Em rodovia de pista simples, em topo de morro, um condutor tenta ultrapassar. Qual o risco?",
    correta: "Colisão frontal com veículo vindo no sentido oposto, com visibilidade zero.",
    incorretas: ["Apenas multa de trânsito.", "Risco mínimo se for rápido.", "Problema apenas para o veículo ultrapassado."],
    comentario: "Em topos de morro a visibilidade é zero para veículos em sentido contrário. O risco é fatal."
  },
  {
    id: 88, modulo: "Ultrapassagem e Manobras", dificuldade: "Fácil",
    pergunta: "A manobra de retorno é permitida:",
    correta: "Somente nos locais sinalizados e onde não houver proibição.",
    incorretas: ["Em qualquer lugar da via.", "Apenas em rodovias.", "Sempre que a via estiver vazia."],
    comentario: "Retorno só é permitido onde sinalizado ou onde não há proibição expressa."
  },
  {
    id: 89, modulo: "Ultrapassagem e Manobras", dificuldade: "Intermediário",
    pergunta: "Ao fazer conversão à esquerda, o condutor deve:",
    correta: "Sinalizar com antecedência, verificar o espelho e dar preferência a pedestres e veículos do sentido contrário.",
    incorretas: ["Entrar rapidamente sem sinalizar.", "Parar no meio da via e aguardar.", "Buzinar e cruzar."],
    comentario: "A conversão exige sinalização prévia e atenção a todos os usuários da via."
  },
  {
    id: 90, modulo: "Ultrapassagem e Manobras", dificuldade: "Fácil",
    pergunta: "O que é 'ponto cego' em um veículo?",
    correta: "Área ao redor do veículo que não é visível nos espelhos retrovisores.",
    incorretas: ["Ponto de velocidade máxima.", "Local de queima de faróis.", "Área de frenagem de emergência."],
    comentario: "O ponto cego é a área lateral do veículo não coberta pelos retrovisores."
  },

  // MÓDULO 4 - Distância de Segurança
  {
    id: 91, modulo: "Distância de Segurança", dificuldade: "Fácil",
    pergunta: "Qual é a distância mínima recomendada entre veículos em movimento?",
    correta: "Distância suficiente para frear com segurança em caso de parada brusca do veículo à frente.",
    incorretas: ["Exatamente 5 metros.", "Apenas 1 metro.", "Distância igual ao comprimento do veículo."],
    comentario: "A distância de segurança depende da velocidade, condições da pista e do freio."
  },
  {
    id: 92, modulo: "Distância de Segurança", dificuldade: "Intermediário",
    pergunta: "Em alta velocidade, a distância de segurança deve:",
    correta: "Aumentar proporcionalmente à velocidade.",
    incorretas: ["Diminuir para manter o fluxo.", "Permanecer igual a qualquer velocidade.", "Ser desconsiderada em pistas secas."],
    comentario: "Quanto maior a velocidade, maior a distância necessária para parar com segurança."
  },
  {
    id: 93, modulo: "Distância de Segurança", dificuldade: "Fácil",
    pergunta: "Em pista molhada, a distância de segurança deve:",
    correta: "Ser maior que em pista seca, pois a frenagem é menos eficiente.",
    incorretas: ["Ser igual à de pista seca.", "Ser menor para reduzir o aquaplanagem.", "Ser ignorada pois o carro tem ABS."],
    comentario: "A aderência reduzida em piso molhado aumenta a distância de frenagem."
  },
  {
    id: 94, modulo: "Distância de Segurança", dificuldade: "Intermediário",
    pergunta: "Aquaplanagem ocorre quando:",
    correta: "Uma camada de água se forma entre o pneu e o asfalto, fazendo o veículo perder aderência.",
    incorretas: ["O freio falha por superaquecimento.", "O veículo derrrapa em curva.", "A suspensão falha em pista irregular."],
    comentario: "Aquaplanagem é a perda de contato do pneu com o asfalto devido à lâmina d'água."
  },
  {
    id: 95, modulo: "Distância de Segurança", dificuldade: "Fácil",
    pergunta: "O que fazer ao perceber que o veículo está em aquaplanagem?",
    correta: "Manter a direção reta, tirar o pé do acelerador gradualmente e não frear bruscamente.",
    incorretas: ["Frear com força imediatamente.", "Acelerar para sair da poça.", "Virar o volante para a direita."],
    comentario: "Frenagem brusca em aquaplanagem pode fazer o veículo girar descontroladamente."
  },
  {
    id: 96, modulo: "Distância de Segurança", dificuldade: "Intermediário",
    pergunta: "A distância de segurança entre veículos é afetada por:",
    correta: "Velocidade, condições do piso, estado dos freios e visibilidade.",
    incorretas: ["Apenas pelo tipo de veículo.", "Somente pela velocidade.", "Apenas pelas condições climáticas."],
    comentario: "Múltiplos fatores influenciam a distância de segurança necessária."
  },

  // MÓDULO 5 - Estacionamento
  {
    id: 97, modulo: "Estacionamento", dificuldade: "Fácil",
    pergunta: "É proibido estacionar nos seguintes locais, EXCETO:",
    correta: "Em vaga sinalizada com placa de estacionamento permitido.",
    incorretas: ["Sobre calçadas.", "Em faixas de pedestres.", "Em frente a hidrantes."],
    comentario: "Estacionamento só é permitido em locais autorizados pela sinalização."
  },
  {
    id: 98, modulo: "Estacionamento", dificuldade: "Fácil",
    pergunta: "Estacionar em frente a hidrante é:",
    correta: "Proibido e constitui infração grave.",
    incorretas: ["Permitido por até 30 minutos.", "Apenas uma recomendação.", "Permitido com o carro desligado."],
    comentario: "Hidrantes devem estar sempre acessíveis para o Corpo de Bombeiros em emergências."
  },
  {
    id: 99, modulo: "Estacionamento", dificuldade: "Fácil",
    pergunta: "É proibido estacionar sobre a faixa de pedestres porque:",
    correta: "Obstrui a passagem dos pedestres e impede a visibilidade de quem vai atravessar.",
    incorretas: ["A faixa é decorativa e pode ser usada.", "Apenas se houver pedestres.", "Somente se a faixa for elevada."],
    comentario: "A faixa de pedestres deve estar livre para garantir a segurança e mobilidade dos pedestres."
  },
  {
    id: 100, modulo: "Estacionamento", dificuldade: "Intermediário",
    pergunta: "Qual a diferença entre parada e estacionamento?",
    correta: "Parada é imobilização breve para embarque/desembarque; estacionamento é imobilização prolongada.",
    incorretas: ["São a mesma coisa.", "Parada é somente para pedestres.", "Estacionamento é apenas em locais pagos."],
    comentario: "O CTB diferencia parada (breve, com condutor presente) de estacionamento (prolongado)."
  },
  {
    id: 101, modulo: "Estacionamento", dificuldade: "Fácil",
    pergunta: "Vaga de estacionamento para pessoas com deficiência pode ser usada por:",
    correta: "Apenas veículos com credencial de pessoa com deficiência física.",
    incorretas: ["Qualquer pessoa se a vaga estiver livre.", "Idosos acima de 60 anos sem credencial.", "Qualquer pessoa por até 5 minutos."],
    comentario: "As vagas PCD são exclusivas para credenciados, sob pena de infração gravíssima."
  },
  {
    id: 102, modulo: "Estacionamento", dificuldade: "Fácil",
    pergunta: "Estacionar em acesso de garagem alheia é:",
    correta: "Proibido, constitui infração de trânsito.",
    incorretas: ["Permitido por até 10 minutos.", "Apenas cortesia, sem punição.", "Permitido fora do horário comercial."],
    comentario: "Bloquear acesso a garagens impede o morador de entrar ou sair."
  },
  {
    id: 103, modulo: "Estacionamento", dificuldade: "Intermediário",
    pergunta: "Quando o veículo é estacionado em aclive (subida), as rodas dianteiras devem ser viradas:",
    correta: "Para a calçada (para a direita, no Brasil).",
    incorretas: ["Para o centro da via.", "Em linha reta.", "Para a esquerda."],
    comentario: "Em aclive, virar as rodas para a calçada impede o veículo de rolar para a via se o freio falhar."
  },
  {
    id: 104, modulo: "Estacionamento", dificuldade: "Intermediário",
    pergunta: "Quando o veículo é estacionado em declive (descida), as rodas dianteiras devem ser viradas:",
    correta: "Para a esquerda (afastadas da calçada).",
    incorretas: ["Para a calçada (direita).", "Em linha reta.", "Para o centro da via."],
    comentario: "Em declive, virar as rodas para esquerda faz o veículo 'travar' no meio-fio se rolar."
  },

  // MÓDULO 6 - Bebida, Drogas e Trânsito
  {
    id: 105, modulo: "Bebida e Drogas no Trânsito", dificuldade: "Fácil",
    pergunta: "Qual é a quantidade de álcool no sangue tolerada para condutores no Brasil?",
    correta: "Zero. A lei é de tolerância zero para álcool.",
    incorretas: ["0,6 decigramas por litro de sangue.", "1 decigramas por litro de sangue.", "0,2 decigramas por litro de sangue."],
    comentario: "A Lei Seca estabelece tolerância zero para álcool no sangue de condutores."
  },
  {
    id: 106, modulo: "Bebida e Drogas no Trânsito", dificuldade: "Fácil",
    pergunta: "Quais são as penalidades para quem dirige embriagado?",
    correta: "Multa, suspensão da CNH, retenção do veículo e possível prisão.",
    incorretas: ["Apenas advertência verbal.", "Somente multa administrativa.", "Apenas suspensão da CNH por 1 mês."],
    comentario: "Dirigir embriagado é crime de trânsito, com penas severas previstas no CTB e Código Penal."
  },
  {
    id: 107, modulo: "Bebida e Drogas no Trânsito", dificuldade: "Intermediário",
    pergunta: "O que é o teste do bafômetro e quando pode ser exigido?",
    correta: "Aparelho que mede o teor de álcool no ar expirado; pode ser exigido por agente de trânsito.",
    incorretas: ["Teste de reflexos motores, só em acidentes.", "Exame de sangue obrigatório em todos os condutores.", "Teste visual de olhos, aplicado em blitz."],
    comentario: "O bafômetro é o principal instrumento de fiscalização da Lei Seca em blitze."
  },
  {
    id: 108, modulo: "Bebida e Drogas no Trânsito", dificuldade: "Intermediário",
    pergunta: "Se o condutor se recusar a fazer o teste do bafômetro, o que acontece?",
    correta: "A recusa é equiparada ao resultado positivo e sujeita às mesmas penalidades.",
    incorretas: ["É liberado sem punição.", "Recebe apenas multa leve.", "Só pode ser punido com exame de sangue."],
    comentario: "A Lei Seca equipara a recusa ao resultado positivo no teste."
  },
  {
    id: 109, modulo: "Bebida e Drogas no Trânsito", dificuldade: "Fácil",
    pergunta: "O álcool afeta a direção porque:",
    correta: "Reduz os reflexos, a concentração, o campo visual e altera a percepção de risco.",
    incorretas: ["Melhora a concentração a baixas doses.", "Só afeta quando combinado com medicamentos.", "Não afeta condutores experientes."],
    comentario: "O álcool compromete várias funções cognitivas e motoras essenciais para dirigir."
  },
  {
    id: 110, modulo: "Bebida e Drogas no Trânsito", dificuldade: "Intermediário",
    pergunta: "Qual o crime cometido por quem causa morte dirigindo embriagado?",
    correta: "Homicídio culposo com agravante (dirigir embriagado), podendo chegar ao dolo eventual.",
    incorretas: ["Apenas infração administrativa.", "Lesão corporal culposa.", "Contravenção penal."],
    comentario: "Há jurisprudência que enquadra como homicídio doloso (dolo eventual) quem assume o risco de matar."
  },

  // MÓDULO 7 - Cinto de Segurança e EPI
  {
    id: 111, modulo: "Cinto e Segurança", dificuldade: "Fácil",
    pergunta: "O cinto de segurança é obrigatório para:",
    correta: "Todos os ocupantes do veículo, incluindo passageiros no banco traseiro.",
    incorretas: ["Apenas o motorista.", "Apenas os passageiros do banco da frente.", "Apenas crianças."],
    comentario: "O uso do cinto é obrigatório para todos os ocupantes, conforme o CTB."
  },
  {
    id: 112, modulo: "Cinto e Segurança", dificuldade: "Fácil",
    pergunta: "Transportar criança sem cadeirinha adequada é:",
    correta: "Infração gravíssima, com multa e retenção do veículo.",
    incorretas: ["Infração leve.", "Apenas recomendação.", "Infração média com advertência."],
    comentario: "Crianças devem ser transportadas em dispositivos de retenção adequados à sua faixa etária."
  },
  {
    id: 113, modulo: "Cinto e Segurança", dificuldade: "Intermediário",
    pergunta: "Em qual posição as crianças menores de 10 anos devem ser transportadas?",
    correta: "No banco traseiro, em cadeirinha ou assento de elevação adequado à idade e peso.",
    incorretas: ["No banco da frente com o airbag ativado.", "No colo do passageiro do banco traseiro.", "Em qualquer banco, sem restrições."],
    comentario: "Menores de 10 anos devem ser no banco traseiro com dispositivo de retenção adequado."
  },
  {
    id: 114, modulo: "Cinto e Segurança", dificuldade: "Fácil",
    pergunta: "O uso do capacete para motociclistas é:",
    correta: "Obrigatório para o condutor e passageiro.",
    incorretas: ["Opcional para o condutor experiente.", "Obrigatório apenas em rodovias.", "Recomendado mas não obrigatório."],
    comentario: "O capacete é item de segurança obrigatório para todos que andam de motocicleta."
  },
  {
    id: 115, modulo: "Cinto e Segurança", dificuldade: "Fácil",
    pergunta: "O airbag funciona como complemento a:",
    correta: "O cinto de segurança, não o substitui.",
    incorretas: ["O freio ABS.", "O sistema de direção assistida.", "O freio de mão."],
    comentario: "O airbag é eficaz apenas quando o ocupante usa o cinto de segurança."
  },
  {
    id: 116, modulo: "Cinto e Segurança", dificuldade: "Intermediário",
    pergunta: "Um passageiro sem cinto se machuca em freio brusco. A responsabilidade é:",
    correta: "Do condutor, que é responsável por exigir o uso do cinto de todos os ocupantes.",
    incorretas: ["Apenas do próprio passageiro.", "Do fabricante do veículo.", "Não há responsabilidade legal."],
    comentario: "O condutor é responsável pelo uso do cinto por todos os ocupantes."
  },

  // MÓDULO 8 - Fadiga e Sono
  {
    id: 117, modulo: "Fadiga e Sono", dificuldade: "Fácil",
    pergunta: "Qual a principal causa de acidentes em rodovias no período noturno?",
    correta: "Sono e fadiga do condutor.",
    incorretas: ["Excesso de iluminação.", "Velocidade muito baixa.", "Excesso de veículos na via."],
    comentario: "Sono e fadiga comprometem gravemente a atenção e os reflexos do condutor."
  },
  {
    id: 118, modulo: "Fadiga e Sono", dificuldade: "Fácil",
    pergunta: "O que fazer ao sentir sono durante a direção?",
    correta: "Parar o veículo em local seguro e descansar antes de prosseguir.",
    incorretas: ["Abrir o vidro e ouvir música alta.", "Tomar café e continuar.", "Dirigir mais devagar."],
    comentario: "Parar e descansar é a única forma segura de combater o sono ao volante."
  },
  {
    id: 119, modulo: "Fadiga e Sono", dificuldade: "Intermediário",
    pergunta: "Quais são os sinais de fadiga ao dirigir?",
    correta: "Bocejo frequente, dificuldade de concentrar, visão turva e reação mais lenta.",
    incorretas: ["Aumento da energia e atenção.", "Melhora na percepção de distância.", "Pulsação acelerada e sudorese."],
    comentario: "A fadiga deteriora progressivamente as funções motoras e cognitivas do condutor."
  },
  {
    id: 120, modulo: "Fadiga e Sono", dificuldade: "Intermediário",
    pergunta: "A cada quantas horas de direção contínua o condutor de veículo de carga deve fazer pausa?",
    correta: "A cada 4 horas, com pausa mínima de 30 minutos.",
    incorretas: ["A cada 8 horas.", "A cada 2 horas.", "A cada 6 horas."],
    comentario: "A legislação de transporte de carga exige pausas regulares para segurança."
  },

  // MÓDULO 9 - Primeiros Socorros
  {
    id: 121, modulo: "Primeiros Socorros", dificuldade: "Fácil",
    pergunta: "Ao se deparar com um acidente de trânsito, a primeira atitude é:",
    correta: "Sinalizar o local, chamar socorro e não mover as vítimas desnecessariamente.",
    incorretas: ["Mover todas as vítimas para fora dos veículos.", "Fotografar o acidente antes de qualquer coisa.", "Deixar o local para não se envolver."],
    comentario: "A sinalização protege outros motoristas e as vítimas; o socorro especializado deve ser chamado."
  },
  {
    id: 122, modulo: "Primeiros Socorros", dificuldade: "Fácil",
    pergunta: "Quando NÃO se deve mover uma vítima de acidente?",
    correta: "Quando houver suspeita de lesão na coluna cervical ou dorsal.",
    incorretas: ["Quando a vítima está consciente.", "Quando o veículo está parado.", "Quando a vítima pede para ser movida."],
    comentario: "Mover vítima com suspeita de lesão cervical pode causar paralisia permanente."
  },
  {
    id: 123, modulo: "Primeiros Socorros", dificuldade: "Intermediário",
    pergunta: "O que fazer se uma vítima de acidente está inconsciente, mas respirando?",
    correta: "Coloca-la na posição lateral de segurança e aguardar o socorro.",
    incorretas: ["Dar água para ela beber.", "Sacudi-la para acordar.", "Aplicar massagem cardíaca imediatamente."],
    comentario: "A posição lateral de segurança evita asfixia por vômito em vítimas inconscientes."
  },
  {
    id: 124, modulo: "Primeiros Socorros", dificuldade: "Intermediário",
    pergunta: "Quando está indicada a massagem cardíaca (RCP)?",
    correta: "Quando a vítima não apresenta pulso e não respira.",
    incorretas: ["Sempre que a vítima estiver inconsciente.", "Quando a vítima está com dor no peito.", "Quando a vítima está sangrando."],
    comentario: "RCP é indicada para vítimas sem sinais vitais (parada cardiorrespiratória)."
  },
  {
    id: 125, modulo: "Primeiros Socorros", dificuldade: "Fácil",
    pergunta: "Em caso de acidente com vítima, qual número deve ser acionado?",
    correta: "192 (SAMU) ou 193 (Bombeiros) ou 190 (Polícia).",
    incorretas: ["Apenas 197.", "Somente 0800.", "Qualquer número da prefeitura."],
    comentario: "SAMU (192), Bombeiros (193) e Polícia (190) são os serviços de emergência."
  },

  // MÓDULO 10 - Meio Ambiente e Cidadania
  {
    id: 126, modulo: "Meio Ambiente e Cidadania", dificuldade: "Fácil",
    pergunta: "Jogar lixo pela janela do veículo é:",
    correta: "Infração de trânsito e ato contra o meio ambiente.",
    incorretas: ["Apenas questão de educação.", "Permitido em rodovias.", "Sem consequência legal."],
    comentario: "Jogar lixo em via pública é infração de trânsito e crime ambiental."
  },
  {
    id: 127, modulo: "Meio Ambiente e Cidadania", dificuldade: "Intermediário",
    pergunta: "O que o condutor deve fazer com o veículo que emite fumaça excessiva?",
    correta: "Levar ao mecânico para regulagem; emissão excessiva é infração de trânsito.",
    incorretas: ["Continuar usando normalmente.", "Usar apenas em estradas.", "Adicionar aditivo ao combustível."],
    comentario: "Veículos com emissão acima do permitido cometem infração e causam danos ao meio ambiente."
  },
  {
    id: 128, modulo: "Meio Ambiente e Cidadania", dificuldade: "Fácil",
    pergunta: "O uso de buzina é permitido:",
    correta: "Para advertência de risco iminente.",
    incorretas: ["A qualquer momento, como forma de saudação.", "Para expressar impaciência no trânsito.", "Sempre que o semáforo fechar."],
    comentario: "A buzina deve ser usada exclusivamente para sinalização de emergência ou advertência."
  },
  {
    id: 129, modulo: "Meio Ambiente e Cidadania", dificuldade: "Fácil",
    pergunta: "O condutor que para o veículo em fila dupla:",
    correta: "Comete infração e prejudica o trânsito dos demais.",
    incorretas: ["Age corretamente se for rápido.", "É tolerado em horários de pico.", "Não tem consequência se usar pisca-alerta."],
    comentario: "Parada em fila dupla obstrui o trânsito e é infração de trânsito."
  },
  {
    id: 130, modulo: "Meio Ambiente e Cidadania", dificuldade: "Intermediário",
    pergunta: "Qual a penalidade para quem trafegar com o veículo com poluição sonora excessiva (escapamento aberto)?",
    correta: "Infração de trânsito com multa e possível apreensão do veículo.",
    incorretas: ["Apenas advertência verbal.", "Nenhuma penalidade legal.", "Somente em zonas residenciais."],
    comentario: "Escapamento modificado aumenta o ruído e é infração prevista no CTB."
  },

  // MÓDULO 11 - Habilitação e Documentação
  {
    id: 131, modulo: "Habilitação e Documentação", dificuldade: "Fácil",
    pergunta: "Qual o documento que habilita o condutor a dirigir?",
    correta: "Carteira Nacional de Habilitação (CNH).",
    incorretas: ["RG ou CPF.", "Certidão de nascimento.", "Comprovante de residência."],
    comentario: "A CNH é o documento que comprova a habilitação para conduzir veículos."
  },
  {
    id: 132, modulo: "Habilitação e Documentação", dificuldade: "Fácil",
    pergunta: "Qual a idade mínima para tirar a CNH no Brasil?",
    correta: "18 anos.",
    incorretas: ["16 anos.", "21 anos.", "17 anos."],
    comentario: "A idade mínima para habilitação no Brasil é de 18 anos conforme o CTB."
  },
  {
    id: 133, modulo: "Habilitação e Documentação", dificuldade: "Fácil",
    pergunta: "A Permissão Para Dirigir (PPD) tem validade de:",
    correta: "1 ano.",
    incorretas: ["2 anos.", "6 meses.", "3 anos."],
    comentario: "A PPD é emitida por 1 ano; após esse período, o condutor deve renovar para CNH definitiva."
  },
  {
    id: 134, modulo: "Habilitação e Documentação", dificuldade: "Intermediário",
    pergunta: "A categoria 'B' da CNH autoriza conduzir:",
    correta: "Veículos de passeio com PBT até 3.500 kg e capacidade para até 8 passageiros.",
    incorretas: ["Apenas veículos de duas rodas.", "Ônibus e caminhões.", "Apenas tratores agrícolas."],
    comentario: "A categoria B é a mais comum, habilitando para carros de passeio e utilitários leves."
  },
  {
    id: 135, modulo: "Habilitação e Documentação", dificuldade: "Intermediário",
    pergunta: "A categoria 'A' da CNH autoriza conduzir:",
    correta: "Motocicletas, motonetas e similares.",
    incorretas: ["Apenas automóveis.", "Caminhões e ônibus.", "Todos os veículos."],
    comentario: "A categoria A é específica para veículos de duas rodas."
  },
  {
    id: 136, modulo: "Habilitação e Documentação", dificuldade: "Fácil",
    pergunta: "Dirigir sem habilitação é:",
    correta: "Infração gravíssima com retenção do veículo e responsabilização criminal.",
    incorretas: ["Apenas infração leve.", "Permitido para menores com responsável.", "Tolerado em trajetos curtos."],
    comentario: "Dirigir sem CNH é infração gravíssima e pode configurar crime de trânsito."
  },
  {
    id: 137, modulo: "Habilitação e Documentação", dificuldade: "Fácil",
    pergunta: "O CRLV (Certificado de Registro e Licenciamento do Veículo) deve estar:",
    correta: "No veículo ou em posse do condutor durante a circulação.",
    incorretas: ["Guardado em casa.", "Apenas com o proprietário do imóvel.", "Arquivado na Secretaria de Trânsito."],
    comentario: "O CRLV é exigido em blitze e fiscalizações de trânsito."
  },
  {
    id: 138, modulo: "Habilitação e Documentação", dificuldade: "Intermediário",
    pergunta: "Um condutor com CNH vencida há menos de 30 dias pode dirigir?",
    correta: "Sim, dentro do período de 30 dias de carência previsto no CTB.",
    incorretas: ["Não, a CNH vencida é proibição imediata.", "Somente em vias urbanas.", "Somente com documentos extras."],
    comentario: "O CTB prevê carência de 30 dias após o vencimento da CNH."
  },

  // MÓDULO 12 - Pontuação na CNH
  {
    id: 139, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Quantos pontos acumulados na CNH levam à suspensão da habilitação?",
    correta: "20 pontos em 12 meses.",
    incorretas: ["10 pontos.", "30 pontos.", "15 pontos."],
    comentario: "A suspensão ocorre ao atingir 20 pontos em 12 meses (condutores sem infração gravíssima)."
  },
  {
    id: 140, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Quantos pontos valem as infrações gravíssimas?",
    correta: "7 pontos.",
    incorretas: ["5 pontos.", "3 pontos.", "10 pontos."],
    comentario: "Infrações gravíssimas valem 7 pontos na CNH, as mais severas do sistema."
  },
  {
    id: 141, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Quantos pontos valem as infrações graves?",
    correta: "5 pontos.",
    incorretas: ["7 pontos.", "3 pontos.", "10 pontos."],
    comentario: "Infrações graves valem 5 pontos na CNH."
  },
  {
    id: 142, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Quantos pontos valem as infrações médias?",
    correta: "4 pontos.",
    incorretas: ["5 pontos.", "3 pontos.", "2 pontos."],
    comentario: "Infrações médias valem 4 pontos na CNH."
  },
  {
    id: 143, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Quantos pontos valem as infrações leves?",
    correta: "3 pontos.",
    incorretas: ["4 pontos.", "1 ponto.", "2 pontos."],
    comentario: "Infrações leves valem 3 pontos na CNH."
  },
  {
    id: 144, modulo: "Pontuação na CNH", dificuldade: "Intermediário",
    pergunta: "Condutor com 2 infrações gravíssimas no período de 12 meses, quantos pontos acumula?",
    correta: "14 pontos.",
    incorretas: ["10 pontos.", "20 pontos.", "7 pontos."],
    comentario: "2 x 7 = 14 pontos."
  },
  {
    id: 145, modulo: "Pontuação na CNH", dificuldade: "Intermediário",
    pergunta: "Ao acumular 20 pontos em 12 meses, o condutor sofre:",
    correta: "Suspensão do direito de dirigir.",
    incorretas: ["Cancelamento definitivo da CNH.", "Apenas multa elevada.", "Advertência por escrito."],
    comentario: "20 pontos em 12 meses leva à suspensão, não ao cancelamento."
  },
  {
    id: 146, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Avançar o sinal vermelho é infração:",
    correta: "Gravíssima, com 7 pontos e multa elevada.",
    incorretas: ["Leve, apenas advertência.", "Grave, com 5 pontos.", "Média, com 4 pontos."],
    comentario: "Avançar sinal vermelho é infração gravíssima conforme o CTB."
  },
  {
    id: 147, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Não usar o cinto de segurança é infração:",
    correta: "Grave, com 5 pontos.",
    incorretas: ["Leve, com 3 pontos.", "Gravíssima, com 7 pontos.", "Média, com 4 pontos."],
    comentario: "Não usar cinto é infração grave, 5 pontos na CNH."
  },
  {
    id: 148, modulo: "Pontuação na CNH", dificuldade: "Fácil",
    pergunta: "Usar celular ao volante é infração:",
    correta: "Gravíssima, com 7 pontos.",
    incorretas: ["Leve.", "Grave.", "Média."],
    comentario: "Usar celular ao volante é infração gravíssima, uma das mais perigosas."
  },

  // MÓDULO 13 - Tipo de Via e Sinalização
  {
    id: 149, modulo: "Tipos de Via e Sinalização", dificuldade: "Intermediário",
    pergunta: "Qual é a diferença entre via urbana e rodovia?",
    correta: "Via urbana está em área urbana; rodovia é via rural interurbana.",
    incorretas: ["Via urbana tem mais faixas.", "Rodovia tem semáforos.", "Não há diferença legal."],
    comentario: "A classificação depende da localização (urbana ou rural) e das características da via."
  },
  {
    id: 150, modulo: "Tipos de Via e Sinalização", dificuldade: "Fácil",
    pergunta: "O que é acostamento?",
    correta: "Faixa lateral da pista principal, destinada a paradas de emergência.",
    incorretas: ["Faixa de ultrapassagem.", "Área de pedestre.", "Segunda faixa de rolamento."],
    comentario: "Acostamento é área de apoio para paradas de emergência, não para circulação normal."
  },
  {
    id: 151, modulo: "Tipos de Via e Sinalização", dificuldade: "Fácil",
    pergunta: "O acostamento deve ser usado por veículos em movimento?",
    correta: "Não, é para paradas de emergência e manutenção.",
    incorretas: ["Sim, para ultrapassagens.", "Sim, em congestionamentos.", "Sim, para veículos lentos."],
    comentario: "Trafegar no acostamento é infração de trânsito."
  },
  {
    id: 152, modulo: "Tipos de Via e Sinalização", dificuldade: "Fácil",
    pergunta: "O que significa a faixa amarela contínua na pista?",
    correta: "Separação de sentidos contrários, com proibição de ultrapassagem.",
    incorretas: ["Área de estacionamento.", "Faixa de ônibus.", "Área de pedestres."],
    comentario: "Faixa amarela contínua proíbe cruzar para o sentido oposto."
  },
  {
    id: 153, modulo: "Tipos de Via e Sinalização", dificuldade: "Fácil",
    pergunta: "O que significa a faixa branca na via urbana?",
    correta: "Demarcação de faixas de rolamento no mesmo sentido.",
    incorretas: ["Proibição de ultrapassagem.", "Área de pedestres.", "Faixa de acostamento."],
    comentario: "Faixas brancas demarcam faixas de tráfego no mesmo sentido de circulação."
  },
  {
    id: 154, modulo: "Tipos de Via e Sinalização", dificuldade: "Intermediário",
    pergunta: "Em qual ordem hierárquica a sinalização deve ser obedecida?",
    correta: "1º Agente de trânsito, 2º Sinalização semafórica, 3º Sinalização vertical, 4º Sinalização horizontal.",
    incorretas: ["Sinalização horizontal prevalece.", "Semáforo prevalece sobre o agente.", "Horizontal sobre vertical."],
    comentario: "O Art. 89 do CTB estabelece hierarquia: agente > semáforo > vertical > horizontal."
  },
  {
    id: 155, modulo: "Tipos de Via e Sinalização", dificuldade: "Fácil",
    pergunta: "Para que serve a sinalização vertical?",
    correta: "Indicar regulamentações, advertências e informações aos condutores por meio de placas.",
    incorretas: ["Indicar apenas obras.", "Demarcar faixas de rolamento.", "Controlar o fluxo por semáforos."],
    comentario: "Sinalização vertical são as placas instaladas ao longo das vias."
  },

  // MÓDULO 14 - Direção Defensiva
  {
    id: 156, modulo: "Direção Defensiva", dificuldade: "Fácil",
    pergunta: "O que é direção defensiva?",
    correta: "Técnica de condução que busca evitar acidentes mesmo sendo vítima de erros alheios.",
    incorretas: ["Dirigir em alta velocidade para evitar engarrafamentos.", "Forma de dirigir agressivamente para intimidar.", "Modo de condução apenas para profissionais."],
    comentario: "Direção defensiva é antecipar riscos e tomar decisões seguras constantemente."
  },
  {
    id: 157, modulo: "Direção Defensiva", dificuldade: "Fácil",
    pergunta: "Quais são os princípios da direção defensiva?",
    correta: "Conhecimento, atenção, previsão e habilidade.",
    incorretas: ["Velocidade, potência, reflexo e força.", "Agilidade, audácia, pressa e controle.", "Experiência, intuição, sorte e julgamento."],
    comentario: "Os 4 pilares da direção defensiva são: conhecimento, atenção, previsão e habilidade."
  },
  {
    id: 158, modulo: "Direção Defensiva", dificuldade: "Intermediário",
    pergunta: "O que significa 'previsão' no contexto da direção defensiva?",
    correta: "Antecipar possíveis situações de risco e agir antes que se tornem perigosas.",
    incorretas: ["Prever o tempo meteorológico.", "Calcular o tempo de viagem.", "Adivinhar o comportamento de outros."],
    comentario: "Previsão é a capacidade de identificar riscos antes que se concretizem."
  },
  {
    id: 159, modulo: "Direção Defensiva", dificuldade: "Fácil",
    pergunta: "O uso do celular ao volante prejudica a direção porque:",
    correta: "Distrai a atenção visual, manual e cognitiva do condutor.",
    incorretas: ["Apenas causa lentidão nas reações.", "Só é perigoso em alta velocidade.", "Não afeta condutores experientes."],
    comentario: "O celular causa distração tripla: visual, manual e cognitiva, elevando muito o risco."
  },
  {
    id: 160, modulo: "Direção Defensiva", dificuldade: "Intermediário",
    pergunta: "Como deve ser o comportamento do condutor em relação aos ciclistas?",
    correta: "Dar espaço lateral de pelo menos 1,5 metro ao ultrapassar e respeitar a preferência deles.",
    incorretas: ["Buzinar para avisá-los.", "Ultrapassar rapidamente pela direita.", "Ignorar, pois ciclistas devem usar ciclovias."],
    comentario: "Ciclistas são vulneráveis e merecem atenção especial dos condutores de veículos motorizados."
  },
  {
    id: 161, modulo: "Direção Defensiva", dificuldade: "Fácil",
    pergunta: "Por que se deve manter os retrovisores bem regulados?",
    correta: "Para reduzir o ponto cego e ter visão completa do entorno do veículo.",
    incorretas: ["Para decoração do veículo.", "Para verificar a carga no porta-malas.", "Apenas para estacionar."],
    comentario: "Retrovisores bem regulados são essenciais para visibilidade completa ao redor do veículo."
  },
  {
    id: 162, modulo: "Direção Defensiva", dificuldade: "Intermediário",
    pergunta: "O que é 'fadiga de decisão' no trânsito?",
    correta: "Estado de esgotamento mental que reduz a capacidade de tomar boas decisões ao volante.",
    incorretas: ["Cansaço físico dos braços ao dirigir.", "Desgaste dos pneus.", "Superaquecimento do motor."],
    comentario: "Longas viagens ou trânsito intenso podem esgotar a capacidade de decisão."
  },
  {
    id: 163, modulo: "Direção Defensiva", dificuldade: "Fácil",
    pergunta: "Em situações de emergência (pane no veículo em rodovia), o condutor deve:",
    correta: "Acender o pisca-alerta, encostar no acostamento e colocar o triângulo de segurança.",
    incorretas: ["Parar no meio da pista e ligar para pedir socorro.", "Sair do veículo no meio da rodovia.", "Tentar consertar o veículo na faixa de rolamento."],
    comentario: "O triângulo deve ser colocado a 30m (urbano) ou 200m (rodovia) antes do veículo parado."
  },
  {
    id: 164, modulo: "Direção Defensiva", dificuldade: "Fácil",
    pergunta: "Qual a distância mínima que o triângulo de segurança deve ser colocado em rodovias?",
    correta: "100 metros atrás do veículo parado.",
    incorretas: ["10 metros.", "50 metros.", "200 metros."],
    comentario: "Em rodovias o triângulo deve ser colocado a pelo menos 100 metros do veículo parado."
  },

  // MÓDULO 15 - Manutenção do Veículo
  {
    id: 165, modulo: "Manutenção do Veículo", dificuldade: "Fácil",
    pergunta: "Com que frequência deve-se verificar a calibragem dos pneus?",
    correta: "Mensalmente ou antes de longas viagens.",
    incorretas: ["Apenas quando o pneu furar.", "A cada 3 anos.", "Somente na revisão anual."],
    comentario: "Pneus descalibrados afetam a dirigibilidade, o consumo e a segurança."
  },
  {
    id: 166, modulo: "Manutenção do Veículo", dificuldade: "Fácil",
    pergunta: "Pneu careca (sem sulcos) oferece risco porque:",
    correta: "Reduz drasticamente a aderência, especialmente em piso molhado.",
    incorretas: ["Aumenta o consumo de combustível apenas.", "Danifica o motor.", "Afeta apenas o freio de mão."],
    comentario: "Os sulcos dos pneus escoam a água e mantêm aderência; sem eles o risco de aquaplanagem é alto."
  },
  {
    id: 167, modulo: "Manutenção do Veículo", dificuldade: "Intermediário",
    pergunta: "O nível do óleo do motor deve ser verificado:",
    correta: "Regularmente, com o motor frio e o veículo em superfície plana.",
    incorretas: ["Apenas durante a revisão anual.", "Com o motor quente.", "Somente em longas viagens."],
    comentario: "Verificação regular de óleo previne danos ao motor por falta de lubrificação."
  },
  {
    id: 168, modulo: "Manutenção do Veículo", dificuldade: "Fácil",
    pergunta: "O freio com desgaste excessivo (riscando ou rangendo) deve ser:",
    correta: "Verificado e substituído imediatamente por mecânico.",
    incorretas: ["Ignorado se o carro ainda freia.", "Usado com mais cuidado.", "Tratado com lubrificante."],
    comentario: "Freios com desgaste são risco de vida; devem ser substituídos imediatamente."
  },
  {
    id: 169, modulo: "Manutenção do Veículo", dificuldade: "Fácil",
    pergunta: "O extintor de incêndio veicular deve ser verificado:",
    correta: "Regularmente, garantindo prazo de validade e carga adequada.",
    incorretas: ["Somente após ser usado.", "Nunca, vem lacrado de fábrica.", "Uma vez por ano."],
    comentario: "O extintor vencido ou descarregado é inútil em emergência e pode resultar em multa."
  },
  {
    id: 170, modulo: "Manutenção do Veículo", dificuldade: "Fácil",
    pergunta: "Qual a importância de manter os faróis em bom estado?",
    correta: "Garantir visibilidade noturna e ser visto pelos outros condutores.",
    incorretas: ["Apenas para decoração do veículo.", "Para economizar bateria.", "Não influencia na segurança."],
    comentario: "Faróis defeituosos comprometem a visibilidade e a sinalização do veículo."
  },

  // MÓDULO 16 - Situações Especiais
  {
    id: 171, modulo: "Situações Especiais", dificuldade: "Fácil",
    pergunta: "Ao ouvir a sirene de veículo de emergência (ambulância, polícia, bombeiro), o condutor deve:",
    correta: "Dar passagem, encostando à direita e parando se necessário.",
    incorretas: ["Acelerar para abrir caminho.", "Continuar normalmente.", "Buzinar para afastar outros veículos."],
    comentario: "Veículos de emergência têm prioridade absoluta de passagem."
  },
  {
    id: 172, modulo: "Situações Especiais", dificuldade: "Intermediário",
    pergunta: "Ao trafegar em neblina densa, deve-se usar:",
    correta: "Farol baixo e luz de neblina (se houver), nunca farol alto.",
    incorretas: ["Farol alto para ver mais longe.", "Apenas pisca-alerta.", "Nenhuma luz, para não ofuscar."],
    comentario: "Farol alto na neblina reflete a luz e piora a visibilidade. Use farol baixo e luz de neblina."
  },
  {
    id: 173, modulo: "Situações Especiais", dificuldade: "Fácil",
    pergunta: "Ao se aproximar de passagem de nível (cruzamento com trilhos), o condutor deve:",
    correta: "Reduzir a velocidade, parar e verificar se há trem se aproximando.",
    incorretas: ["Acelerar para passar rápido.", "Apenas reduzir a velocidade.", "Ignorar se não houver cancela."],
    comentario: "Passagens de nível são locais de alto risco; parada e verificação são obrigatórias."
  },
  {
    id: 174, modulo: "Situações Especiais", dificuldade: "Intermediário",
    pergunta: "Em caso de pneu furado em alta velocidade, o condutor deve:",
    correta: "Manter firme o volante, soltar o acelerador gradualmente e não frear bruscamente.",
    incorretas: ["Frear com força imediatamente.", "Virar bruscamente para o acostamento.", "Acelerar para estabilizar o veículo."],
    comentario: "Frenagem brusca com pneu furado pode fazer o veículo girar descontroladamente."
  },
  {
    id: 175, modulo: "Situações Especiais", dificuldade: "Fácil",
    pergunta: "Ao trafegar em período noturno em área urbana, deve-se usar:",
    correta: "Farol baixo.",
    incorretas: ["Farol alto sempre.", "Apenas luzes de posição.", "Sem necessidade de farol em área iluminada."],
    comentario: "Farol baixo é padrão urbano; farol alto ofusca outros condutores."
  },
  {
    id: 176, modulo: "Situações Especiais", dificuldade: "Intermediário",
    pergunta: "Em estradas rurais à noite, fora de áreas urbanas, deve-se usar:",
    correta: "Farol alto, mudando para baixo ao cruzar com outro veículo.",
    incorretas: ["Farol baixo sempre.", "Apenas piscas.", "Sem luz, para não ofuscar animais."],
    comentario: "O farol alto melhora a visibilidade em estradas escuras, mas deve ser reduzido ao cruzar veículos."
  },
  {
    id: 177, modulo: "Situações Especiais", dificuldade: "Difícil",
    pergunta: "O que é frenagem com ABS e como funciona?",
    correta: "Sistema que impede o travamento das rodas, mantendo a direção durante frenagem de emergência.",
    incorretas: ["Sistema de aceleração automática.", "Freio de estacionamento eletrônico.", "Sistema de suspensão adaptativa."],
    comentario: "O ABS (Anti-lock Braking System) pulsa o freio automaticamente para evitar travamento."
  },
  {
    id: 178, modulo: "Situações Especiais", dificuldade: "Fácil",
    pergunta: "O que fazer em caso de falha no freio em uma descida?",
    correta: "Usar o freio de motor (reduzir as marchas), o freio de mão com cuidado e buscar saída de emergência.",
    incorretas: ["Acelerar para ganhar controle.", "Desligar o motor.", "Abrir a porta para criar resistência."],
    comentario: "Freio motor e freio de mão são alternativas; saídas de emergência existem em trechos de serra."
  },
  {
    id: 179, modulo: "Situações Especiais", dificuldade: "Intermediário",
    pergunta: "Em caso de incêndio no motor do veículo, o condutor deve:",
    correta: "Parar com segurança, desligar o motor, sair do veículo e usar o extintor se seguro.",
    incorretas: ["Abrir o capô imediatamente.", "Continuar dirigindo até o posto.", "Jogar água no motor."],
    comentario: "Abrir o capô pode oxigenar o fogo. Sair do veículo e usar extintor são as prioridades."
  },
  {
    id: 180, modulo: "Situações Especiais", dificuldade: "Fácil",
    pergunta: "O que é 'derrapagem' e como evitá-la?",
    correta: "Perda de aderência das rodas; evita-se com velocidade adequada e movimentos suaves no volante.",
    incorretas: ["Falha no motor; evita-se com revisão.", "Vibração no volante; evita-se balanceando as rodas.", "Superaquecimento dos freios; evita-se com freios novos."],
    comentario: "Derrapagem é perda de tração; ocorre em curvas rápidas, piso molhado ou frenagem brusca."
  },

  // MÓDULO 17 - Pedestres e Ciclistas
  {
    id: 181, modulo: "Pedestres e Ciclistas", dificuldade: "Fácil",
    pergunta: "O pedestre tem preferência de passagem em relação ao veículo:",
    correta: "Nas faixas de pedestres e quando já iniciou a travessia.",
    incorretas: ["Em qualquer ponto da via.", "Apenas em semáforos.", "Somente quando o sinal estiver verde para pedestres."],
    comentario: "O pedestre tem prioridade na faixa e quando já começou a travessia."
  },
  {
    id: 182, modulo: "Pedestres e Ciclistas", dificuldade: "Intermediário",
    pergunta: "A ciclovia difere da ciclofaixa porque:",
    correta: "Ciclovia é estrutura física separada do trânsito; ciclofaixa é demarcação na via.",
    incorretas: ["Ciclovia é só para competições.", "Ciclofaixa é para pedestres e ciclistas.", "São a mesma coisa com nomes diferentes."],
    comentario: "Ciclovia tem separação física; ciclofaixa é apenas marcada no asfalto."
  },
  {
    id: 183, modulo: "Pedestres e Ciclistas", dificuldade: "Fácil",
    pergunta: "Na ausência de ciclovia ou ciclofaixa, o ciclista deve circular:",
    correta: "Pelo bordo direito da pista, com cuidado e sinalização.",
    incorretas: ["Pela calçada.", "No centro da pista.", "Em qualquer faixa."],
    comentario: "Ciclistas devem usar o bordo direito quando não há infraestrutura específica."
  },
  {
    id: 184, modulo: "Pedestres e Ciclistas", dificuldade: "Intermediário",
    pergunta: "Qual a distância lateral mínima que um veículo deve manter ao ultrapassar um ciclista?",
    correta: "1,5 metro.",
    incorretas: ["0,5 metro.", "1 metro.", "2 metros."],
    comentario: "O CTB determina distância mínima de 1,5 metro ao ultrapassar ciclistas."
  },
  {
    id: 185, modulo: "Pedestres e Ciclistas", dificuldade: "Fácil",
    pergunta: "Ao chegar a uma faixa de pedestres, um pedestre está esperando para atravessar. O motorista deve:",
    correta: "Parar antes da faixa e dar passagem ao pedestre.",
    incorretas: ["Continuar se o sinal estiver verde.", "Reduzir mas não precisar parar.", "Buzinar para o pedestre esperar."],
    comentario: "O pedestre aguardando na faixa tem preferência e o motorista deve parar."
  },

  // MÓDULO 18 - Transporte de Cargas e Passageiros
  {
    id: 186, modulo: "Transporte de Cargas", dificuldade: "Fácil",
    pergunta: "Transportar passageiro na caçamba de caminhão é:",
    correta: "Proibido e constitui infração gravíssima.",
    incorretas: ["Permitido em curtas distâncias.", "Tolerado em zonas rurais.", "Permitido com cinto de segurança."],
    comentario: "Transporte de pessoas em caçamba é extremamente perigoso e proibido pelo CTB."
  },
  {
    id: 187, modulo: "Transporte de Cargas", dificuldade: "Intermediário",
    pergunta: "Carga que excede as dimensões do veículo deve ser:",
    correta: "Sinalizada com bandeira ou luz vermelha e com autorização especial.",
    incorretas: ["Transportada sem necessidade de sinalização.", "Dividida em vários veículos obrigatoriamente.", "Transportada apenas à noite."],
    comentario: "Cargas superdimensionadas exigem sinalização adequada e autorização do órgão de trânsito."
  },
  {
    id: 188, modulo: "Transporte de Cargas", dificuldade: "Fácil",
    pergunta: "Carga mal fixada em um veículo representa:",
    correta: "Risco de queda na via, acidentes graves e infração de trânsito.",
    incorretas: ["Apenas estética inadequada.", "Risco somente para o próprio veículo.", "Não há risco se for curta distância."],
    comentario: "Carga solta pode cair e causar acidentes fatais para outros usuários da via."
  },

  // MÓDULO 19 - Meio de Transporte e Mobilidade
  {
    id: 189, modulo: "Mobilidade Urbana", dificuldade: "Fácil",
    pergunta: "O rodízio de veículos nas grandes cidades serve para:",
    correta: "Reduzir o número de veículos circulando em determinados horários e áreas.",
    incorretas: ["Aumentar a arrecadação do município.", "Favorecer o transporte de carga.", "Beneficiar apenas veículos elétricos."],
    comentario: "O rodízio é política pública para reduzir congestionamentos."
  },
  {
    id: 190, modulo: "Mobilidade Urbana", dificuldade: "Intermediário",
    pergunta: "O que é 'interseção' no contexto do trânsito?",
    correta: "Ponto onde duas ou mais vias se cruzam ou convergem.",
    incorretas: ["Trecho com semáforo.", "Área de estacionamento.", "Faixa exclusiva de ônibus."],
    comentario: "Interseção é o cruzamento entre vias, um dos pontos de maior risco no trânsito."
  },

  // QUESTÕES EXTRAS - Legislação
  {
    id: 191, modulo: "Legislação de Trânsito", dificuldade: "Fácil",
    pergunta: "O CTB (Código de Trânsito Brasileiro) foi instituído pela Lei nº:",
    correta: "Lei nº 9.503/1997.",
    incorretas: ["Lei nº 8.069/1990.", "Lei nº 7.210/1984.", "Lei nº 10.406/2002."],
    comentario: "O CTB é a Lei nº 9.503, de 23 de setembro de 1997."
  },
  {
    id: 192, modulo: "Legislação de Trânsito", dificuldade: "Fácil",
    pergunta: "O DETRAN é responsável por:",
    correta: "Habilitação de condutores, registro de veículos e fiscalização em nível estadual.",
    incorretas: ["Apenas fiscalizar rodovias federais.", "Apenas emitir multas.", "Apenas construir estradas."],
    comentario: "O DETRAN (Departamento Estadual de Trânsito) cuida da habilitação, registro e fiscalização estadual."
  },
  {
    id: 193, modulo: "Legislação de Trânsito", dificuldade: "Intermediário",
    pergunta: "O DNIT é responsável por:",
    correta: "Infraestrutura, manutenção e operação de rodovias federais.",
    incorretas: ["Habilitação de condutores.", "Emissão de multas estaduais.", "Registro de veículos."],
    comentario: "O DNIT (Departamento Nacional de Infraestrutura de Transportes) cuida das rodovias federais."
  },
  {
    id: 194, modulo: "Legislação de Trânsito", dificuldade: "Fácil",
    pergunta: "Quem tem prioridade de passagem entre veículos e pedestres na faixa de pedestres?",
    correta: "O pedestre sempre tem prioridade na faixa.",
    incorretas: ["O veículo, pois é maior.", "Quem chegar primeiro.", "Depende do sinal."],
    comentario: "O pedestre na faixa sempre tem prioridade, é um direito fundamental de segurança."
  },
  {
    id: 195, modulo: "Legislação de Trânsito", dificuldade: "Intermediário",
    pergunta: "Qual é a penalidade para condutor que fugir do local do acidente sem prestar socorro?",
    correta: "Crime de omissão de socorro, com detenção e suspensão da CNH.",
    incorretas: ["Apenas multa administrativa.", "Advertência verbal.", "Sem penalidade se o dano for pequeno."],
    comentario: "Abandonar a vítima é crime tipificado no CTB e no Código Penal."
  },
  {
    id: 196, modulo: "Legislação de Trânsito", dificuldade: "Fácil",
    pergunta: "É obrigatório para o condutor ter no veículo:",
    correta: "CNH, CRLV, extintor de incêndio e triângulo de sinalização.",
    incorretas: ["Apenas CNH e seguro.", "Somente CNH.", "CRLV e extintor, mas não triângulo."],
    comentario: "CNH, CRLV, extintor e triângulo são documentos/equipamentos obrigatórios no veículo."
  },
  {
    id: 197, modulo: "Legislação de Trânsito", dificuldade: "Intermediário",
    pergunta: "Conduzir veículo com farol apagado durante a noite é:",
    correta: "Infração de trânsito, pois compromete a visibilidade e a segurança.",
    incorretas: ["Permitido em vias bem iluminadas.", "Apenas recomendação.", "Infração somente em rodovias."],
    comentario: "Faróis são obrigatórios à noite em qualquer via."
  },
  {
    id: 198, modulo: "Legislação de Trânsito", dificuldade: "Fácil",
    pergunta: "Em rodovias, o uso do farol baixo é obrigatório:",
    correta: "Durante o dia e à noite.",
    incorretas: ["Apenas à noite.", "Apenas em chuva.", "Apenas em túneis."],
    comentario: "O uso de farol baixo em rodovias é obrigatório durante todo o dia, não apenas à noite."
  },
  {
    id: 199, modulo: "Legislação de Trânsito", dificuldade: "Intermediário",
    pergunta: "Qual a velocidade mínima que pode ser mantida em faixa de ultrapassagem?",
    correta: "O condutor mais lento deve se deslocar para a faixa da direita.",
    incorretas: ["50 km/h em qualquer faixa.", "Pode manter qualquer velocidade.", "80 km/h na faixa da esquerda."],
    comentario: "A faixa da esquerda é para ultrapassagem; veículos lentos devem se manter à direita."
  },
  {
    id: 200, modulo: "Legislação de Trânsito", dificuldade: "Difícil",
    pergunta: "O que é 'perda de chance' no contexto de acidentes de trânsito?",
    correta: "Teoria jurídica que responsabiliza o agente que suprimiu a chance de sobrevivência ou recuperação da vítima.",
    incorretas: ["Velocidade perdida no acidente.", "Dano material ao veículo.", "Tempo perdido no engarrafamento."],
    comentario: "A teoria da perda de chance é usada para calcular indenizações em acidentes."
  },

  // MÓDULO 20 - Questões Práticas Extras
  {
    id: 201, modulo: "Situações Práticas", dificuldade: "Fácil",
    pergunta: "Em um cruzamento sinalizado com semáforo, o sinal verde indica:",
    correta: "Via livre para seguir, com atenção ao entorno.",
    incorretas: ["Passagem garantida sem necessidade de atenção.", "Autorização para ultrapassar na velocidade máxima.", "Prioridade absoluta sobre pedestres."],
    comentario: "Verde significa via livre, mas sempre com atenção — pedestres e outros veículos podem ainda estar no cruzamento."
  },
  {
    id: 202, modulo: "Situações Práticas", dificuldade: "Fácil",
    pergunta: "Quando o sinal está verde mas há pedestres ainda atravessando, o condutor deve:",
    correta: "Aguardar os pedestres concluírem a travessia antes de avançar.",
    incorretas: ["Avançar pois o sinal é verde.", "Buzinar para o pedestre apressar-se.", "Desviar pelos fundos da fila."],
    comentario: "Mesmo com sinal verde, o pedestre que está atravessando tem prioridade."
  },
  {
    id: 203, modulo: "Situações Práticas", dificuldade: "Intermediário",
    pergunta: "Qual o procedimento correto ao ser parado em uma blitz policial?",
    correta: "Encostar com segurança, apresentar documentos, ser cordial e aguardar orientações.",
    incorretas: ["Acelerar e tentar fugir.", "Recusar apresentar documentos.", "Sair do veículo rapidamente."],
    comentario: "Em blitz, deve-se cooperar com as autoridades e apresentar documentos solicitados."
  },
  {
    id: 204, modulo: "Situações Práticas", dificuldade: "Fácil",
    pergunta: "Ao dobrar uma esquina, o condutor deve verificar os retrovisores e a zona cega porque:",
    correta: "Podem haver pedestres, ciclistas ou motociclistas nessa área.",
    incorretas: ["É exigência apenas em curvas fechadas.", "Para verificar a velocidade.", "Para checar o nível de combustível."],
    comentario: "A zona cega em conversões é perigosa especialmente para ciclistas e pedestres."
  },
  {
    id: 205, modulo: "Situações Práticas", dificuldade: "Intermediário",
    pergunta: "Quando dois veículos chegam ao mesmo tempo em um cruzamento sem sinalização, quem tem prioridade?",
    correta: "O veículo da direita.",
    incorretas: ["O veículo mais pesado.", "O veículo que chegou primeiro.", "O veículo que buzinar primeiro."],
    comentario: "A regra da direita vale quando não há outra sinalização ou hierarquia especial."
  },
  {
    id: 206, modulo: "Situações Práticas", dificuldade: "Intermediário",
    pergunta: "Em que situação o condutor pode usar o acostamento em rodovias?",
    correta: "Apenas para paradas de emergência.",
    incorretas: ["Para ultrapassagens.", "Para trafegar em congestionamentos.", "Para veículos lentos."],
    comentario: "O acostamento é reservado para emergências; usá-lo para circular é infração."
  },
  {
    id: 207, modulo: "Situações Práticas", dificuldade: "Fácil",
    pergunta: "O condutor que para o veículo sobre a faixa de pedestres pratica:",
    correta: "Infração de trânsito grave.",
    incorretas: ["Apenas ato de descortesia.", "Infração leve.", "Nenhuma infração se for por pouco tempo."],
    comentario: "Parar sobre a faixa de pedestres é infração grave que impede a travessia segura."
  },
  {
    id: 208, modulo: "Situações Práticas", dificuldade: "Intermediário",
    pergunta: "Ao sair de um estacionamento e entrar na via, o condutor deve:",
    correta: "Dar preferência aos veículos que já estão circulando na via.",
    incorretas: ["Avançar rapidamente.", "Buzinar para anunciar saída.", "Aguardar até que a via esteja totalmente livre por 30 segundos."],
    comentario: "Quem sai de estacionamento ou garagem deve aguardar e ceder passagem ao tráfego da via."
  },
  {
    id: 209, modulo: "Situações Práticas", dificuldade: "Fácil",
    pergunta: "O que deve fazer o motorista quando ouvir barulho estranho no veículo?",
    correta: "Parar em local seguro e verificar a origem do barulho antes de prosseguir.",
    incorretas: ["Continuar e ver se passa.", "Acelerar para testar o motor.", "Aumentar o volume do som para não ouvir."],
    comentario: "Ruídos estranhos podem indicar falhas mecânicas graves que devem ser verificadas imediatamente."
  },
  {
    id: 210, modulo: "Situações Práticas", dificuldade: "Intermediário",
    pergunta: "Em pista com três faixas no mesmo sentido, qual deve ser usada para tráfego normal?",
    correta: "A faixa do meio ou da direita; a da esquerda é para ultrapassagem.",
    incorretas: ["Sempre a da esquerda.", "Qualquer uma, sem distinção.", "Somente a da direita."],
    comentario: "A faixa da esquerda é para ultrapassagem; as demais para tráfego normal."
  }
];
