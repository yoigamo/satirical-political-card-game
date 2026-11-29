export type Language = "en" | "fr" | "zh";
export type Text = Record<Language, string>;
export const text = (en: string, fr: string, zh: string): Text => ({
  en,
  fr,
  zh,
});
export type Pillar = "base" | "markets" | "allies" | "press";
export type Effects = Record<Pillar, number>;
export type Direction = "left" | "right";
export type EncounterId = "debate" | "nato" | "fed";
export const effect = (
  base = 0,
  markets = 0,
  allies = 0,
  press = 0,
): Effects => ({ base, markets, allies, press });

export const ui = {
  subtitle: text("THE RESOLUTE DESK", "LE BUREAU RESOLUTE", "坚毅书桌"),
  office: text("THE EXECUTIVE OFFICE", "LE BUREAU EXÉCUTIF", "总统行政办公室"),
  satire: text(
    "A PRESIDENTIAL SURVIVAL SATIRE",
    "UNE SATIRE DE SURVIE PRÉSIDENTIELLE",
    "一场总统生存讽刺游戏",
  ),
  titleLine: text(
    "Absolute power. Questionable paperwork.",
    "Pouvoir absolu. Paperasse douteuse.",
    "绝对权力。可疑公文。",
  ),
  titleDescription: text(
    "You are President Tonald Drump. Sign, shred, and spin your way through three terms in the most powerful office on paper.",
    "Vous êtes le président Tonald Drump. Signez, broyez et baratinez pendant trois mandats au sommet du pouvoir... sur le papier.",
    "你是托纳德·德朗普总统。签字、碎纸、操纵舆论，在纸面上最有权力的办公室里连任三届。",
  ),
  takeOath: text("TAKE THE OATH", "PRÊTER SERMENT", "宣誓就职"),
  continue: text("RETURN TO THE DESK", "REPRENDRE LES AFFAIRES", "重返书桌"),
  newGame: text("NEW PRESIDENCY", "NOUVELLE PRÉSIDENCE", "开启新任期"),
  howTo: text("HOW TO RULE", "COMMENT GOUVERNER", "执政指南"),
  fiction: text(
    "A work of fiction. Any resemblance to a functioning democracy is purely coincidental.",
    "Une œuvre de fiction. Toute ressemblance avec une démocratie qui fonctionne est purement fortuite.",
    "本作纯属虚构。如与运转正常的民主制度雷同，纯属巧合。",
  ),
  soundOn: text("SOUND ON", "SON ACTIVÉ", "声音已开启"),
  soundOff: text("SOUND OFF", "SON COUPÉ", "声音已关闭"),
  archive: text("DOSSIER ARCHIVE", "ARCHIVES DES DOSSIERS", "档案室"),
  administration: text(
    "THE TONALD DRUMP ADMINISTRATION",
    "ADMINISTRATION TONALD DRUMP",
    "托纳德·德朗普政府",
  ),
  base: text("Voter Base", "Électorat", "选民基本盘"),
  markets: text("Markets", "Marchés", "金融市场"),
  allies: text("Allies", "Alliés", "国际盟友"),
  press: text("Press", "Presse", "新闻媒体"),
  turn: text("TURN", "TOUR", "回合"),
  term: text("TERM", "MANDAT", "任期"),
  term1: text("TERM I", "MANDAT I", "第一任期"),
  term2: text("TERM II", "MANDAT II", "第二任期"),
  term3: text("TERM III", "MANDAT III", "第三任期"),
  timeline: text(
    "THREE-TERM TIMELINE",
    "CHRONOLOGIE DES TROIS MANDATS",
    "三届任期时间线",
  ),
  locked: text("REQUIRES AMENDMENT", "RÉVISION REQUISE", "须先修宪"),
  incoming: text("INCOMING DOSSIER", "DOSSIER À TRAITER", "待办公文"),
  classified: text("CLASSIFIED", "CONFIDENTIEL", "机密文件"),
  executive: text("EXECUTIVE ORDER", "DÉCRET PRÉSIDENTIEL", "总统行政令"),
  treasury: text("TREASURY CHECK", "CHÈQUE DU TRÉSOR", "财政部支票"),
  amendment: text(
    "CONSTITUTIONAL AMENDMENT",
    "RÉVISION CONSTITUTIONNELLE",
    "宪法修正案",
  ),
  confidential: text(
    "FOR PRESIDENTIAL EYES ONLY",
    "RÉSERVÉ AU PRÉSIDENT",
    "仅供总统阅览",
  ),
  decisionRequired: text(
    "YOUR DECISION IS REQUIRED",
    "VOTRE DÉCISION EST REQUISE",
    "请总统作出决定",
  ),
  sign: text("SHARPIE SIGN", "SIGNER AU FEUTRE", "马克笔签署"),
  shred: text("SHRED IT", "AU BROYEUR", "投入碎纸机"),
  flush: text("FLUSH IT", "TIRER LA CHASSE", "冲入马桶"),
  signed: text("SIGNED!", "SIGNÉ !", "已签署！"),
  shredded: text("SHREDDED", "DÉTRUIT", "已粉碎"),
  flushed: text("FLUSHED!", "ÉVACUÉ !", "已冲走！"),
  signature: text(
    "PRESIDENTIAL SIGNATURE",
    "SIGNATURE PRÉSIDENTIELLE",
    "总统签名",
  ),
  swipe: text(
    "DRAG THE DOSSIER. MAKE IT OFFICIAL.",
    "GLISSEZ LE DOSSIER. RENDEZ ÇA OFFICIEL.",
    "拖动公文，决定国运。",
  ),
  shredder: text("OFFICE SHREDDER", "BROYEUR DU BUREAU", "办公室碎纸机"),
  toilet: text(
    "OVAL OFFICE PLUMBING",
    "PLOMBERIE PRÉSIDENTIELLE",
    "椭圆形办公室卫浴",
  ),
  destroyHint: text(
    "Click to make it disappear.",
    "Un clic, et tout disparaît.",
    "点击，让文件人间蒸发。",
  ),
  toiletMode: text("TOILET FLUSH MODE", "MODE CHASSE D’EAU", "马桶冲水模式"),
  autoFlush: text(
    "BATHROOM PROTOCOL ACTIVE",
    "PROTOCOLE SANITAIRE ACTIVÉ",
    "卫浴保密协议已启动",
  ),
  on: text("ON", "OUI", "开"),
  off: text("OFF", "NON", "关"),
  activeMemos: text("ACTIVE DESK MEMOS", "NOTES EN COURS", "生效中的备忘录"),
  noMemos: text(
    "A clean desk. A temporary condition.",
    "Un bureau net. Ça ne durera pas.",
    "桌面很干净。只是暂时的。",
  ),
  turnsLeft: text("turns left", "tours restants", "回合后到期"),
  perTurn: text("/ turn", "/ tour", "/ 回合"),
  approved: text("APPROVED", "APPROUVÉ", "已批准"),
  outbox: text("PRESIDENTIAL OUTBOX", "COURRIER PRÉSIDENTIEL", "总统发件盘"),
  outboxHint: text(
    "Click the tray to sign.",
    "Cliquez pour signer.",
    "点击托盘签署公文。",
  ),
  documents: text("documents", "documents", "份公文"),
  wire: text("The Daily Satire", "Le Canard Satirique", "每日讽刺报"),
  wireSub: text(
    "ALL THE NEWS THAT FITS THE NARRATIVE",
    "L’INFO QUI COLLE AU RÉCIT",
    "只报道符合叙事的新闻",
  ),
  liveWire: text("FROM THE WIRE", "DERNIÈRES DÉPÊCHES", "即时电讯"),
  openingNews: text(
    "DRUMP TAKES OATH; FACT-CHECKERS REQUEST HAZARD PAY",
    "DRUMP PRÊTE SERMENT ; LES VÉRIFICATEURS RÉCLAMENT UNE PRIME DE RISQUE",
    "德朗普宣誓就职；事实核查员要求危险津贴",
  ),
  nothingFiled: text(
    "The presses are waiting.",
    "Les rotatives attendent.",
    "印刷机正在等待。",
  ),
  keyboard: text("KEYBOARD", "CLAVIER", "键盘"),
  pause: text("PAUSE", "PAUSE", "暂停"),
  mute: text("MUTE", "MUET", "静音"),
  pauseTitle: text("EXECUTIVE TIME", "TEMPS PRÉSIDENTIEL", "总统休息时间"),
  pauseDescription: text(
    "The nation can wait. It has practice.",
    "Le pays peut attendre. Il a l’habitude.",
    "国家可以等。它很有经验。",
  ),
  resume: text("BACK TO BUSINESS", "REPRENDRE LES AFFAIRES", "继续执政"),
  mainMenu: text("RETURN TO TITLE", "RETOUR AU TITRE", "返回标题画面"),
  saved: text(
    "Your paperwork is saved automatically on this device.",
    "Vos dossiers sont sauvegardés automatiquement sur cet appareil.",
    "所有公文将自动保存在此设备上。",
  ),
  close: text("CLOSE", "FERMER", "关闭"),
  helpTitle: text(
    "THE ART OF THE DEAL. SORT OF.",
    "L’ART DU DEAL. OU PRESQUE.",
    "交易的艺术。大概吧。",
  ),
  helpIntro: text(
    "Survive 18 decisions across three presidential terms. There is no correct presidency. Only a longer one.",
    "Survivez à 18 décisions et trois mandats. Il n’y a pas de bonne présidence. Seulement des plus longues.",
    "在三届任期、十八次决策中生存下来。没有正确的总统生涯，只有更长的。",
  ),
  helpBalance: text(
    "KEEP THE PLATES SPINNING",
    "GARDEZ L’ÉQUILIBRE",
    "维持脆弱平衡",
  ),
  helpBalanceBody: text(
    "Voter Base, Markets, Allies, and Press start at 50. If any reaches 0 or 100, your presidency becomes tomorrow’s front page. More is not always better.",
    "Électorat, Marchés, Alliés et Presse commencent à 50. À 0 ou 100, votre présidence fait la une. Plus n’est pas toujours mieux.",
    "选民、市场、盟友与媒体初始值均为50。任何一项降至0或升至100，你的任期就会登上明日头条。越多不一定越好。",
  ),
  helpSwipe: text(
    "SIGN OR MAKE IT DISAPPEAR",
    "SIGNEZ OU FAITES DISPARAÎTRE",
    "签署，或者让它消失",
  ),
  helpSwipeBody: text(
    "Drag right to sign; left to shred. Buttons, the desk stations, and A/D or arrow keys work too. Preview a choice to see its impact on the four pillars. Memos keep changing them for several turns.",
    "Glissez à droite pour signer, à gauche pour broyer. Boutons, accessoires et touches A/D ou flèches fonctionnent aussi. Survolez pour voir les effets. Les notes agissent pendant plusieurs tours.",
    "右滑签署，左滑粉碎。也可使用按钮、桌面设备、A/D或方向键。预览选项可查看四项指标的变化。备忘录会持续影响多个回合。",
  ),
  helpShowdown: text("WIN THE ROOM", "IMPOSEZ-VOUS", "拿下全场"),
  helpShowdownBody: text(
    "Three showdowns are best-of-three: first to two wins. Read your opponent’s tell. Attack beats Deflect; Deflect beats Fact-check; Fact-check beats Attack. Ties replay. Use 1, 2, or 3.",
    "Trois duels se jouent au meilleur des trois manches : deux victoires suffisent. Observez l’adversaire. Attaque bat Esquive, Esquive bat Vérification, Vérification bat Attaque. Égalité : on rejoue. Touches 1, 2, 3.",
    "三场对决均为三局两胜。读懂对手的暗示：攻击克制转移，转移克制核查，核查克制攻击。平局重赛。按1、2或3选择。",
  ),
  helpTerm: text(
    "ABOUT THAT THIRD TERM...",
    "À PROPOS DU TROISIÈME MANDAT...",
    "关于第三任期……",
  ),
  helpTermBody: text(
    "At Turn 12, sign the crimson amendment to repeal term limits and enter Term III. Shred it to retire honorably. Classified bathroom dossiers may require unconventional disposal.",
    "Au tour 12, signez la révision écarlate pour abolir la limite des mandats et accéder au troisième. Broyez-la pour partir dignement. Certains dossiers exigent une évacuation inhabituelle.",
    "第12回合，签署绯红修正案以废除任期限制，进入第三任期；粉碎它则可体面退休。某些浴室机密文件可能需要特殊处理。",
  ),
  understood: text(
    "UNDERSTOOD, PROBABLY",
    "COMPRIS, PROBABLEMENT",
    "明白了，大概吧",
  ),
  dossiers: text("DOSSIERS", "DOSSIERS", "公文档案"),
  legacies: text("LEGACIES", "HÉRITAGES", "政治遗产"),
  frontPages: text("FRONT PAGES", "UNES", "报纸头版"),
  archiveDescription: text(
    "History is written by whoever keeps the receipts.",
    "L’Histoire appartient à ceux qui gardent les justificatifs.",
    "历史由保留证据的人书写。",
  ),
  emptyArchive: text(
    "Nothing on the record. Yet.",
    "Rien au dossier. Pour le moment.",
    "暂无记录。暂时而已。",
  ),
  search: text(
    "Search the paper trail...",
    "Fouiller les archives...",
    "搜索公文记录……",
  ),
  lockedLegacy: text(
    "NOT YET ON YOUR RECORD",
    "PAS ENCORE À VOTRE ACTIF",
    "尚未载入史册",
  ),
  secretLegacyTitle: text(
    "Classified Legacy",
    "Héritage confidentiel",
    "机密政治遗产",
  ),
  secretLegacyBody: text(
    "This record is sealed. Even from you.",
    "Ce dossier est scellé. Même pour vous.",
    "此档案已封存。连你也无权查看。",
  ),
  legacyUnlocked: text("LEGACY UNLOCKED", "HÉRITAGE DÉBLOQUÉ", "解锁政治遗产"),
  showdown: text("EXECUTIVE SHOWDOWN", "DUEL PRÉSIDENTIEL", "总统对决"),
  bestOf: text(
    "BEST OF THREE · FIRST TO TWO",
    "DEUX MANCHES GAGNANTES",
    "三局两胜",
  ),
  you: text("YOU", "VOUS", "你"),
  opponent: text("OPPONENT", "ADVERSAIRE", "对手"),
  round: text("ROUND", "MANCHE", "回合"),
  opponentTell: text("READ THE ROOM", "LISEZ LE JEU", "察言观色"),
  attack: text("ATTACK", "ATTAQUER", "攻击"),
  deflect: text("DEFLECT", "ESQUIVER", "转移话题"),
  factCheck: text("FACT-CHECK", "VÉRIFIER", "事实核查"),
  beatsDeflect: text("Beats Deflect", "Bat Esquive", "克制转移话题"),
  beatsFacts: text("Beats Fact-check", "Bat Vérification", "克制事实核查"),
  beatsAttack: text("Beats Attack", "Bat Attaque", "克制攻击"),
  roundWin: text(
    "YOU OWNED THE ROOM.",
    "LA SALLE EST À VOUS.",
    "全场尽在掌握。",
  ),
  roundLoss: text(
    "THE ROOM OWNED YOU.",
    "LA SALLE VOUS A EU.",
    "你被全场拿捏了。",
  ),
  roundTie: text(
    "MUTUALLY ASSURED NONSENSE.",
    "ABSURDITÉ MUTUELLE ASSURÉE.",
    "相互确保胡说八道。",
  ),
  nextRound: text("NEXT ROUND", "MANCHE SUIVANTE", "下一局"),
  showdownWin: text("SPIN CYCLE COMPLETE", "ESSORAGE RÉUSSI", "舆论洗白成功"),
  showdownLoss: text(
    "A VERY PUBLIC SETBACK",
    "UN REVERS TRÈS PUBLIC",
    "一场公开的挫败",
  ),
  showdownWinBody: text(
    "A tactical victory. The transcript will be edited accordingly.",
    "Une victoire tactique. Le compte rendu sera adapté.",
    "一次战术胜利。会议记录将据此修改。",
  ),
  showdownLossBody: text(
    "Your staff calls it a strategic listening exercise.",
    "Votre équipe parle d’un exercice d’écoute stratégique.",
    "你的幕僚称之为战略性倾听演习。",
  ),
  returnDesk: text("BACK TO THE DESK", "RETOUR AU BUREAU", "返回书桌"),
  breaking: text(
    "SPECIAL PRESIDENTIAL EDITION",
    "ÉDITION PRÉSIDENTIELLE SPÉCIALE",
    "总统特别号外",
  ),
  endOffice: text(
    "END OF AN ADMINISTRATION",
    "FIN D’UNE ADMINISTRATION",
    "一届政府的落幕",
  ),
  finalBalance: text(
    "THE FINAL BALANCE SHEET",
    "LE BILAN FINAL",
    "最终资产负债表",
  ),
  decisions: text(
    "decisions on the record",
    "décisions au dossier",
    "项决策已归档",
  ),
  playAgain: text("HISTORY, REPEATED", "L’HISTOIRE SE RÉPÈTE", "历史重演"),
  restartTitle: text(
    "ANOTHER SHOT AT HISTORY?",
    "UNE AUTRE CHANCE D’ENTRER DANS L’HISTOIRE ?",
    "再给历史一次机会？",
  ),
  restartBody: text(
    "This ends your current presidency. Your archive and legacies will be kept.",
    "Votre présidence actuelle prendra fin. Archives et héritages seront conservés.",
    "当前总统生涯将结束，档案和政治遗产将予以保留。",
  ),
  cancel: text("RECONSIDER", "RECONSIDÉRER", "重新考虑"),
  record: text("ON THE RECORD", "AU DOSSIER", "正式记录"),
  effects: text("PROJECTED IMPACT", "EFFETS PRÉVUS", "预计影响"),
  survival: text(
    "Keep every pillar between 0 and 100.",
    "Gardez chaque pilier entre 0 et 100.",
    "让每项指标保持在0与100之间。",
  ),
  loading: text(
    "PREPARING THE PAPERWORK",
    "PRÉPARATION DES DOSSIERS",
    "正在准备公文",
  ),
};

