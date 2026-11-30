export const EXCECOES = [
  { ncms: ["4901"], cClassTrib: '410008', produto: "Livros, brochuras e impressos semelhantes", condicao: "Só livros. Folhetos e impressos publicitários não são imunes" },
  { ncms: ["4902"], cClassTrib: '410008', produto: "Jornais e publicações periódicas" },
  { ncms: ["4903.00.00"], cClassTrib: '410008', produto: "Livros infantis de ilustrações, para desenhar ou colorir", condicao: "Desde que seja livro" },
  { ncms: ["4802"], cClassTrib: '410008', produto: "Papel destinado à impressão de livros, jornais e periódicos", condicao: "Só quando destinado à impressão de livros, jornais ou periódicos. Papel comum para revenda é tributado. Também pode ocorrer em 4801 e 4810" },
  { ncms: ["8523"], cClassTrib: '410009', produto: "CDs, DVDs, discos e outros suportes com fonogramas/videofonogramas musicais produzidos no Brasil", condicao: "Só com obras de autores brasileiros e/ou interpretadas por artistas brasileiros. Não vale na replicação industrial de mídias ópticas. Suportes virgens são tributados" },
  { ncms: ["1006.20", "1006.30", "1006.40.00"], cClassTrib: '200003', produto: "Arroz" },
  { ncms: ["0401.10.10", "0401.10.90", "0401.20.10", "0401.20.90", "0401.40.10", "0401.50.10"], cClassTrib: '200003', produto: "Leite (consumo direto)", condicao: "Conforme requisitos da legislação específica para consumo direto" },
  { ncms: ["0402.10.10", "0402.10.90", "0402.21.10", "0402.21.20", "0402.29.10", "0402.29.20"], cClassTrib: '200003', produto: "Leite em pó", condicao: "Conforme requisitos da legislação específica" },
  { ncms: ["1901.10.10", "1901.10.90", "2106.90.90"], cClassTrib: '200003', produto: "Fórmulas infantis", condicao: "Conforme requisitos da legislação específica (2106.90.90 só fórmula infantil)" },
  { ncms: ["0405.10.00"], cClassTrib: '200003', produto: "Manteiga" },
  { ncms: ["1517.10.00"], cClassTrib: '200003', produto: "Margarina" },
  { ncms: ["0713.33.19", "0713.33.29", "0713.33.99", "0713.35.90"], cClassTrib: '200003', produto: "Feijões" },
  { ncms: ["0901", "2101.1"], cClassTrib: '200003', produto: "Café" },
  { ncms: ["1513.21.20"], cClassTrib: '200003', produto: "Óleo de babaçu (alimento)", condicao: "Somente para consumo como alimento" },
  { ncms: ["1106.20.00", "1903.00.00"], cClassTrib: '200003', produto: "Farinha de mandioca e tapioca" },
  { ncms: ["1102.20.00", "1103.13.00"], cClassTrib: '200003', produto: "Farinha, grumos e sêmolas de milho" },
  { ncms: ["1104.19.00", "1104.23.00"], cClassTrib: '200003', produto: "Grãos de milho" },
  { ncms: ["1101.00.10"], cClassTrib: '200003', produto: "Farinha de trigo" },
  { ncms: ["1701.14.00", "1701.99.00"], cClassTrib: '200003', produto: "Açúcar" },
  { ncms: ["1902.1"], cClassTrib: '200003', produto: "Massas alimentícias" },
  { ncms: ["1901.20.10", "1901.20.90", "1905.90.90"], cClassTrib: '200003', produto: "Pão francês e pré-mistura", condicao: "Só pão francês (1905.90.90) e sua pré-mistura/massa (1901.20.10/90)" },
  { ncms: ["1104.12.00", "1104.22.00"], cClassTrib: '200003', produto: "Grãos de aveia" },
  { ncms: ["1102.90.00"], cClassTrib: '200003', produto: "Farinha de aveia" },
  { ncms: ["0201", "0202", "0203", "0204", "0206.10.00", "0206.2", "0206.30.00", "0206.4", "0206.80.00", "0206.90.00", "0207", "0209.10", "0209.90.00", "0210.1", "0210.99.1", "0210.99.20", "0210.99.90"], exceto: ["0207.43.00", "0207.53.00"], cClassTrib: '200003', produto: "Carnes (bovina, suína, ovina, caprina, aves) e miudezas", condicao: "Exceto foie gras; demais carnes da posição fora da lista não entram" },
  { ncms: ["0302", "0303", "0304"], exceto: ["0302.1", "0302.3", "0302.51.00", "0302.52.00", "0302.53.00", "0302.9", "0303.1", "0303.4", "0303.63.00", "0303.64.00", "0303.65.00", "0303.9", "0304.4", "0304.5", "0304.7", "0304.8", "0304.9"], cClassTrib: '200003', produto: "Peixes e carnes de peixes", condicao: "Exceto salmonídeos, atuns, bacalhaus, hadoque, saithe, ovas e subprodutos" },
  { ncms: ["0406.10.10", "0406.10.90", "0406.20.00", "0406.90.10", "0406.90.20", "0406.90.30"], cClassTrib: '200003', produto: "Queijos (tipos listados)", condicao: "Só os tipos de queijo listados no anexo" },
  { ncms: ["2501.00.20", "2501.00.90"], cClassTrib: '200003', produto: "Sal iodado", condicao: "Teor de iodo dentro dos limites para consumo humano" },
  { ncms: ["0903"], cClassTrib: '200003', produto: "Mate" },
  { ncms: ["1901.90.90"], cClassTrib: '200003', produto: "Farinha com baixo teor de proteína (aminoacidopatias)", condicao: "Só o produto descrito (1901.90.90 tem outros produtos)" },
  { ncms: ["1902.19.00"], cClassTrib: '200003', produto: "Massas com baixo teor de proteína (aminoacidopatias)", condicao: "Só o produto descrito (1902.19.00 tem outros produtos)" },
  { ncms: ["2106.90.90"], cClassTrib: '200003', produto: "Fórmulas dietoterápicas p/ erros inatos do metabolismo", condicao: "Só o produto descrito (2106.90.90 tem outros produtos)" },
  { ncms: ["0407.2"], cClassTrib: '200014', produto: "Ovos" },
  { ncms: ["0701", "0702.00.00", "0703", "0704", "0705", "0706", "0707.00.00", "0708", "0709", "0710"], exceto: ["0709.5"], cClassTrib: '200014', produto: "Produtos hortícolas", condicao: "Exceto cogumelos e trufas (0709.5 e os de 0710.80.00)" },
  { ncms: ["0803", "0804", "0805", "0806", "0807", "0808", "0809", "0810", "0811"], cClassTrib: '200014', produto: "Frutas", condicao: "Frescas, refrigeradas ou congeladas sem açúcar/edulcorantes" },
  { ncms: ["06"], cClassTrib: '200014', produto: "Plantas e produtos de floricultura (horticultura)", condicao: "Cultivados para fins alimentares, ornamentais ou medicinais" },
  { ncms: ["0714"], cClassTrib: '200014', produto: "Raízes e tubérculos" },
  { ncms: ["0801.1"], cClassTrib: '200014', produto: "Cocos" },
  { ncms: ["9619.00.00"], cClassTrib: '200013', produto: "Tampões, absorventes (internos/externos, descartáveis ou reutilizáveis), calcinhas absorventes e coletores menstruais", condicao: "Só esses produtos. Fraldas e outros itens do mesmo código têm redução de 60% (200035), não zero" },
  { ncms: ["3004"], cClassTrib: '200009', produto: "Medicamentos registrados na Anvisa destinados (pelo registro) a doenças raras, negligenciadas, oncologia, diabetes, HIV/IST, doenças cardiovasculares ou Farmácia Popular", condicao: "Não se identifica pelo NCM: vale a lista de medicamentos publicada a cada 120 dias por ato conjunto MF/CGIBS (art. 146, § 3º). 3003/3004 são só referência" },
  { ncms: ["3002"], cClassTrib: '200053', produto: "Soros e vacinas registrados na Anvisa", condicao: "Só o que for soro ou vacina pela regulamentação sanitária; o resto da posição 3002 não entra" },
  { ncms: ["9018.11.00"], cClassTrib: '200004', produto: "Eletrocardiógrafos" },
  { ncms: ["9018.19.80"], cClassTrib: '200004', produto: "Eletroencefalógrafos" },
  { ncms: ["9018.19.80", "9018.19.90"], cClassTrib: '200004', produto: "Aparelhos de eletrodiagnóstico" },
  { ncms: ["9018.20"], cClassTrib: '200004', produto: "Aparelhos de raios ultravioleta ou infravermelhos" },
  { ncms: ["9021.10.10"], cClassTrib: '200004', produto: "Artigos e aparelhos ortopédicos" },
  { ncms: ["9021.10.20"], cClassTrib: '200004', produto: "Artigos e aparelhos para fraturas" },
  { ncms: ["9021.3"], exceto: ["9021.39.91", "9021.39.99"], cClassTrib: '200004', produto: "Artigos e aparelhos de prótese" },
  { ncms: ["9022.12.00"], cClassTrib: '200004', produto: "Tomógrafo computadorizado" },
  { ncms: ["9022.13", "9022.14", "9022.19"], exceto: ["9022.19.91"], cClassTrib: '200004', produto: "Aparelhos de raio X, móveis" },
  { ncms: ["9022.21.10"], cClassTrib: '200004', produto: "Aparelho de radiocobalto (bomba de cobalto)" },
  { ncms: ["9018.90.99"], cClassTrib: '200004', produto: "Aparelho de crioterapia" },
  { ncms: ["9022.21.20"], cClassTrib: '200004', produto: "Aparelho de gamaterapia" },
  { ncms: ["9022.21.90"], cClassTrib: '200004', produto: "Aparelhos que utilizem radiações alfa, beta, gama ou outras radiações ionizantes, para usos médicos, cirúrgicos, odontológicos ou veterinários, incluídos os aparelhos de radiofotografia ou de radioterapia" },
  { ncms: ["9025"], cClassTrib: '200004', produto: "Densímetros, areômetros, pesa-líquidos e instrumentos flutuantes semelhantes, termômetros, pirômetros, barômetros, higrômetros e psicômetros, registradores ou não, mesmo combinados entre si" },
  { ncms: ["9019.20.40"], cClassTrib: '200004', produto: "Respirador" },
  { ncms: ["9018.19.80"], cClassTrib: '200004', produto: "Monitor multiparâmetros" },
  { ncms: ["9018.90.10"], cClassTrib: '200004', produto: "Bomba de infusão" },
  { ncms: ["9018.13.00"], cClassTrib: '200004', produto: "Aparelhos de diagnóstico por visualização de ressonância magnética" },
  { ncms: ["9018.12"], cClassTrib: '200004', produto: "Aparelhos de ultrassom" },
  { ncms: ["8302.41.00"], cClassTrib: '200007', produto: "Barra de apoio para pessoa com deficiência física" },
  { ncms: ["8713.10.00"], cClassTrib: '200007', produto: "Cadeira de rodas e outros veículos para deficientes, sem mecanismo de propulsão" },
  { ncms: ["8713.90.00"], cClassTrib: '200007', produto: "Cadeiras de rodas com motor ou outro mecanismo de propulsão e outros veículos para pessoas com incapacidade, mesmo com motor ou outro mecanismo de propulsão" },
  { ncms: ["8714.20.00"], cClassTrib: '200007', produto: "Partes e acessórios destinados exclusivamente a aplicação em cadeiras de rodas ou em outros veículos para deficientes" },
  { ncms: ["9021.40.00"], cClassTrib: '200007', produto: "Aparelhos para facilitar a audição dos surdos" },
  { ncms: ["9021.90.92"], cClassTrib: '200007', produto: "Partes e acessórios de aparelhos para facilitar a audição dos surdos" },
  { ncms: ["9021.90.19"], cClassTrib: '200007', produto: "Implantes cocleares" },
];
// ===========================================================================================

