/**
 * ORIGINAL AJOCAMARC PHOTOGRAPHS — supplied by the association.
 *
 * This is the only image source allowed on the site: AI-generated and stock imagery are
 * forbidden. Captions describe only what is visible; dates, places and names that the
 * association has not confirmed are left out. `position` is the CSS object-position used
 * when a photo is cropped, chosen so people and key details stay in frame.
 */
import fotoCentrosTriagem from "@/assets/photos/ajocamarc-relatorio-residuos-2025.webp";
import camiao from "@/assets/photos/camiao-garrafas-plastico.webp.asset.json";
import catadoresContentor from "@/assets/photos/campo-catadores-contentor.webp.asset.json";
import triagemCartao from "@/assets/photos/campo-catadores-triagem-cartao.webp.asset.json";
import conversaColete from "@/assets/photos/campo-conversa-catador-colete.webp.asset.json";
import grupoEdificio from "@/assets/photos/campo-grupo-catadores-edificio.webp.asset.json";
import grupoRua from "@/assets/photos/campo-grupo-catadores-rua.webp.asset.json";
import grupoContentor from "@/assets/photos/campo-grupo-junto-contentor.webp.asset.json";
import registoRua from "@/assets/photos/campo-registo-rua-garcia-neto.webp.asset.json";
import reciclagemPapel from "@/assets/photos/contentor-reciclagem-papel.webp.asset.json";
import encontroArLivre from "@/assets/photos/encontro-ao-ar-livre.webp.asset.json";
import encontroGabinete from "@/assets/photos/encontro-institucional-gabinete.webp.asset.json";
import encontroSala from "@/assets/photos/encontro-institucional-sala.webp.asset.json";
import equipaContentorRua from "@/assets/photos/campo-equipa-junto-contentor-rua.webp.asset.json";
import tecnicaMunicipal from "@/assets/photos/campo-tecnica-municipal-catadores.webp.asset.json";
import videoContentor from "@/assets/videos/catadores-junto-contentor.mp4.asset.json";
import videoContentorCapa from "@/assets/videos/catadores-junto-contentor-capa.webp.asset.json";
import videoTriciclos from "@/assets/videos/membro-ajocamarc-junto-triciclos.mp4.asset.json";
import videoTriciclosCapa from "@/assets/videos/membro-ajocamarc-junto-triciclos-capa.webp.asset.json";