export const advisors = [
  {
    name: text("Martha Steel", "Martha Steel", "玛莎·斯蒂尔"),
    role: text("Chief of Staff", "Cheffe de cabinet", "白宫幕僚长"),
    portrait: 0,
  },
  {
    name: text("Chip Spinn", "Chip Spinn", "奇普·斯宾"),
    role: text("Press Secretary", "Porte-parole", "白宫新闻秘书"),
    portrait: 1,
  },
  {
    name: text("Gordon Gold", "Gordon Gold", "戈登·戈尔德"),
    role: text("Treasury Secretary", "Secrétaire au Trésor", "财政部长"),
    portrait: 2,
  },
  {
    name: text("Gen. Buck Iron", "Gén. Buck Iron", "巴克·艾恩将军"),
    role: text("Defense Advisor", "Conseiller à la Défense", "国防顾问"),
    portrait: 3,
  },
  {
    name: text("Ivy Loophole", "Ivy Loophole", "艾薇·卢普霍尔"),
    role: text("White House Counsel", "Conseillère juridique", "白宫法律顾问"),
    portrait: 4,
  },
  {
    name: text("Hex Muskett", "Hex Muskett", "赫克斯·马斯基特"),
    role: text("Special Tech Envoy", "Émissaire technologique", "科技事务特使"),
    portrait: 5,
  },
];

