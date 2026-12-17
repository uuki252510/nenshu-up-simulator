import { INCOME_OPTIONS } from "./options";
import type { SimulatorInput } from "./simulator";

export interface RecruitService {
  slug: string;
  name: string;
  description: string;
  strengths: [string, string, string];
  ctaLabel: string;
  /** true: ASP計測リンク(提携承認済み) / false: 公式サイトへの直リンク(未提携) */
  isAffiliate: boolean;
  /** 遷移先URL。提携承認が下りた枠から順にASPリンクへ差し替える */
  url: string;
}

export const SERVICES: Record<string, RecruitService> = {
  bizreach: {
    slug: "bizreach",
    name: "ビズリーチ",
    description: "スカウト型のハイクラス転職サイト",
    strengths: [
      "管理職・専門職などハイクラス求人が中心",
      "企業やヘッドハンターからスカウトが届く",
      "職務経歴書を登録して待つ使い方ができる",
    ],
    ctaLabel: "公式サイトを見る",
    isAffiliate: false,
    url: "https://www.bizreach.jp/",
  },
  "recruit-direct-scout": {
    slug: "recruit-direct-scout",
    name: "リクルートダイレクトスカウト",
    description: "リクルートが運営するハイクラス向けスカウトサービス",
    strengths: [
      "登録・利用が無料",
      "ヘッドハンターに転職活動を任せられる",
      "高年収帯の求人が豊富",
    ],
    ctaLabel: "公式サイトを見る",
    isAffiliate: false,
    url: "https://directscout.recruit.co.jp/",
  },
  "at-projin": {
    slug: "at-projin",
    name: "＠PRO人",
    description: "IT・Web・ゲーム業界専門、未経験からのIT転職に強い転職エージェント",
    strengths: [
      "IT/Web/ゲーム求人に特化",
      "未経験からのIT転職に対応",
      "年収アップ率82%の実績(公式サイトより)",
    ],
    ctaLabel: "無料でキャリア相談する",
    isAffiliate: true,
    url: "https://px.a8.net/svt/ejp?a8mat=3N8DIR+4ASQ2A+4GWI+BZVU9",
  },
  miidas: {
    slug: "miidas",
    name: "ミイダス",
    description: "市場価値診断からはじめられる転職アプリ",
    strengths: [
      "質問に答えるだけで想定年収がわかる",
      "企業から面接確約オファーが届く",
      "診断だけの利用もできる",
    ],
    ctaLabel: "無料で市場価値を診断",
    isAffiliate: false,
    url: "https://miidas.jp/",
  },
  "rikunabi-next": {
    slug: "rikunabi-next",
    name: "リクナビNEXT",
    description: "リクルートが運営する転職サイト",
    strengths: [
      "掲載求人数が多い",
      "リモートワークなど働き方の条件で検索できる",
      "自己分析ツールを無料で使える",
    ],
    ctaLabel: "求人を見る",
    isAffiliate: false,
    url: "https://next.rikunabi.com/",
  },
  "leverwell-kango": {
    slug: "leverwell-kango",
    name: "レバウェル看護",
    description: "看護師向けの転職支援サービス",
    strengths: [
      "看護師求人に特化",
      "職場の内部情報にくわしい",
      "夜勤・働き方の相談ができる",
    ],
    ctaLabel: "公式サイトを見る",
    isAffiliate: false,
    url: "https://kango-oshigoto.jp/",
  },
  "job-medley": {
    slug: "job-medley",
    name: "ジョブメドレー",
    description: "医療・介護・福祉に特化した求人サイト",
    strengths: [
      "医療・介護職の求人数が多い",
      "スカウトが届く",
      "自分のペースで応募できる",
    ],
    ctaLabel: "求人を見る",
    isAffiliate: false,
    url: "https://job-medley.com/",
  },
  "pharma-staff": {
    slug: "pharma-staff",
    name: "ファルマスタッフ",
    description: "薬剤師向けの転職支援サービス",
    strengths: [
      "薬剤師求人に特化",
      "調剤薬局・病院・企業に対応",
      "派遣・パートの相談もできる",
    ],
    ctaLabel: "無料で登録する",
    isAffiliate: true,
    url: "https://px.a8.net/svt/ejp?a8mat=4B9VHE+DFG1J6+276A+5ZEMQ",
  },
  "leverwell-kaigo": {
    slug: "leverwell-kaigo",
    name: "レバウェル介護",
    description: "介護職向けの転職支援サービス",
    strengths: [
      "介護職の求人に特化",
      "資格取得の相談ができる",
      "未経験・無資格の求人もある",
    ],
    ctaLabel: "公式サイトを見る",
    isAffiliate: false,
    url: "https://job.kiracare.jp/",
  },
  yumecari: {
    slug: "yumecari",
    name: "ユメキャリ転職エージェント",
    description: "大手企業の人事経験者が転職をサポートする転職エージェント",
    strengths: [
      "登録・利用が無料",
      "中途採用の転職を中心に支援",
      "書類や面接の準備を相談できる",
    ],
    ctaLabel: "無料で転職相談する",
    isAffiliate: true,
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792991&pid=892778975",
  },
  "ageless-agent": {
    slug: "ageless-agent",
    name: "エイジレスエージェント",
    description: "40代以上のIT人材向けの転職エージェント",
    strengths: [
      "40〜50代のIT人材の転職支援に特化",
      "ITコンサル・PM・PMO経験者向けの求人",
      "ミドル・シニア層の転職を相談できる",
    ],
    ctaLabel: "無料でキャリア相談する",
    isAffiliate: true,
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792991&pid=892778977",
  },
  "tenshoku-kaigi": {
    slug: "tenshoku-kaigi",
    name: "転職会議",
    description: "企業の口コミを見ながら求人を探せる転職サイト",
    strengths: [
      "社員・元社員の口コミで職場の様子がわかる",
      "年収や働き方の口コミも見られる",
      "会員登録は無料",
    ],
    ctaLabel: "口コミを見る",
    isAffiliate: true,
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792991&pid=892778978",
  },
};