const digitos = s => String(s).replace(/\D/g, '');

/**
 * Procura a NCM (8 dígitos, só números) na lista de exceções.
 * Retorna o resultado pronto para responder, ou null quando a NCM não está na lista
 * (nesse caso é preciso consultar o portal).
 */
export function consultarLista(ncm) {
  // todas as linhas em que a NCM entra (começa pelo código da linha e não está no "exceto")
  const achados = [];
  for (const linha of EXCECOES) {
    if ((linha.exceto || []).some(e => ncm.startsWith(digitos(e)))) continue;
    const nivel = Math.max(0, ...linha.ncms.map(digitos).filter(p => ncm.startsWith(p)).map(p => p.length));
    if (nivel) achados.push({ linha, nivel });
  }

  if (!achados.length) return null;

  // fica com o código mais específico; linhas do mesmo cClassTrib no mesmo nível juntam a descrição
  const nivel = Math.max(...achados.map(a => a.nivel));
  const doNivel = achados.filter(a => a.nivel === nivel).map(a => a.linha);
  const cClassTrib = doNivel[0].cClassTrib;
  const descricao = [...new Set(doNivel.filter(l => l.cClassTrib === cClassTrib).map(l => l.produto))].join('; ');

  return {
    ncm,
    diferenciado: true,
    origem: 'lista',
    cst: cClassTrib.slice(0, 3),
    cClassTrib,
    descricao,
    reducaoCBS: 100,
    reducaoIBS: 100,
  };
}