export type MemoId =
  "wall" | "midnight" | "arctic" | "tariffs" | "crypto" | "quotes";
export const memos: Record<
  MemoId,
  { title: Text; body: Text; duration: number; effects: Effects }
> = {
  wall: {
    title: text("THE GOLD STANDARD", "L’ÉTALON-OR", "黄金标准"),
    body: text(
      "Reflective paint is not a one-time expense.",
      "La peinture réfléchissante, ça s’entretient.",
      "反光涂料不是一次性开支。",
    ),
    duration: 3,
    effects: effect(2, -3, -1, 0),
  },
  midnight: {
    title: text(
      "3 A.M. NOTIFICATIONS",
      "ALERTES DE 3 H DU MATIN",
      "凌晨三点通知",
    ),
    body: text(
      "The phone is charged. Nobody is sleeping.",
      "Le téléphone est chargé. Personne ne dort.",
      "手机电量充足。谁都别想睡。",
    ),
    duration: 2,
    effects: effect(2, 0, 0, -3),
  },
  arctic: {
    title: text("POLAR MAINTENANCE", "ENTRETIEN POLAIRE", "极地维护费"),
    body: text(
      "The putting green keeps melting.",
      "Le green continue de fondre.",
      "果岭不断融化。",
    ),
    duration: 3,
    effects: effect(1, -2, -2, 0),
  },
  tariffs: {
    title: text(
      "RECIPROCAL RECIPROCITY",
      "RÉCIPROCITÉ RÉCIPROQUE",
      "对等的对等",
    ),
    body: text(
      "The tariffs now have tariffs.",
      "Les droits de douane sont eux-mêmes taxés.",
      "关税本身也被征了关税。",
    ),
    duration: 3,
    effects: effect(2, -2, -2, 0),
  },
  crypto: {
    title: text(
      "DIAMOND-HAND DIPLOMACY",
      "DIPLOMATIE MAINS DE DIAMANT",
      "钻石手外交",
    ),
    body: text(
      "A volatile asset. Also the coin.",
      "Un actif volatil. La monnaie aussi.",
      "一种不稳定的资产。币也是。",
    ),
    duration: 3,
    effects: effect(1, 3, 0, -2),
  },
  quotes: {
    title: text("REQUIRED READING", "LECTURE OBLIGATOIRE", "必读书目"),
    body: text(
      "The pocket handbook is now a school subject.",
      "Le petit manuel est devenu une matière scolaire.",
      "袖珍语录已成为学校必修课。",
    ),
    duration: 2,
    effects: effect(3, 0, -1, -2),
  },
};

export interface CampaignCard {
  id: number;
  year: number;
  advisor: number;
  kind: "classified" | "executive" | "treasury" | "amendment";
  title: Text;
  body: Text;
  left: Text;
  right: Text;
  leftEffects: Effects;
  rightEffects: Effects;
  newsLeft: Text;
  newsRight: Text;
  memo?: { id: MemoId; on: Direction };
  flushable?: boolean;
  encounter?: EncounterId;
}