import logoDilangangu from "@/assets/cooperativas/dilangangu-kuanzambi-logotipo.webp.asset.json";
import logoFundaUmpare from "@/assets/cooperativas/funda-umpare-cafl-logotipo.webp.asset.json";
import logoBatalhadores from "@/assets/cooperativas/jovens-batalhadores-de-angola-logotipo.webp.asset.json";
import logoKuyelissa from "@/assets/cooperativas/kuyelissa-logotipo.webp.asset.json";
import logoLusevikueno from "@/assets/cooperativas/lusevikueno-kaka-logotipo.webp.asset.json";
import logoMbongoPaxi from "@/assets/cooperativas/mbongo-paxi-logotipo.webp.asset.json";
import logoNakulima from "@/assets/cooperativas/nakulima-csbn-logotipo.webp.asset.json";
import logoRaizes from "@/assets/cooperativas/raizes-4as-logotipo.webp.asset.json";
import logo4aRecicla from "@/assets/cooperativas/4a-recicla.webp.asset.json";
import logoAmbientalRegente from "@/assets/cooperativas/ambiental-regente.webp.asset.json";
import logoBengoLimpa from "@/assets/cooperativas/bengo-limpa.webp.asset.json";
import logoCaibvr from "@/assets/cooperativas/caibvr.webp.asset.json";
import logoCalumbo from "@/assets/cooperativas/calumbo.webp.asset.json";
import logoCcaac from "@/assets/cooperativas/ccaac.webp.asset.json";
import logoCoamcib from "@/assets/cooperativas/coamcib.webp.asset.json";
import logoCooperbengo from "@/assets/cooperativas/cooperbengo.webp.asset.json";
import logoDecsu from "@/assets/cooperativas/decsu.webp.asset.json";
import logoJovensUnidos from "@/assets/cooperativas/jovens-unidos.webp.asset.json";
import logoJurdsp from "@/assets/cooperativas/jurdsp.webp.asset.json";
import logoLogoEmblemaJft from "@/assets/cooperativas/logo-emblema-jft.webp.asset.json";
import logoLogoNif5001653008 from "@/assets/cooperativas/logo-nif-5001653008.webp.asset.json";
import logoMamaSuperLimpinha from "@/assets/cooperativas/mama-super-limpinha.webp.asset.json";
import logoMamaSuperLimpinhaAtual from "@/assets/cooperativas/mama-super-limpinha-2026-12-23.png.asset.json";
import logoEsperancaJuventude from "@/assets/cooperativas/esperanca-da-juventude.png.asset.json";
import logoJovensSonhadores from "@/assets/cooperativas/jovens-sonhadores.jpeg.asset.json";
import logoMuzalanaRecicla from "@/assets/cooperativas/muzalana-recicla.webp.asset.json";
import logoNuxima from "@/assets/cooperativas/nuxima.webp.asset.json";
import logoSalv from "@/assets/cooperativas/salv.webp.asset.json";
import flyerDande from "@/assets/eventos/conferencia-municipal-dande-cartaz.webp.asset.json";
import logoMinjude from "@/assets/minjude.webp";
import logoANR from "@/assets/anr.webp";
import logoAssembleia from "@/assets/assembleia-nacional.webp";
import logoCNJ from "@/assets/cnj.webp";
import logoIAJ from "@/assets/iaj.webp";
import logoINAPEM from "@/assets/inapem.webp";
import logoINEFOP from "@/assets/inefop.webp";
import logoMINAMB from "@/assets/minamb.webp";

import type { CooperativeLogo, EventFlyer, PortfolioAlbum, PortfolioPhoto, PortfolioVideo } from "./types";

export type SitePhoto = PortfolioPhoto & { position: string };

const p = (
  id: string,
  asset: { url: string },
  alt: string,
  width: number,
  height: number,
  position = "50% 50%",
): SitePhoto => ({ id, src: asset.url, alt, width, height, position });