/**
 * コラム記事の下に出す転職サービス(2件)。記事の slug の語で決める。
 * 先に当てはまったものを使う。どれにも当てはまらなければ既定の組み合わせ。
 */
const ARTICLE_RULES: { match: RegExp; slugs: [string, string] }[] = [
  { match: /kangoshi/, slugs: ["leverwell-kango", "job-medley"] },
  { match: /yakuzaishi/, slugs: ["pharma-staff", "job-medley"] },
  { match: /kaigoshoku/, slugs: ["leverwell-kaigo", "job-medley"] },
  { match: /hoikushi/, slugs: ["job-medley", "yumecari"] },
  { match: /enjinia|it-mikeiken|puroguramingu/, slugs: ["at-projin", "yumecari"] },
  { match: /^(40dai|50dai|60dai)/, slugs: ["yumecari", "tenshoku-kaigi"] },
  { match: /kanrishoku|consul|kinyu|gogakuryoku/, slugs: ["yumecari", "bizreach"] },
];

export function recommendForArticle(slug: string): RecruitService[] {
  const rule = ARTICLE_RULES.find((r) => r.match.test(slug));
  const slugs = rule ? rule.slugs : ["yumecari", "tenshoku-kaigi"];
  return slugs.map((s) => SERVICES[s]);
}

export function getServiceBySlug(slug: string): RecruitService | undefined {
  return SERVICES[slug];
}

/**
 * 出し分けルール(優先順):
 * 医療系職種(看護師/薬剤師/介護職) > 現在年収800万円以上 > 40代以上のIT・Web > 働き方を変えたい > IT・Web > デフォルト
 */
const OVER_40 = ["41-50", "51+"];

export function recommendServices(input: SimulatorInput): RecruitService[] {
  const median =
    INCOME_OPTIONS.find((o) => o.value === input.income)?.median ?? 0;

  let slugs: string[];
  if (input.occupation === "nurse") {
    slugs = ["leverwell-kango", "job-medley", "rikunabi-next"];
  } else if (input.occupation === "pharmacist") {
    slugs = ["pharma-staff", "job-medley", "rikunabi-next"];
  } else if (input.occupation === "care-worker") {
    slugs = ["leverwell-kaigo", "job-medley", "rikunabi-next"];
  } else if (median >= 900) {
    // 800〜1000万円帯以上
    slugs = ["bizreach", "recruit-direct-scout", "at-projin"];
  } else if (input.industry === "it-web" && OVER_40.includes(input.age)) {
    // 40代以上のIT人材
    slugs = ["ageless-agent", "at-projin", "bizreach"];
  } else if (input.reasons.includes("work-style")) {
    slugs = ["yumecari", "tenshoku-kaigi", "miidas"];
  } else if (input.industry === "it-web") {
    slugs = ["at-projin", "yumecari", "bizreach"];
  } else {
    slugs = ["yumecari", "miidas", "tenshoku-kaigi"];
  }
  return slugs.map((s) => SERVICES[s]);
}