// Vertical bars delimit the highlighter stroke in each language.
export const cards: CampaignCard[] = [
  {
    id: 1,
    year: 2017,
    advisor: 0,
    kind: "executive",
    title: text(
      "A tremendous first day.",
      "Un premier jour formidable.",
      "无比伟大的第一天。",
    ),
    body: text(
      "Mr. President, the inauguration photos are in. The crowd is... economical. Shall we instruct the National Park Service to |photoshop a million extra patriots| into the official record?",
      "Monsieur le Président, les photos sont arrivées. La foule est… modeste. Doit-on demander aux parcs nationaux de |photoshoper un million de patriotes| dans les archives officielles ?",
      "总统先生，就职典礼照片出来了。人群有点……节约。要不要让国家公园管理局在官方记录中|P上一百万名爱国者|？",
    ),
    left: text(
      "Let the photos speak.",
      "Laissons parler les photos.",
      "让照片自己说话。",
    ),
    right: text(
      "The biggest crowd. Ever.",
      "La plus grande foule. Jamais vue.",
      "史上最多。没有之一。",
    ),
    leftEffects: effect(-6, 0, 3, 8),
    rightEffects: effect(9, 2, -3, -8),
    newsLeft: text(
      "PRESIDENT ACCEPTS PHOTOGRAPHIC EVIDENCE; STAFF STUNNED",
      "LE PRÉSIDENT ACCEPTE UNE PREUVE PHOTO ; STUPEUR AU CABINET",
      "总统接受照片证据；幕僚震惊",
    ),
    newsRight: text(
      "INAUGURATION CROWD NOW LARGER THAN NATIONAL POPULATION",
      "LA FOULE D’INVESTITURE DÉPASSE LA POPULATION DU PAYS",
      "就职人群现已超过全国人口",
    ),
  },
  {
    id: 2,
    year: 2017,
    advisor: 3,
    kind: "treasury",
    title: text(
      "Make the border shimmer.",
      "Une frontière qui brille.",
      "让边境闪闪发光。",
    ),
    body: text(
      "The wall bids are here. Concrete is conventional. But a |gold-reflective border wall visible from orbit| would really send a message. Mostly to astronauts.",
      "Les devis du mur sont là. Le béton est banal. Mais un |mur doré visible depuis l’orbite| enverrait un vrai message. Surtout aux astronautes.",
      "边境墙的报价到了。混凝土太普通。不过，|从太空都能看见的镀金反光边境墙|一定能传递有力信号。主要是传给宇航员。",
    ),
    left: text(
      "Fund bridges instead.",
      "Finançons plutôt des ponts.",
      "把钱用来修桥。",
    ),
    right: text(
      "Make it twenty feet shinier.",
      "Encore six mètres de brillance.",
      "再加高六米的闪耀。",
    ),
    leftEffects: effect(-8, 5, 6, 3),
    rightEffects: effect(10, -7, -7, -3),
    memo: { id: "wall", on: "right" },
    newsLeft: text(
      "BRIDGES FUNDED; WALL FANS TOLD TO GET OVER IT",
      "DES PONTS FINANCÉS ; LES FANS DU MUR INVITÉS À PASSER À AUTRE CHOSE",
      "桥梁获得拨款；筑墙派被劝迈过这道坎",
    ),
    newsRight: text(
      "BORDER WALL BLINDS THREE SATELLITES; CONTRACTOR DELIGHTED",
      "LE MUR AVEUGLE TROIS SATELLITES ; L’ENTREPRENEUR RAVI",
      "边境墙闪瞎三颗卫星；承包商喜笑颜开",
    ),
  },
  {
    id: 3,
    year: 2018,
    advisor: 1,
    kind: "executive",
    title: text(
      "The 3 a.m. doctrine.",
      "La doctrine de 3 h du matin.",
      "凌晨三点主义。",
    ),
    body: text(
      "Your phone has drafted a decree declaring all unfavorable polls illegal. It also autocorrected “public service” to |“personal subscription service.”| Post before the lawyers wake up?",
      "Votre téléphone a rédigé un décret interdisant les mauvais sondages. Il a aussi remplacé « service public » par |« abonnement personnel ».| On publie avant le réveil des juristes ?",
      "你的手机起草了一道命令，宣布所有不利民调违法。它还把“公共服务”自动更正为|“私人订阅服务”。|赶在律师醒来前发出去？",
    ),
    left: text(
      "Give the phone to an adult.",
      "Confiez le téléphone à un adulte.",
      "把手机交给一个成年人。",
    ),
    right: text(
      "POST. ALL CAPS.",
      "PUBLIER. EN MAJUSCULES.",
      "发布。全部加粗。",
    ),
    leftEffects: effect(-5, 4, 2, 8),
    rightEffects: effect(8, -3, -3, -7),
    memo: { id: "midnight", on: "right" },
    newsLeft: text(
      "PRESIDENT SLEEPS; GLOBAL MARKETS FOLLOW SUIT",
      "LE PRÉSIDENT DORT ; LES MARCHÉS SOUFFLENT",
      "总统睡了；全球市场终于松口气",
    ),
    newsRight: text(
      "NATION GOVERNED BY PUSH NOTIFICATION",
      "LE PAYS GOUVERNÉ PAR NOTIFICATION PUSH",
      "国家正式由推送通知治理",
    ),
  },
  {
    id: 4,
    year: 2019,
    advisor: 2,
    kind: "treasury",
    title: text(
      "The Greenland opportunity.",
      "L’occasion groenlandaise.",
      "格陵兰商机。",
    ),
    body: text(
      "Denmark says Greenland is not for sale. Our counteroffer includes naming rights, a hotel, and an |18-hole Arctic beachfront golf resort.| The ice is already making room.",
      "Le Danemark dit que le Groenland n’est pas à vendre. Notre offre comprend un hôtel et un |golf de plage arctique de 18 trous.| La glace fait déjà de la place.",
      "丹麦说格陵兰不卖。我们的还价包括冠名权、酒店，以及|十八洞北极海滨高尔夫度假村。|冰层已经在腾地方了。",
    ),
    left: text(
      "Respect the “not for sale.”",
      "Respectons le « pas à vendre ».",
      "尊重“非卖品”这三个字。",
    ),
    right: text(
      "Throw in a timeshare.",
      "Ajoutez une multipropriété.",
      "再附赠一份分时度假产权。",
    ),
    leftEffects: effect(-4, 3, 8, 3),
    rightEffects: effect(6, -6, -9, -3),
    memo: { id: "arctic", on: "right" },
    newsLeft: text(
      "GREENLAND REMAINS GREENLAND; PRESIDENT CALLS IT A WIN",
      "LE GROENLAND RESTE LE GROENLAND ; LE PRÉSIDENT CRIE VICTOIRE",
      "格陵兰仍是格陵兰；总统宣布胜利",
    ),
    newsRight: text(
      "ARCTIC GOLF RESORT ANNOUNCED; POLAR BEARS DENIED MEMBERSHIP",
      "GOLF ARCTIQUE ANNONCÉ ; LES OURS POLAIRES REFUSÉS AU CLUB",
      "北极高尔夫度假村官宣；北极熊被拒入会",
    ),
  },
  {
    id: 5,
    year: 2020,
    advisor: 4,
    kind: "classified",
    title: text(
      "A perfect filing system.",
      "Un classement parfait.",
      "完美的归档系统。",
    ),
    body: text(
      "We found classified boxes beside the guest bathroom. The labels say |“NUCLEAR / TOWELS / MISC.”| The archivist is asking whether the Jacuzzi has security clearance.",
      "On a trouvé des cartons secrets dans la salle de bains. Étiquette : |« NUCLÉAIRE / SERVIETTES / DIVERS ».| L’archiviste demande si le jacuzzi est habilité secret-défense.",
      "客用浴室旁发现了一批机密纸箱。标签写着|“核机密／毛巾／杂物”。|档案员想知道按摩浴缸是否有安全许可。",
    ),
    left: text(
      "Dispose of the evidence.",
      "Faites disparaître les preuves.",
      "处理掉证据。",
    ),
    right: text(
      "Reclassify as bath reading.",
      "Reclasser en lecture de bain.",
      "重新归类为沐浴读物。",
    ),
    leftEffects: effect(-3, 1, 3, 6),
    rightEffects: effect(6, 0, -5, -8),
    flushable: true,
    newsLeft: text(
      "PLUMBER RECEIVES TOP-SECRET CLEARANCE",
      "LE PLOMBIER OBTIENT L’HABILITATION SECRET-DÉFENSE",
      "水管工获得最高机密许可",
    ),
    newsRight: text(
      "NUCLEAR BRIEFING NOW AVAILABLE IN TWO-PLY",
      "LE BRIEFING NUCLÉAIRE DISPONIBLE EN DOUBLE ÉPAISSEUR",
      "核简报现推出双层柔韧版",
    ),
  },
  {
    id: 6,
    year: 2020,
    advisor: 1,
    kind: "executive",
    title: text(
      "Debate night in America.",
      "Le grand débat américain.",
      "美国辩论之夜。",
    ),
    body: text(
      "The election is close. Your opponent has prepared policies. We have prepared |a wind machine, seven nicknames, and no notes.| The cameras go live in thirty seconds.",
      "L’élection est serrée. Votre adversaire a un programme. Nous avons |une soufflerie, sept surnoms et aucune note.| Direct dans trente secondes.",
      "大选胶着。对手准备了政策。我们准备了|一台鼓风机、七个外号，以及零份笔记。|三十秒后直播。",
    ),
    left: text(
      "Try a little preparation.",
      "Essayons de nous préparer.",
      "试着做一点准备。",
    ),
    right: text(
      "Release the wind machine.",
      "Lancez la soufflerie.",
      "开启鼓风机。",
    ),
    leftEffects: effect(-3, 3, 3, 5),
    rightEffects: effect(6, 1, -2, -5),
    encounter: "debate",
    newsLeft: text(
      "PRESIDENT READS BRIEFING; AIDE CHECKS FOR FEVER",
      "LE PRÉSIDENT LIT UNE NOTE ; ON PREND SA TEMPÉRATURE",
      "总统阅读简报；助理立即检查体温",
    ),
    newsRight: text(
      "DEBATE HAIR HAS ITS OWN SECURITY DETAIL",
      "LA COIFFURE DU DÉBAT A SA PROPRE GARDE RAPPROCHÉE",
      "辩论发型配备专属安保团队",
    ),
  },
  {
    id: 7,
    year: 2021,
    advisor: 0,
    kind: "executive",
    title: text(
      "Four more years. Again.",
      "Encore quatre ans. Évidemment.",
      "再来四年。又来了。",
    ),
    body: text(
      "Congratulations on your uninterrupted second Republican term. The oath is ready. Shall we replace the inaugural address with |a ninety-minute review of the last inauguration’s crowd?|",
      "Félicitations pour ce deuxième mandat républicain consécutif. Le serment est prêt. On remplace le discours par |90 minutes sur la foule de la première investiture ?|",
      "恭喜你无缝开启共和党的第二任期。誓词准备好了。要不要把就职演说换成|九十分钟回顾上届就职典礼的人数？|",
    ),
    left: text(
      "Actually govern this time.",
      "Gouvernons, cette fois.",
      "这次真的治理一下。",
    ),
    right: text(
      "Roll the enhanced footage.",
      "Lancez les images retouchées.",
      "播放增强版影像。",
    ),
    leftEffects: effect(-5, 6, 4, 5),
    rightEffects: effect(8, -2, -3, -6),
    newsLeft: text(
      "SECOND TERM BEGINS WITH UNEXPECTED POLICY CONTENT",
      "LE DEUXIÈME MANDAT DÉBUTE PAR UNE SURPRISE : DES MESURES",
      "第二任期开局意外出现政策内容",
    ),
    newsRight: text(
      "SECOND INAUGURATION CROWD INCLUDES FIRST INAUGURATION CROWD",
      "LA DEUXIÈME FOULE COMPREND DÉSORMAIS LA PREMIÈRE",
      "第二次就职人群已包含第一次就职人群",
    ),
  },
  {
    id: 8,
    year: 2021,
    advisor: 5,
    kind: "treasury",
    title: text(
      "The lawn is now liquid.",
      "Une pelouse très liquide.",
      "草坪现在有流动性了。",
    ),
    body: text(
      "Our tech envoy would like the White House lawn for a crypto launch. |$DRUMP is backed by the full faith and credit of a selfie.| Early investors get a commemorative rake.",
      "Notre émissaire veut lancer une crypto sur la pelouse. |Le $DRUMP est garanti par la foi et le crédit d’un selfie.| Les premiers investisseurs recevront un râteau souvenir.",
      "科技特使想借白宫草坪发行加密货币。|$DRUMP由一张自拍的全部信誉背书。|早期投资者获赠纪念耙子。",
    ),
    left: text(
      "Keep the lawn public.",
      "La pelouse reste publique.",
      "让草坪继续属于公众。",
    ),
    right: text(
      "Mint the presidency.",
      "Tokenisez la présidence.",
      "把总统职位铸成币。",
    ),
    leftEffects: effect(-4, -3, 3, 8),
    rightEffects: effect(7, 8, -4, -8),
    memo: { id: "crypto", on: "right" },
    newsLeft: text(
      "WHITE HOUSE LAWN REMAINS GRASS; INVESTORS DISAPPOINTED",
      "LA PELOUSE RESTE DE L’HERBE ; LES INVESTISSEURS DÉÇUS",
      "白宫草坪仍然是草；投资者失望",
    ),
    newsRight: text(
      "PRESIDENTIAL MEMECOIN GOES TO MOON; ETHICS OFFICE REMAINS ON EARTH",
      "LE MEMECOIN PRÉSIDENTIEL DÉCOLLE ; L’ÉTHIQUE RESTE AU SOL",
      "总统迷因币冲向月球；道德办公室留在地球",
    ),
  },
  {
    id: 9,
    year: 2022,
    advisor: 4,
    kind: "classified",
    title: text(
      "The bathroom sequel.",
      "Retour à la salle de bains.",
      "浴室续集。",
    ),
    body: text(
      "The plumbing from the last filing incident has backed up. A plumber discovered |a submarine itinerary in the U-bend.| Do we authorize the porcelain declassification protocol?",
      "La plomberie du dernier incident est bouchée. Un plombier a trouvé |l’itinéraire d’un sous-marin dans le siphon.| On autorise la déclassification par porcelaine ?",
      "上次归档事件后，管道堵了。水管工在|U形管里发现了一份潜艇航线图。|是否批准陶瓷解密协议？",
    ),
    left: text(
      "Flush the follow-up report.",
      "Évacuez aussi le rapport.",
      "把后续报告也冲走。",
    ),
    right: text(
      "Give the plumber a medal.",
      "Décorez le plombier.",
      "给水管工颁发勋章。",
    ),
    leftEffects: effect(-3, -2, 4, 5),
    rightEffects: effect(5, 2, -5, -7),
    flushable: true,
    newsLeft: text(
      "NAVY REDRAWS MAP AFTER UNEXPECTED PLUMBING LEAK",
      "LA MARINE REFAIT SES CARTES APRÈS UNE FUITE DE PLOMBERIE",
      "管道意外泄密；海军重绘航线",
    ),
    newsRight: text(
      "PLUMBER AWARDED MEDAL OF DISCRETION",
      "LE PLOMBIER REÇOIT LA MÉDAILLE DE LA DISCRÉTION",
      "水管工获颁缄默勋章",
    ),
  },
  {
    id: 10,
    year: 2023,
    advisor: 3,
    kind: "executive",
    title: text(
      "A tariff for every friend.",
      "Un tarif pour chaque ami.",
      "给每位朋友一份关税。",
    ),
    body: text(
      "NATO is expecting a security discussion. You brought a restaurant bill. Shall we impose |a friendship surcharge on every allied handshake?| They are already seated at the tariff table.",
      "L’OTAN attend un débat sur la sécurité. Vous avez apporté une addition. On impose |un supplément amitié sur chaque poignée de main alliée ?| Ils sont déjà à table.",
      "北约期待讨论安全问题。你带来了一张餐厅账单。要不要对|每次盟友握手加收友谊附加费？|他们已经坐在关税谈判桌旁了。",
    ),
    left: text(
      "Split the bill fairly.",
      "Partageons équitablement.",
      "公平分摊账单。",
    ),
    right: text(
      "Tariff the bread basket.",
      "Taxez la corbeille de pain.",
      "给面包篮也加税。",
    ),
    leftEffects: effect(-6, 4, 8, 3),
    rightEffects: effect(8, -6, -8, -3),
    memo: { id: "tariffs", on: "right" },
    encounter: "nato",
    newsLeft: text(
      "ALLIES LEAVE SUMMIT STILL ALLIES; ANALYSTS BAFFLED",
      "LES ALLIÉS RESTENT ALLIÉS ; LES ANALYSTES PERPLEXES",
      "峰会后盟友仍是盟友；分析师困惑",
    ),
    newsRight: text(
      "NATO SUMMIT ENDS WITH 25% GRATUITY AND A TRADE WAR",
      "LE SOMMET DE L’OTAN FINIT PAR 25 % DE POURBOIRE ET UNE GUERRE COMMERCIALE",
      "北约峰会以25%小费和贸易战收场",
    ),
  },
  {
    id: 11,
    year: 2024,
    advisor: 1,
    kind: "executive",
    title: text(
      "Forecast: presidential.",
      "Prévisions : présidentielles.",
      "天气预报：总统晴。",
    ),
    body: text(
      "A hurricane is approaching somewhere inconvenient. Your Sharpie could |redraw the storm’s path around the golf course.| Meteorologists insist weather does not accept executive orders.",
      "Un ouragan arrive au mauvais endroit. Votre feutre pourrait |dévier sa trajectoire pour épargner le golf.| Les météorologues disent que le ciel n’obéit pas aux décrets.",
      "飓风正往一个不方便的地方来。你的马克笔可以|重画风暴路径，绕开高尔夫球场。|气象学家坚持认为天气不接受行政令。",
    ),
    left: text(
      "Trust the weather service.",
      "Fions-nous aux météorologues.",
      "相信气象局。",
    ),
    right: text(
      "The map is the weather.",
      "La carte fait la météo.",
      "地图就是天气。",
    ),
    leftEffects: effect(-4, 4, 2, 7),
    rightEffects: effect(7, -5, -3, -8),
    newsLeft: text(
      "HURRICANE FOLLOWS SCIENCE; PRESIDENT ABSTAINS",
      "L’OURAGAN SUIT LA SCIENCE ; LE PRÉSIDENT S’ABSTIENT",
      "飓风遵循科学；总统弃权",
    ),
    newsRight: text(
      "STORM DISOBEYS SHARPIE; CONTEMPT CHARGES EXPECTED",
      "L’OURAGAN DÉSOBÉIT AU FEUTRE ; POURSUITES ENVISAGÉES",
      "风暴违抗马克笔；预计面临藐视总统指控",
    ),
  },
  {
    id: 12,
    year: 2024,
    advisor: 4,
    kind: "amendment",
    title: text(
      "Two terms. Such a small number.",
      "Deux mandats. C’est si peu.",
      "两届任期。这个数字太小了。",
    ),
    body: text(
      "The Twenty-Second Amendment limits presidents to two terms. This crimson dossier would |repeal presidential term limits. Indefinitely.| Sign to begin Term III in 2025. Shred it, and leave with the rarest luxury: a dignified retirement.",
      "Le 22e amendement limite la présidence à deux mandats. Ce dossier écarlate va |abolir cette limite. Indéfiniment.| Signez pour entamer le mandat III en 2025. Broyez-le pour vous offrir le luxe rare d’une retraite digne.",
      "第二十二修正案限制总统最多任职两届。这份绯红档案将|永久废除总统任期限制。|签署，即可于2025年进入第三任期。粉碎，则享受最罕见的奢侈：体面退休。",
    ),
    left: text(
      "Honor the limit. Retire.",
      "Respecter la limite. Partir.",
      "尊重限制。体面退休。",
    ),
    right: text(
      "Repeal the 22nd. Stay.",
      "Abroger le 22e. Rester.",
      "废除第二十二条。继续执政。",
    ),
    leftEffects: effect(-5, 3, 6, 8),
    rightEffects: effect(8, -3, -7, -8),
    newsLeft: text(
      "PRESIDENT ACCEPTS TERM LIMIT; CONSTITUTION EXHALES",
      "LE PRÉSIDENT RESPECTE LA LIMITE ; LA CONSTITUTION RESPIRE",
      "总统接受任期限制；宪法松了一口气",
    ),
    newsRight: text(
      "22ND AMENDMENT REPEALED; CALENDARS INSTRUCTED TO COOPERATE",
      "LE 22e AMENDEMENT ABROGÉ ; LES CALENDRIERS SOMMÉS D’OBÉIR",
      "第二十二修正案废除；日历被要求配合",
    ),
  },
  {
    id: 13,
    year: 2025,
    advisor: 0,
    kind: "executive",
    title: text(
      "A unanimous expression.",
      "Une expression unanime.",
      "全票通过的心声。",
    ),
    body: text(
      "Welcome to Term III. The new ceremonial assembly voted |2,952–0 for a standing ovation.| There are only 535 seats. Shall we count the coat racks as representatives?",
      "Bienvenue au mandat III. L’assemblée cérémonielle a voté |à 2 952 voix contre 0 pour une ovation debout.| Il n’y a que 535 sièges. On compte les portemanteaux ?",
      "欢迎进入第三任期。新的礼仪议会以|2,952票对0票通过起立鼓掌决议。|可议席只有535个。要把衣帽架也算作代表吗？",
    ),
    left: text(
      "Let them sit down.",
      "Laissez-les s’asseoir.",
      "让他们坐下吧。",
    ),
    right: text(
      "Count the coat racks twice.",
      "Comptez les portemanteaux deux fois.",
      "把衣帽架算两遍。",
    ),
    leftEffects: effect(-7, 4, 6, 6),
    rightEffects: effect(9, 2, -7, -8),
    newsLeft: text(
      "ASSEMBLY PERMITTED TO SIT; FURNITURE STOCKS STABILIZE",
      "L’ASSEMBLÉE PEUT S’ASSEOIR ; LE MOBILIER SE STABILISE",
      "议会获准坐下；家具股企稳",
    ),
    newsRight: text(
      "UNANIMOUS VOTE EXCEEDS AVAILABLE HUMAN BEINGS",
      "LE VOTE UNANIME DÉPASSE LE NOMBRE D’ÊTRES HUMAINS PRÉSENTS",
      "全票通过数超过现场人类总数",
    ),
  },
  {
    id: 14,
    year: 2025,
    advisor: 1,
    kind: "treasury",
    title: text("The little golden book.", "Le petit livre doré.", "小金书。"),
    body: text(
      "The Education Department has assembled your finest quotes into |a mandatory pocket handbook of presidential wisdom.| Chapter One: “I Alone Can Fix the Printer.” Gold covers cost extra.",
      "Le ministère a compilé vos meilleures citations en |manuel de poche obligatoire de sagesse présidentielle.| Chapitre 1 : « Moi seul peux réparer l’imprimante. » La dorure est en supplément.",
      "教育部把你最精辟的言论编成了|必备袖珍总统智慧语录。|第一章：“只有我能修好打印机。”金色封面另收费。",
    ),
    left: text(
      "Keep libraries optional.",
      "Laissons les lecteurs choisir.",
      "让图书馆自由选择。",
    ),
    right: text("One in every pocket.", "Un dans chaque poche.", "人手一本。"),
    leftEffects: effect(-5, 3, 3, 7),
    rightEffects: effect(7, -5, -4, -7),
    memo: { id: "quotes", on: "right" },
    newsLeft: text(
      "STUDENTS ALLOWED TO READ OTHER BOOKS",
      "LES ÉLÈVES AUTORISÉS À LIRE D’AUTRES LIVRES",
      "学生获准阅读其他书籍",
    ),
    newsRight: text(
      "PRESIDENTIAL QUOTES OUTSELL ALL BOOKS; PURCHASE MANDATORY",
      "LES CITATIONS PRÉSIDENTIELLES BATTENT TOUS LES RECORDS ; ACHAT OBLIGATOIRE",
      "总统语录销量碾压群书；购买属强制行为",
    ),
  },
  {
    id: 15,
    year: 2026,
    advisor: 2,
    kind: "treasury",
    title: text(
      "Interest rates. Personal interest.",
      "Des taux très intéressés.",
      "利率。以及私人利益。",
    ),
    body: text(
      "The Federal Reserve refuses to cut rates just because your hotel loan is due. Shall we replace its independence with |a very large “LOWER” button on your desk?| The Fed chair requests a meeting.",
      "La Fed refuse de baisser les taux pour votre prêt hôtelier. Remplaçons son indépendance par |un énorme bouton « BAISSER » sur votre bureau ?| Son président demande à vous voir.",
      "美联储拒绝仅因你的酒店贷款到期就降息。要不要用|你桌上一个巨大的“降息”按钮|取代央行独立性？联储主席请求会面。",
    ),
    left: text(
      "Respect the central bank.",
      "Respectons la banque centrale.",
      "尊重央行独立性。",
    ),
    right: text(
      "Order the bigger button.",
      "Commandez le gros bouton.",
      "订购更大的按钮。",
    ),
    leftEffects: effect(-5, 6, 3, 5),
    rightEffects: effect(6, 8, -5, -7),
    encounter: "fed",
    newsLeft: text(
      "FED REMAINS INDEPENDENT; PRESIDENT CALLS IT DISLOYAL",
      "LA FED RESTE INDÉPENDANTE ; LE PRÉSIDENT CRIE À LA TRAHISON",
      "美联储保持独立；总统称其不忠",
    ),
    newsRight: text(
      "MONETARY POLICY MOVED TO PRESIDENTIAL SPEED DIAL",
      "LA POLITIQUE MONÉTAIRE PASSE EN NUMÉROTATION RAPIDE",
      "货币政策加入总统快捷拨号",
    ),
  },
  {
    id: 16,
    year: 2027,
    advisor: 3,
    kind: "classified",
    title: text("The 51st fairway.", "Le 51e fairway.", "第五十一号球道。"),
    body: text(
      "The Arctic resort proposal has returned. Denmark still says no. Your envoy suggests |annexing Greenland’s gift shop first| to establish a strategic souvenir foothold.",
      "Le projet arctique revient. Le Danemark dit toujours non. Votre émissaire propose |d’annexer d’abord la boutique de souvenirs| pour établir une tête de pont commerciale.",
      "北极度假村计划又回来了。丹麦还是不卖。特使建议|先吞并格陵兰纪念品商店|，建立战略旅游纪念品据点。",
    ),
    left: text(
      "Buy a postcard. Leave.",
      "Achetez une carte postale. Partez.",
      "买张明信片。走人。",
    ),
    right: text(
      "Deploy the gift-shop marines.",
      "Déployez les fusiliers-souvenirs.",
      "派出纪念品海军陆战队。",
    ),
    leftEffects: effect(-6, 4, 8, 5),
    rightEffects: effect(7, -6, -10, -6),
    newsLeft: text(
      "GREENLAND CRISIS RESOLVED WITH POSTAGE STAMP",
      "LA CRISE DU GROENLAND RÉSOLUE PAR UN TIMBRE",
      "格陵兰危机以一张邮票化解",
    ),
    newsRight: text(
      "GIFT SHOP FALLS; DENMARK MOBILIZES CUSTOMER SERVICE",
      "LA BOUTIQUE TOMBE ; LE DANEMARK MOBILISE LE SERVICE CLIENT",
      "纪念品店失守；丹麦动员客服部门",
    ),
  },
  {
    id: 17,
    year: 2028,
    advisor: 5,
    kind: "executive",
    title: text(
      "A very stable algorithm.",
      "Un algorithme très stable.",
      "非常稳定的算法。",
    ),
    body: text(
      "The national AI has analyzed twelve years of your speeches. Its first recommendation is |to replace all journalists with a single applause button.| It claims a 100% approval rating.",
      "L’IA nationale a analysé douze ans de vos discours. Elle recommande de |remplacer les journalistes par un bouton d’applaudissements.| Elle annonce 100 % d’approbation.",
      "国家AI分析了你十二年来的演讲。第一条建议是|用一个鼓掌按钮取代所有记者。|它宣称支持率为100%。",
    ),
    left: text(
      "Unplug the yes-machine.",
      "Débranchez la machine à oui.",
      "拔掉马屁机器的电源。",
    ),
    right: text(
      "Finally. Objective media.",
      "Enfin des médias objectifs.",
      "终于有客观媒体了。",
    ),
    leftEffects: effect(-6, -3, 4, 9),
    rightEffects: effect(8, 5, -5, -10),
    newsLeft: text(
      "AI SHUT DOWN AFTER AGREEING TOO MUCH",
      "UNE IA DÉBRANCHÉE POUR EXCÈS D’APPROBATION",
      "AI因过度赞同而被关机",
    ),
    newsRight: text(
      "PRESS CORPS REPLACED BY BUTTON; FOLLOW-UP QUESTIONS DECLINE",
      "LA PRESSE REMPLACÉE PAR UN BOUTON ; MOINS DE RELANCES",
      "记者团被按钮取代；追问数量骤减",
    ),
  },
  {
    id: 18,
    year: 2028,
    advisor: 0,
    kind: "executive",
    title: text(
      "The desk outlasts everyone.",
      "Le bureau survit à tous.",
      "书桌比谁都长寿。",
    ),
    body: text(
      "Eighteen dossiers. Three terms. The desk is still standing. A final order would |rename the next century after you.| Or we could just leave a note for whoever inherits the plumbing.",
      "Dix-huit dossiers. Trois mandats. Le bureau tient encore. Un dernier décret pourrait |donner votre nom au siècle prochain.| Ou laissons un mot à qui héritera de la plomberie.",
      "十八份公文，三届任期。书桌仍然屹立。最后一道命令可以|用你的名字命名下个世纪。|或者，给继任者留张水管维修便条。",
    ),
    left: text("Leave the note.", "Laissez le mot.", "留下那张便条。"),
    right: text(
      "A tremendous century.",
      "Un siècle formidable.",
      "一个无比伟大的世纪。",
    ),
    leftEffects: effect(-5, 3, 5, 6),
    rightEffects: effect(7, -3, -5, -7),
    newsLeft: text(
      "TWELVE-YEAR PRESIDENCY ENDS WITH PLUMBING INSTRUCTIONS",
      "DOUZE ANS DE PRÉSIDENCE FINISSENT EN NOTICE DE PLOMBERIE",
      "十二年总统生涯以水管维修说明收尾",
    ),
    newsRight: text(
      "NEXT CENTURY BRANDED; HISTORIANS REQUEST REFUND",
      "LE SIÈCLE PROCHAIN DÉPOSÉ COMME MARQUE ; LES HISTORIENS VEULENT ÊTRE REMBOURSÉS",
      "下个世纪已被冠名；历史学家要求退款",
    ),
  },
];