export const photos = {
  centrosTriagem: {
    id: "centros-triagem-comunitaria",
    src: fotoCentrosTriagem,
    alt: "Fotografia do Relatório Anual de Resíduos de Angola 2025, utilizada na notícia sobre a defesa de Centros de Triagem Comunitária pela AJOCAMARC",
    width: 1440,
    height: 959,
    position: "50% 50%",
  },
  grupoRua: p(
    "grupo-rua",
    grupoRua,
    "Grupo de catadores e membros da equipa reunidos numa rua, junto a uma vedação vermelha e a materiais recolhidos",
    1200,
    1600,
    "50% 52%",
  ),
  grupoEdificio: p(
    "grupo-edificio",
    grupoEdificio,
    "Catadores e membros da equipa posam juntos numa rua da cidade, ao lado de caixas de cartão recolhidas",
    1200,
    1600,
    "50% 52%",
  ),
  catadoresContentor: p(
    "catadores-contentor",
    catadoresContentor,
    "Catadores junto a um contentor e a materiais recolhidos, acompanhados por membros da equipa",
    1600,
    1200,
    "40% 55%",
  ),
  registoRua: p(
    "registo-rua",
    registoRua,
    "Membro da equipa toma notas junto de um catador, ao lado de uma técnica da Administração Municipal do Sambizanga",
    1200,
    1600,
    "50% 45%",
  ),
  conversaColete: p(
    "conversa-colete",
    conversaColete,
    "Técnica da Administração Municipal do Sambizanga conversa com um catador de colete refletor",
    1200,
    1600,
    "55% 45%",
  ),
  grupoContentor: p(
    "grupo-contentor",
    grupoContentor,
    "Catadores e membros da equipa reunidos junto a um contentor, ao lado de cartão e caixas recolhidas",
    1600,
    1200,
    "45% 50%",
  ),
  triagemCartao: p(
    "triagem-cartao",
    triagemCartao,
    "Catadores separam cartão e outros materiais junto a um contentor numa rua da cidade",
    1200,
    1600,
    "50% 50%",
  ),
  camiao: p(
    "camiao",
    camiao,
    "Camião carregado com garrafas de plástico recolhidas para reciclagem",
    960,
    1280,
    "50% 50%",
  ),
  encontroArLivre: p(
    "encontro-ar-livre",
    encontroArLivre,
    "Participantes sentados num encontro ao ar livre, sob uma cobertura, com materiais recolhidos ao fundo",
    1280,
    720,
    "50% 50%",
  ),
  encontroGabinete: p(
    "encontro-gabinete",
    encontroGabinete,
    "Quatro pessoas, uma delas com colete da AJOCAMARC, num encontro institucional em gabinete",
    1402,
    1122,
    "50% 50%",
  ),
  encontroSala: p(
    "encontro-sala",
    encontroSala,
    "Fotografia de grupo num encontro institucional, numa sala com a bandeira de Angola",
    1448,
    1086,
    "50% 50%",
  ),
  reciclagemPapel: p(
    "reciclagem-papel",
    reciclagemPapel,
    "Participante sentado numa sala, ao lado de um contentor azul para reciclagem de papel",
    1106,
    1422,
    "50% 50%",
  ),
  equipaContentorRua: p(
    "equipa-contentor-rua",
    equipaContentorRua,
    "Membros da equipa caminham entre catadores e materiais recolhidos junto a um contentor, numa rua da cidade",
    1200,
    1600,
    "50% 40%",
  ),
  tecnicaMunicipal: p(
    "tecnica-municipal",
    tecnicaMunicipal,
    "Técnica de colete conversa com catadores junto a um contentor, enquanto um deles arruma cartão recolhido",
    1200,
    1600,
    "50% 50%",
  ),
} satisfies Record<string, SitePhoto>;

/** Original videos supplied by the association. Titles describe only what is visible. */
export const videos = {
  triciclos: {
    id: "video-triciclos",
    title: "Homem de colete refletor fala junto a triciclos carregados de sacos de materiais recolhidos",
    url: videoTriciclos.url,
    poster: videoTriciclosCapa.url,
  },
  contentor: {
    id: "video-contentor",
    title: "Catadores reunidos junto a um contentor e a materiais recolhidos",
    url: videoContentor.url,
    poster: videoContentorCapa.url,
  },
} satisfies Record<string, PortfolioVideo>;

/** Portfolio albums built only from the photographs above. */
export const albums: PortfolioAlbum[] = [
  {
    id: "album-trabalho-de-campo",
    title: "Trabalho de campo com catadores",
    description:
      "Encontros com catadores nas ruas, junto a contentores e a pontos de recolha de materiais recicláveis. Data e local a confirmar pela AJOCAMARC.",
    category: "Trabalho de campo",
    photos: [
      photos.catadoresContentor,
      photos.grupoRua,
      photos.triagemCartao,
      photos.grupoContentor,
      photos.registoRua,
      photos.conversaColete,
      photos.grupoEdificio,
      photos.equipaContentorRua,
      photos.tecnicaMunicipal,
    ],
    videos: [videos.contentor],
  },
  {
    id: "album-recolha-e-transporte",
    title: "Recolha e transporte de materiais",
    description:
      "Materiais recicláveis recolhidos e preparados para transporte. Data e local a confirmar pela AJOCAMARC.",
    category: "Recolha",
    photos: [photos.camiao],
    videos: [videos.triciclos],
  },
  {
    id: "album-encontros",
    title: "Encontros e reuniões",
    description:
      "Encontros institucionais e reuniões em que a AJOCAMARC participou. Data, local e participantes a confirmar pela AJOCAMARC.",
    category: "Encontros",
    photos: [photos.encontroSala, photos.encontroGabinete, photos.encontroArLivre, photos.reciclagemPapel],
    videos: [],
  },
];

