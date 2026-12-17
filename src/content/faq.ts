export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como o IPTV Libertadores garante estabilidade em noites de mata-mata?",
    a: "Operamos com servidores dedicados em compressão H265 e rotas CDN distribuídas no Brasil, dimensionadas especialmente para os picos de terça, quarta e quinta-feira às 21h30. Assim, mesmo em decisões por pênaltis ou finais da Copa Libertadores, o sinal segue firme em 4K 60fps sem buffering.",
  },
  {
    q: "Consigo assistir jogos simultâneos da Libertadores e da Sul-Americana?",
    a: "Sim. Nossa grade esportiva reúne todos os canais detentores e transmissões alternativas em categorias organizadas por torneio. Quando há quatro ou mais confrontos continentais no mesmo horário, você alterna entre as partidas em segundos, além de contar com canais backup em 60fps.",
  },
  {
    q: "Qual a diferença de assistir futebol em 60fps na IPTV Libertadores?",
    a: "Em transmissões comuns de 30 quadros por segundo, passes longos, contra-ataques e chutes fortes costumam gerar borrão na bola. Nosso sinal em 60fps dobra a fluidez da imagem, entregando nitidez de estádio em Smart TVs 4K, TV Box e celulares.",
  },
  {
    q: "Posso fazer um teste grátis antes do jogo começar?",
    a: "Com certeza. Recomendamos solicitar seu teste grátis pelo WhatsApp com antecedência antes do apito inicial. Você testa a qualidade 4K, a fluidez em 60fps, o áudio de estádio e a velocidade da grade na sua TV ou celular sem informar cartão de crédito.",
  },
  {
    q: "Quais aparelhos e protocolos são compatíveis?",
    a: "A lista IPTV Libertadores funciona em Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, Roku, Fire TV Stick, TV Box, celulares Android, iPhone, iPad, computadores e receptores MAG. Suportamos listas M3U e protocolos HLS, MPEGTS e RTMP.",
  },
  {
    q: "Além da Libertadores, o que mais vem incluído nos planos?",
    a: "Todos os planos liberam o catálogo integral: mais de 35.000 canais ao vivo, Copa Sul-Americana, Recopa, Brasileirão, Copa do Brasil, Champions League, UFC, F1, NBA, filmes recém-saídos do cinema, séries completas dubladas e legendadas, programação infantil e área adulto (+18) opcional.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual velocidade de internet preciso para ver a Libertadores em 4K 60fps?",
    a: "Para transmissões em HD e Full HD 60fps, uma conexão estável de 20 Mbps já atende com folga. Para canais em 4K nativo com codec H265, recomendamos a partir de 35 Mbps — preferencialmente via cabo Ethernet na TV ou Wi-Fi 5 GHz próximo ao roteador.",
  },
  {
    q: "O suporte funciona realmente durante os jogos à noite?",
    a: "Sim. Mantemos plantão humano no WhatsApp todos os dias, com foco reforçado em noites de rodada continental e finais de semana. Se precisar trocar de player, atualizar a lista ou ajustar o áudio antes do jogo, respondemos rápido.",
  },
  {
    q: "Posso usar a assinatura em mais de uma tela ao mesmo tempo?",
    a: "Cada plano padrão garante uma conexão simultânea ativa, podendo ter a lista instalada na TV da sala e no celular para usar em momentos diferentes. Caso queira assistir a dois jogos simultâneos em telas separadas, basta solicitar um ponto adicional no WhatsApp.",
  },
  {
    q: "Como funciona o pagamento e a renovação dos planos?",
    a: "Você escolhe entre Mensal (R$35), Trimestral (R$100), Semestral (R$170) ou Anual (R$300), finaliza pelo checkout oficial via Pix, cartão ou boleto e recebe seus dados em minutos. Não há cobrança automática nem fidelidade: você renova quando quiser mantendo seus favoritos.",
  },
];