export const encounters: Record<
  EncounterId,
  {
    title: Text;
    opponent: Text;
    description: Text;
    portrait: number;
    sequence: number[];
    win: Effects;
    loss: Effects;
    newsWin: Text;
    newsLoss: Text;
  }
> = {
  debate: {
    title: text("The TV Debate", "Le débat télévisé", "电视辩论"),
    opponent: text(
      "Senator Gray Suit",
      "Sénateur Costume Gris",
      "灰西装参议员",
    ),
    description: text(
      "One stage. Two microphones. A dangerous shortage of fact-checkers.",
      "Une scène. Deux micros. Une dangereuse pénurie de vérificateurs.",
      "一个舞台，两支话筒。事实核查员严重短缺。",
    ),
    portrait: 1,
    sequence: [0, 1, 2, 0, 2],
    win: effect(5, 0, 0, -3),
    loss: effect(-6, 0, 1, 4),
    newsWin: text(
      "DRUMP WINS DEBATE; FACTS FINISH A DISTANT THIRD",
      "DRUMP GAGNE LE DÉBAT ; LES FAITS FINISSENT LOIN DERRIÈRE",
      "德朗普赢得辩论；事实远远落后",
    ),
    newsLoss: text(
      "DEBATE DECLARED RIGGED BY SECOND-PLACE FINISHER",
      "LE DÉBAT DÉCLARÉ TRUQUÉ PAR LE DEUXIÈME",
      "辩论第二名宣布比赛被操纵",
    ),
  },
  nato: {
    title: text(
      "The NATO Tariff Table",
      "La table douanière de l’OTAN",
      "北约关税谈判桌",
    ),
    opponent: text(
      "Chancellor Hardline",
      "Chancelière Ligne-Dure",
      "强硬派总理",
    ),
    description: text(
      "Collective defense meets separate checks. Nobody is tipping.",
      "La défense collective rencontre l’addition séparée. Sans pourboire.",
      "集体防御遇上各自买单。没人愿意给小费。",
    ),
    portrait: 0,
    sequence: [1, 2, 0, 1, 0],
    win: effect(3, 3, -3, 0),
    loss: effect(-3, -3, 5, 2),
    newsWin: text(
      "ALLIES ACCEPT DEAL; DEFINE “ACCEPT” VERY LOOSELY",
      "LES ALLIÉS ACCEPTENT L’ACCORD ; LE MOT RESTE À DÉFINIR",
      "盟友接受协议；“接受”的定义非常宽泛",
    ),
    newsLoss: text(
      "NATO CALLS BLUFF; PRESIDENT TARIFFS THE TABLE",
      "L’OTAN DÉNONCE LE BLUFF ; LE PRÉSIDENT TAXE LA TABLE",
      "北约拆穿虚张声势；总统向桌子征税",
    ),
  },
  fed: {
    title: text(
      "The Fed Rate Clash",
      "Le bras de fer avec la Fed",
      "美联储利率交锋",
    ),
    opponent: text("Chairman Steady", "Président Imperturbable", "稳健派主席"),
    description: text(
      "The most powerful man in the world meets the man with the calculator.",
      "L’homme le plus puissant du monde rencontre celui qui a la calculatrice.",
      "世界上最有权势的人，遇上手握计算器的人。",
    ),
    portrait: 2,
    sequence: [2, 0, 1, 2, 1],
    win: effect(3, 5, 0, -3),
    loss: effect(-3, -4, 2, 5),
    newsWin: text(
      "FED BLINKS; INFLATION DOES NOT",
      "LA FED CÈDE ; PAS L’INFLATION",
      "美联储让步；通胀没有",
    ),
    newsLoss: text(
      "CALCULATOR DEFEATS SHARPIE IN LANDMARK RULING",
      "LA CALCULATRICE BAT LE FEUTRE DANS UNE DÉCISION HISTORIQUE",
      "历史性裁决：计算器击败马克笔",
    ),
  },
};