/* ---------- Cooperative logos (supplied by AJOCAMARC, used as-is) ---------- */

const logo = (asset: { url: string }, name: string, width: number, height: number): CooperativeLogo => ({
  src: asset.url,
  alt: `Logótipo da cooperativa ${name}`,
  width,
  height,
});

export const cooperativeLogos = {
  mbongoPaxi: logo(logoMbongoPaxi, "Mbongo Paxi", 425, 425),
  dilangangu: logo(logoDilangangu, "Dilangangu Kuanzambi", 618, 538),
  nakulima: logo(logoNakulima, "Nakulima (CSBN)", 800, 566),
  batalhadores: logo(logoBatalhadores, "Jovens Batalhadores de Angola", 768, 591),
  fundaUmpare: logo(logoFundaUmpare, "Funda Umpare (CAFL)", 800, 565),
  lusevikueno: logo(logoLusevikueno, "Lusevikueno Kaka", 509, 509),
  raizes: logo(logoRaizes, "Raízes 4As", 800, 642),
  kuyelissa: logo(logoKuyelissa, "Kuyelissa", 800, 566),
  quatroARecicla: logo(logo4aRecicla, "44 Recicla", 1599, 867),
  ambientalRegente: logo(logoAmbientalRegente, "Ambiental Regente", 640, 640),
  bengoLimpa: logo(logoBengoLimpa, "Bengo Limpa", 640, 640),
  caibvr: logo(logoCaibvr, "CAIBVR", 1024, 1024),
  calumbo: logo(logoCalumbo, "Calumbo", 1599, 1594),
  ccaac: logo(logoCcaac, "CCAAC", 492, 461),
  coamcib: logo(logoCoamcib, "COAMCIB", 640, 640),
  cooperbengo: logo(logoCooperbengo, "COOPERBENGO", 1600, 1503),
  decsu: logo(logoDecsu, "DECSU", 569, 569),
  jovensUnidos: logo(logoJovensUnidos, "Jovens Unidos", 521, 521),
  jurdsp: logo(logoJurdsp, "JURDSP", 1484, 1060),
  emblemaJft: logo(logoLogoEmblemaJft, "J.T. — Comércio e Prestação de Serviços / João Tomás", 714, 1599),
  nif5001653008: logo(logoLogoNif5001653008, "Ambiental Lunguzo", 1599, 1131),
  mamaSuperLimpinha: logo(logoMamaSuperLimpinha, "Mamá Super Limpinha", 720, 970),
  mamaSuperLimpinhaAtual: logo(logoMamaSuperLimpinhaAtual, "Mamã Super Limpinha", 340, 448),
  esperancaJuventude: logo(logoEsperancaJuventude, "Esperança da Juventude", 253, 304),
  jovensSonhadores: logo(logoJovensSonhadores, "Jovens Sonhadores", 1600, 1131),
  muzalanaRecicla: logo(logoMuzalanaRecicla, "Muzalana Recicla", 1599, 867),
  nuxima: logo(logoNuxima, "Muxima Saudável e Limpo", 1599, 867),
  salv: logo(logoSalv, "SALV", 720, 1392),
} satisfies Record<string, CooperativeLogo>;

/* ---------- Event flyers (supplied by AJOCAMARC) ---------- */

export const flyers = {
  conferenciaDande: {
    src: flyerDande.url,
    alt: "Cartaz da I Conferência Municipal do Dande — Gestão de Resíduos e Desenvolvimento Local, 30 de Outubro de 2026, no Dande",
    width: 1600,
    height: 639,
  },
} satisfies Record<string, EventFlyer>;


/** Official partner institution logos supplied by AJOCAMARC. */
export const partnerLogos = {
  minamb: logoMINAMB,
  cnj: logoCNJ,
  minjude: logoMinjude,
  assembleia: logoAssembleia,
  inefop: logoINEFOP,
  anr: logoANR,
  iaj: logoIAJ,
  inapem: logoINAPEM,
} as const;