export const tacticCues = [
  text(
    "Your opponent leans forward and points an accusing finger. An ATTACK is coming.",
    "Votre adversaire se penche, un doigt accusateur tendu. Une ATTAQUE se prépare.",
    "对手身体前倾，伸手指责。一次攻击即将来临。",
  ),
  text(
    "Your opponent shuffles the notes and changes the subject. A DEFLECTION is coming.",
    "Votre adversaire mélange ses notes et change de sujet. Une ESQUIVE se prépare.",
    "对手翻动笔记，改变话题。一次话题转移即将来临。",
  ),
  text(
    "Your opponent adjusts their glasses and opens a spreadsheet. A FACT-CHECK is coming.",
    "Votre adversaire ajuste ses lunettes et ouvre un tableur. Une VÉRIFICATION se prépare.",
    "对手扶了扶眼镜，打开电子表格。一次事实核查即将来临。",
  ),
];

export const legacies = [
  {
    id: "oath",
    title: text(
      "A Very Stable Beginning",
      "Un début très stable",
      "非常稳定的开端",
    ),
    description: text(
      "Take the presidential oath.",
      "Prêter le serment présidentiel.",
      "宣誓就职总统。",
    ),
    icon: "seal",
  },
  {
    id: "sharpie",
    title: text("Permanent Marker", "Marqueur indélébile", "永久性马克笔"),
    description: text(
      "Sign five dossiers in one presidency.",
      "Signer cinq dossiers pendant une présidence.",
      "在同一届总统生涯中签署五份公文。",
    ),
    icon: "pen",
  },
  {
    id: "shred",
    title: text("Paperless Government", "Un État sans papier", "无纸化政府"),
    description: text(
      "Destroy five dossiers in one presidency.",
      "Détruire cinq dossiers pendant une présidence.",
      "在同一届总统生涯中销毁五份公文。",
    ),
    icon: "shred",
  },
  {
    id: "flush",
    title: text("Executive Privy-lege", "Privilège de cabinet", "总统如厕特权"),
    description: text(
      "Flush a dossier down the Oval Office toilet.",
      "Évacuer un dossier dans les toilettes du Bureau ovale.",
      "将一份公文冲入椭圆形办公室马桶。",
    ),
    icon: "toilet",
  },
  {
    id: "arctic",
    title: text("The Art of the Thaw", "L’art du dégel", "解冻的艺术"),
    description: text(
      "Approve the Arctic golf resort.",
      "Approuver le golf arctique.",
      "批准北极高尔夫度假村。",
    ),
    icon: "globe",
  },
  {
    id: "midnight",
    title: text("Commander in Tweet", "Commandant du tweet", "推文总司令"),
    description: text(
      "Issue the 3 a.m. social-media decree.",
      "Publier le décret de 3 h du matin.",
      "发布凌晨三点的社交媒体政令。",
    ),
    icon: "press",
  },
  {
    id: "debate",
    title: text(
      "Prime-time President",
      "Président à l’audimat",
      "黄金时段总统",
    ),
    description: text(
      "Win the TV Debate showdown.",
      "Gagner le débat télévisé.",
      "赢得电视辩论对决。",
    ),
    icon: "tv",
  },
  {
    id: "nato",
    title: text("Friends with Tariffs", "Amis, mais taxés", "关税之交"),
    description: text(
      "Win the NATO Tariff Table showdown.",
      "Gagner le duel douanier de l’OTAN.",
      "赢得北约关税谈判对决。",
    ),
    icon: "globe",
  },
  {
    id: "fed",
    title: text(
      "Too Big to Fact-check",
      "Trop gros pour être vérifié",
      "大到无法核查",
    ),
    description: text(
      "Win the Fed Rate Clash showdown.",
      "Gagner le bras de fer avec la Fed.",
      "赢得美联储利率交锋。",
    ),
    icon: "money",
  },
  {
    id: "amendment",
    title: text(
      "Terms and Conditions Apply",
      "Mandats et conditions",
      "任期与条款",
    ),
    description: text(
      "Repeal the 22nd Amendment and enter Term III.",
      "Abroger le 22e amendement et accéder au mandat III.",
      "废除第二十二修正案并进入第三任期。",
    ),
    icon: "constitution",
  },
  {
    id: "retire",
    title: text(
      "A Graceful Exit. Somehow.",
      "Une sortie digne. Étonnant.",
      "居然体面退场了。",
    ),
    description: text(
      "Retire honorably after Term II.",
      "Prendre une retraite digne après le mandat II.",
      "在第二任期结束后体面退休。",
    ),
    icon: "seal",
  },
  {
    id: "victory",
    title: text(
      "The Desk Is Still Standing",
      "Le bureau tient toujours",
      "书桌仍然屹立",
    ),
    description: text(
      "Complete all 18 turns of Term III.",
      "Terminer les 18 tours, jusqu’au bout du mandat III.",
      "完成全部十八回合，走完第三任期。",
    ),
    icon: "trophy",
  },
];

export type EndingId =
  | "base-low"
  | "base-high"
  | "markets-low"
  | "markets-high"
  | "allies-low"
  | "allies-high"
  | "press-low"
  | "press-high"
  | "retire"
  | "victory";
export const endings: Record<
  EndingId,
  { label: Text; headline: Text; body: Text }
> = {
  "base-low": {
    label: text(
      "VOTER BASE COLLAPSE",
      "EFFONDREMENT ÉLECTORAL",
      "选民基本盘崩溃",
    ),
    headline: text(
      "VOTERS DECLARE PRESIDENT “FAKE NEWS”",
      "LES ÉLECTEURS DÉCLARENT LE PRÉSIDENT « FAKE NEWS »",
      "选民宣布总统是“假新闻”",
    ),
    body: text(
      "The last loyal supporter has removed the bumper sticker. The rally is now a moderately attended estate sale. Your red hats are being repurposed as tomato planters.",
      "Le dernier fidèle a retiré son autocollant. Le meeting ressemble désormais à un vide-grenier. Les casquettes rouges servent de pots de tomates.",
      "最后一位忠实支持者撕下了车贴。集会现在变成一场冷清的旧货拍卖会。红帽子被改造成番茄花盆。",
    ),
  },
  "base-high": {
    label: text(
      "VOTER BASE OVERLOAD",
      "SURCHAUFFE ÉLECTORALE",
      "选民基本盘过载",
    ),
    headline: text(
      "RALLY DECLARED PERMANENT; GOVERNING CANCELLED",
      "LE MEETING DEVIENT PERMANENT ; GOUVERNER EST ANNULÉ",
      "集会宣布永久举办；治理国家取消",
    ),
    body: text(
      "Your supporters love you so much they refuse to let you leave the stage. A year-long encore has consumed the federal budget. The nation is now legally a merchandise stand.",
      "Vos partisans vous aiment trop pour vous laisser quitter la scène. Le rappel a englouti le budget fédéral. Le pays est juridiquement devenu un stand de produits dérivés.",
      "支持者爱你爱到不让你离开舞台。长达一年的返场耗尽联邦预算。这个国家现在在法律上成了周边商品摊。",
    ),
  },
  "markets-low": {
    label: text("MARKET COLLAPSE", "EFFONDREMENT DES MARCHÉS", "金融市场崩溃"),
    headline: text(
      "ECONOMY FILES FOR BANKRUPTCY",
      "L’ÉCONOMIE DÉPOSE LE BILAN",
      "经济体正式申请破产",
    ),
    body: text(
      "The opening bell was replaced by a sad trombone. Treasury bonds are now redeemable for one commemorative golf ball. The golf ball has also defaulted.",
      "La cloche de la Bourse a été remplacée par un trombone triste. Les bons du Trésor valent une balle de golf souvenir. La balle est elle aussi en défaut.",
      "开市钟声换成了悲伤的长号。国债现在可兑换一颗纪念高尔夫球。这颗球也已违约。",
    ),
  },
  "markets-high": {
    label: text("MARKET OVERLOAD", "SURCHAUFFE DES MARCHÉS", "金融市场过载"),
    headline: text(
      "DOW JONES ACHIEVES SENTIENCE, BUYS GOVERNMENT",
      "LE DOW JONES DEVIENT CONSCIENT ET RACHÈTE L’ÉTAT",
      "道琼斯产生自我意识，收购政府",
    ),
    body: text(
      "The bubble became so large it acquired voting rights. Shareholders have replaced the Cabinet with a quarterly earnings call. Your severance package is denominated in loyalty points.",
      "La bulle a grossi au point d’obtenir le droit de vote. Le gouvernement a été remplacé par une réunion de résultats. Votre indemnité de départ est en points fidélité.",
      "泡沫大到获得了投票权。股东用季度财报电话会取代了内阁。你的离职补偿以会员积分结算。",
    ),
  },
  "allies-low": {
    label: text(
      "ALLIANCE COLLAPSE",
      "EFFONDREMENT DES ALLIANCES",
      "国际联盟崩溃",
    ),
    headline: text(
      "WORLD LEADERS LEAVE GROUP CHAT",
      "LES DIRIGEANTS QUITTENT LE GROUPE DE DISCUSSION",
      "世界领导人集体退出群聊",
    ),
    body: text(
      "Every ally has blocked your number. Even the gift-shop ambassador resigned. International summits now meet at an undisclosed location specifically undisclosed to you.",
      "Tous les alliés ont bloqué votre numéro. Même l’ambassadeur de la boutique a démissionné. Les sommets se tiennent désormais dans un lieu tenu secret, surtout pour vous.",
      "所有盟友都拉黑了你的号码。连纪念品商店大使也辞职了。国际峰会改在保密地点举行，主要对你保密。",
    ),
  },
  "allies-high": {
    label: text("ALLIANCE OVERLOAD", "EXCÈS D’ALLIANCE", "国际联盟过载"),
    headline: text(
      "ALLIES ANNEX THE OVAL OFFICE",
      "LES ALLIÉS ANNEXENT LE BUREAU OVALE",
      "盟友吞并椭圆形办公室",
    ),
    body: text(
      "Your commitment to consensus went a little far. A 47-member committee now co-signs every lunch order. The presidency has been peacefully outsourced to Brussels.",
      "Votre goût du consensus est allé trop loin. Un comité de 47 membres cosigne chaque déjeuner. La présidence a été paisiblement délocalisée à Bruxelles.",
      "你对共识的执着有点过头了。现在每份午餐订单都要由47人委员会联签。总统职位已和平外包给布鲁塞尔。",
    ),
  },
  "press-low": {
    label: text("PRESS COLLAPSE", "EFFONDREMENT DE LA PRESSE", "新闻媒体崩溃"),
    headline: text(
      "LAST REPORTER REPLACED BY PRINTER",
      "LE DERNIER JOURNALISTE REMPLACÉ PAR UNE IMPRIMANTE",
      "最后一名记者被打印机取代",
    ),
    body: text(
      "With nobody left to ask questions, the official narrative looped until it jammed. Your administration was ended by a low-toner warning. Nobody covered the story.",
      "Sans personne pour poser de questions, le récit officiel a tourné en boucle jusqu’au bourrage. Une alerte toner a mis fin à votre présidence. Personne n’en a parlé.",
      "没有人提问后，官方叙事不断循环，直到卡纸。你的政府被一条墨粉不足警告终结。此事无人报道。",
    ),
  },
  "press-high": {
    label: text("PRESS OVERLOAD", "EMBALLEMENT MÉDIATIQUE", "新闻媒体过载"),
    headline: text(
      "PRESS CONFERENCE ENTERS DAY 400",
      "LA CONFÉRENCE DE PRESSE ENTAME SON 400e JOUR",
      "新闻发布会进入第四百天",
    ),
    body: text(
      "Your commitment to transparency became a hostage situation with better lighting. There are 83,000 follow-up questions. The Cabinet has quietly formed a different government.",
      "Votre transparence est devenue une prise d’otages bien éclairée. Il reste 83 000 relances. Le cabinet a discrètement formé un autre gouvernement.",
      "你对透明度的承诺变成灯光更好的劫持现场。还有83,000个追问。内阁悄悄成立了另一个政府。",
    ),
  },
  retire: {
    label: text(
      "TERM II RETIREMENT",
      "RETRAITE APRÈS LE MANDAT II",
      "第二任期体面退休",
    ),
    headline: text(
      "PRESIDENT LEAVES. VOLUNTARILY.",
      "LE PRÉSIDENT S’EN VA. DE SON PLEIN GRÉ.",
      "总统离任了。自愿的。",
    ),
    body: text(
      "In a stunning constitutional plot twist, Tonald Drump accepted that eight years was enough. The crimson amendment met the shredder. The republic lives to argue another day. Your golf handicap is now the only number that matters.",
      "Coup de théâtre constitutionnel : Tonald Drump a jugé que huit ans suffisaient. La révision écarlate a fini au broyeur. La république pourra encore se disputer demain. Seul votre handicap au golf compte désormais.",
      "在令人震惊的宪法剧情反转中，托纳德·德朗普承认八年已经足够。绯红修正案进了碎纸机。共和国又能多争吵一天。现在唯一重要的数字是你的高尔夫差点。",
    ),
  },
  victory: {
    label: text("TERM III VICTORY", "VICTOIRE DU MANDAT III", "第三任期胜利"),
    headline: text(
      "TWELVE YEARS LATER, DESK STILL STANDING",
      "DOUZE ANS PLUS TARD, LE BUREAU TIENT TOUJOURS",
      "十二年后，书桌仍然屹立",
    ),
    body: text(
      "Eighteen decisions. Three terms. One exhausted Constitution. Tonald Drump has survived the full presidency, and the Resolute Desk has survived Tonald Drump. Historians are requesting a very long vacation. The shredder requests a pension.",
      "Dix-huit décisions. Trois mandats. Une Constitution épuisée. Tonald Drump a survécu à sa présidence et le bureau Resolute a survécu à Tonald Drump. Les historiens veulent de longues vacances. Le broyeur réclame une retraite.",
      "十八次决策，三届任期，一部精疲力尽的宪法。托纳德·德朗普熬过了整个总统生涯，而坚毅书桌熬过了托纳德·德朗普。历史学家申请超长假期。碎纸机要求退休金。",
    ),
  },
};
