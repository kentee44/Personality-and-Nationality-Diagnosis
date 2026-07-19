import React, { useState, useEffect, Component } from "react";

const BASE_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
  body{font-family:'Noto Sans JP',sans-serif;color:#1e293b;min-height:100vh;overflow-x:hidden;-webkit-font-smoothing:antialiased}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes popIn{0%{opacity:0;transform:scale(.88)}65%{transform:scale(1.04)}100%{opacity:1;transform:scale(1)}}
  @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  button{cursor:pointer;border:none;background:none;font-family:'Noto Sans JP',sans-serif;-webkit-tap-highlight-color:transparent}
  ::-webkit-scrollbar{width:3px}
  ::-webkit-scrollbar-track{background:rgba(0,0,0,.04)}
  ::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:2px}
`;

const LIGHT_BG="#F8FAFC",LIGHT_CARD="#FFFFFF",LIGHT_BORDER="rgba(0,0,0,0.08)",LIGHT_TEXT="#1e293b",LIGHT_MUTED="#64748b",LIGHT_SUBTLE="#94a3b8";

const QUESTIONS=[
  {id:1,dim:"PDI",simple:true, reverse:false,text:"目上の人の経験と判断には、たとえ自分と違っていても、まず敬意を持って従うことが多い。"},
  {id:2,dim:"PDI",simple:false,reverse:false,text:"「何を言ったか」も大事だが、実績ある人の言葉には内容以上の特別な重みを感じる。"},
  {id:3,dim:"PDI",simple:false,reverse:false,text:"誰かが明確に「こっちだ」と引っ張ってくれる環境の方が、自由すぎる職場より自分らしく動ける。"},
  {id:4,dim:"PDI",simple:false,reverse:false,text:"役職や立場に応じた礼儀や振る舞いを、みんなが自然と守っている組織の方が落ち着く。"},
  {id:5,dim:"PDI",simple:false,reverse:true, text:"たとえ社長相手でも、納得がいかなければその場で意見を伝える方だ。"},
  {id:6,dim:"PDI",simple:false,reverse:true, text:"権力や実績がある人に対しても、おかしいと思ったことは遠慮なく指摘する方だ。"},
  {id:7,dim:"PDI",simple:true, reverse:false,text:"後輩や年下からは、まず敬意ある態度で接してほしいと感じる。"},
  {id:8,dim:"PDI",simple:false,reverse:false,text:"強いビジョンを持つリーダーのもとで、その方針を全力で支える役割に回ることが多い。"},
  {id:9,dim:"IDV",simple:true, reverse:false,text:"人生の大きな決断は、周りの期待より「自分がどうしたいか」を基準に決めている。"},
  {id:10,dim:"IDV",simple:false,reverse:false,text:"仕事が終わったら、職場の人間関係は切り替えて自分だけの時間に没頭する方だ。"},
  {id:11,dim:"IDV",simple:false,reverse:false,text:"チームの成果より、自分個人のスキルや実績として認められる仕事に喜びを感じる。"},
  {id:12,dim:"IDV",simple:false,reverse:false,text:"どんなに仲の良い相手でも、踏み込まれたくない自分だけの聖域を持っている。"},
  {id:13,dim:"IDV",simple:false,reverse:true, text:"一人だけ浮いてしまうくらいなら、多少自分の意見を曲げてでも周りと歩調を合わせる方だ。"},
  {id:14,dim:"IDV",simple:true, reverse:true, text:"大切な仲間のためなら、自分の利益や予定を後回しにしてでも動くことが多い。"},
  {id:15,dim:"IDV",simple:false,reverse:false,text:"他人を頼るより、自分一人の力でやり遂げることに誇りと充実感を感じる。"},
  {id:16,dim:"IDV",simple:false,reverse:true, text:"同じ価値観やライフスタイルを共有できる仲間と、いつも繋がっていられる環境が一番落ち着く。"},
  {id:17,dim:"MAS",simple:true, reverse:false,text:"やるからには一番を目指すし、目に見える成果や「勝った」という感覚を重視している。"},
  {id:18,dim:"MAS",simple:false,reverse:false,text:"高い報酬や社会的な地位は、自分の努力と価値を証明するものだと考えている。"},
  {id:19,dim:"MAS",simple:false,reverse:false,text:"多少ギスギスしても、目標を達成することの方が職場の雰囲気より優先順位が高いと感じる。"},
  {id:20,dim:"MAS",simple:false,reverse:false,text:"弱音や「できない」という姿は、できるだけ人前に見せないようにしている。"},
  {id:21,dim:"MAS",simple:false,reverse:true, text:"バリバリ働くことよりも、ゆったりとした時間の流れや内面の豊かさを大切にしている。"},
  {id:22,dim:"MAS",simple:true, reverse:false,text:"社会的に成功している人を見ると、素直に「自分もそうなりたい」という気持ちが湧いてくる。"},
  {id:23,dim:"MAS",simple:false,reverse:true, text:"脚光を浴びるより、誰かのそばでサポートして「ありがとう」と言われる瞬間に幸せを感じる。"},
  {id:24,dim:"UAI",simple:true, reverse:false,text:"予定外のことが起きると不安になるので、できるだけ万全の準備をしてから動く方だ。"},
  {id:25,dim:"UAI",simple:false,reverse:false,text:"リスクや失敗の可能性が少しでもあるなら、見送って十分に様子を見てから動く方だ。"},
  {id:26,dim:"UAI",simple:false,reverse:false,text:"自由な環境より、明確なマニュアルやルールがある方が自分の力を発揮できると感じる。"},
  {id:27,dim:"UAI",simple:false,reverse:false,text:"結果がどうなるか分からない状況に置かれると、強いストレスを感じる。"},
  {id:28,dim:"UAI",simple:true, reverse:true, text:"計画通りに進まなくても、ハプニングを機転で楽しめる方だ。"},
  {id:29,dim:"UAI",simple:false,reverse:false,text:"何かを選ぶ時は、目新しいものより「定番」や「実績のあるもの」に安心感を覚える。"},
  {id:30,dim:"UAI",simple:false,reverse:true, text:"ルールや手順より、自分の感覚と直感で自由に進める環境の方が快適だ。"},
  {id:31,dim:"LTO",simple:true, reverse:false,text:"数年後の大きな目標のために、今の快楽や誘惑を我慢することがよくある。"},
  {id:32,dim:"LTO",simple:false,reverse:true, text:"昔ながらのやり方にこだわるより、新しい流れにどんどん飛び乗っていく方だ。"},
  {id:33,dim:"LTO",simple:false,reverse:false,text:"老後の備えや長期投資など、遠い将来への準備ができていないと落ち着かない。"},
  {id:34,dim:"LTO",simple:false,reverse:false,text:"流行に流されず、長い時間をかけて価値が証明されたものを大切にしている。"},
  {id:35,dim:"LTO",simple:true, reverse:true, text:"先のことを心配するより、「今この瞬間」を充実させることを優先して生きている。"},
  {id:36,dim:"IVR",simple:true, reverse:false,text:"好きなことや趣味には、時間もお金も惜しみなく使って思い切り楽しんでいる。"},
  {id:37,dim:"IVR",simple:false,reverse:false,text:"「やらなければならないこと」より「やりたいこと」を中心にした生活を送っている。"},
  {id:38,dim:"IVR",simple:false,reverse:false,text:"友人と笑い合ったり、美味しいものを食べたりする時間は、忙しくても削らないようにしている。"},
  {id:39,dim:"IVR",simple:true, reverse:true, text:"感情や欲求のままに動くのは恥ずかしいことだと考え、普段から自分を律した行動を心がけている。"},
  {id:40,dim:"IVR",simple:false,reverse:true, text:"遊んでいる最中にふと「こんなことをしていていいのか」という罪悪感を覚えることがある。"},
];
const SIMPLE_QS=QUESTIONS.filter(q=>q.simple);

const CLUSTERS={
  SOcluster:{name:"鉄の規律・達成圏",code:"S_O_",bg:"#0A1931",gradient:"linear-gradient(150deg,#04090f 0%,#0A1931 50%,#0d2242 100%)",accent:"#3a8ef5",light:"#7bb8ff",glow:"rgba(58,142,245,0.4)"},
  SAcluster:{name:"開拓者・自由主義圏",code:"S_A_",bg:"#00796B",gradient:"linear-gradient(150deg,#003330 0%,#00796B 50%,#009688 100%)",accent:"#1de9b6",light:"#80cbc4",glow:"rgba(29,233,182,0.4)"},
  GOcluster:{name:"伝統・結束の龍圏", code:"G_O_",bg:"#880E4F",gradient:"linear-gradient(150deg,#3d0025 0%,#880E4F 50%,#ad1457 100%)",accent:"#f06292",light:"#f8bbd9",glow:"rgba(240,98,146,0.4)"},
  GAcluster:{name:"共感・祝祭の太陽圏",code:"G_A_",bg:"#b37d00",gradient:"linear-gradient(150deg,#4a3300 0%,#b37d00 50%,#e6a000 100%)",accent:"#ffca28",light:"#ffe082",glow:"rgba(255,202,40,0.4)"},
};

/* ── 相性: 実際のホフステード国別データの標準化距離で算出 ── */
function getCompatibilityRanking(myCode){
  const me=TYPES[myCode].hofstede;
  const dims=["PDI","IDV","MAS","UAI","LTO","IVR"];
  const scored=Object.entries(TYPES).filter(([c])=>c!==myCode).map(([c,t])=>{
    const z=Math.sqrt(dims.reduce((s,k)=>s+Math.pow((me[k]-t.hofstede[k])/DIM_SD[k],2),0)/dims.length);
    return{code:c,score:Math.max(0,Math.min(100,Math.round(100-z*30)))};
  }).sort((a,b)=>b.score-a.score);
  return{good:scored.slice(0,3),bad:scored.slice(-3).reverse()};
}

const TYPES={
  SROD:{flag:"🇯🇵",country:"日本",name:"規律の完璧主義者",tagline:"秩序の中に美を見出す、究極の品質番人",cluster:"SOcluster",hofstede:{PDI:54,IDV:46,MAS:95,UAI:92,LTO:88,IVR:42},
    personality:`あなたは高い権力格差感覚と強い個人意識を併せ持つという、日本文化特有の緊張感の中で生きています。権威ある存在には深い敬意を払いながらも、自分の仕事に関しては一切妥協しない——この二律背反を当然のものとして内面化している点が、あなたの最大の特徴です。

不確実性への耐性は低く、準備と計画に人一倍のエネルギーを注ぎます。これが「信頼できる人」という評価に直結する一方で、想定外の変化が起きた時に必要以上に消耗してしまうことがあります。長期志向は非常に高く、今日の努力が将来の果実になると信じて疑わず、目先の快楽より長期の目標を優先できます。競争心は強く、勝敗や順位に対して静かながらも鋭敏な感覚を持ちます。

充足感の軸では自己抑制が強く、感情を内に押し込む習慣が長期的にストレスを蓄積させている可能性があります。ただそれ以上に、あなたはどんな環境でも高いアウトプットを当たり前のように出し続けられる、本物の職人気質を持った稀有な存在です。`,
    survival_best:"品質管理・製造業・長期プロジェクト・官公庁・金融機関",
    survival_avoid:"スタートアップ・即興判断が多い環境・ルールが曖昧な組織・感情論が支配する職場",
    good_env:"明確なルールと評価基準がある組織・長期プロジェクト中心の職場・専門性が尊重される環境",
    match_countries:[{country:"日本",reason:"同じ品質へのこだわりと礼節文化が自然に共鳴する"},{country:"ドイツ",reason:"論理と規律への共通した価値観で深い信頼関係を築ける"},{country:"韓国",reason:"規律と長期志向への価値観が深く共鳴する"}],
    match_workplace:"製造業・金融機関・官公庁・研究機関など品質と秩序を重視する組織。役割と責任が明確な環境で真価を発揮。",
    match_person:"計画的で約束を守るパートナーと相性◎。感情より行動で愛情を示すタイプ同士でも深く理解し合える。衝動的・気まぐれなタイプとは価値観のズレが生じやすい。",
    stress:"曖昧な指示・急な方針変更・感情的な議論",
    code_detail:{S:"独りを愛する自律型——個として成果を出すことへの強いこだわり",R:"秩序を守る敬意型——階層と権威に基づく意思決定を深く尊重",O:"緻密に組む計画型——長期的計画と不確実性の徹底的な排除",D:"高みを目指す向上心型——競争と勝利、目に見える成果への燃える動機"}},

  SRAD:{flag:"🇫🇷",country:"フランス",name:"知的な革命家",tagline:"権威を尊重しながら権威に挑む、矛盾の哲学者",cluster:"SOcluster",hofstede:{PDI:68,IDV:71,MAS:43,UAI:86,LTO:63,IVR:48},
    personality:`あなたの内側には、権威への敬意と反骨精神という相容れない二つの炎が同時に燃えています。上位者の立場は形式的に尊重しながらも、自分の知性と審美眼に関しては誰にも譲らない——この矛盾を矛盾と感じずに生きられるのが、あなたの独特な強みです。

個人志向は強く、「美しくないものには従わない」という美学が判断の軸にあります。論争を楽しむ能力は本物ですが、議論が自己目的化して実行が遅れるという落とし穴も。長期志向は高く、短期の流行より時代を超えた価値を好みます。そのような複雑さを持ちながらも、あなたの知的深度と美的感覚は、周囲が簡単には真似できない唯一無二のオーラを生み出しています。`,
    survival_best:"学術・ラグジュアリーブランド・外交・批評・メディア・デザイン",
    survival_avoid:"思考停止を求める環境・感情より効率だけを追う職場・知性を軽視する文化",
    good_env:"知的探求が推奨される職場・クリエイティブ産業・専門的な議論が歓迎される環境",
    match_countries:[{country:"フランス",reason:"知的議論と美的感覚への共鳴が自然な繋がりを生む"},{country:"オランダ",reason:"個人主義と率直な議論の文化が刺激し合える"},{country:"スウェーデン",reason:"個の尊重と知的誠実さへの共通した価値観がある"}],
    match_workplace:"学術機関・メディア・ラグジュアリー産業・外交機関・デザインスタジオ。知的に刺激的で美的基準が高い環境で最も輝く。",
    match_person:"知的好奇心が旺盛で議論を楽しめるパートナーと相性◎。美意識や価値観を共有できる関係が理想。行動力重視で「考えすぎ」と感じるタイプとは噛み合いにくい。",
    stress:"知性を軽視する文化・単調な作業・美しくない意思決定",
    code_detail:{S:"独りを愛する自律型——自己の知性と個性への絶対的な誇り",R:"秩序を守る敬意型——権威と知識の階層への複雑な尊重",A:"変化に乗る適応型——現状への柔軟な適応と即興的な発想",D:"高みを目指す向上心型——知的競争と美的達成への強い衝動"}},

  SLOD:{flag:"🇩🇪",country:"ドイツ",name:"論理の建築士",tagline:"設計書通りに世界を正確に構築する、規律の自由人",cluster:"SAcluster",hofstede:{PDI:35,IDV:67,MAS:66,UAI:65,LTO:83,IVR:40},
    personality:`あなたは権威より論理、感情より事実という原則を骨の髄まで内面化した、本物の実力主義者です。立場や肩書きではなく論拠と実績によってのみ人を評価します。完璧な仕様書と綿密な計画が整えば、どんな大工事も必ず期日通りに完成させる確かな実行力があります。

長期志向は非常に高く、短期的な成果より持続的な価値の構築を好みます。仕事への投資を最優先にするあまり休息が後回しになることも——定期的な自己点検が必要なエリアです。それでも、あなたの論理的な誠実さと高い専門性は、時代を超えて信頼され続ける、揺るぎない価値を持っています。`,
    survival_best:"エンジニアリング・製造業・コンサルティング・研究開発・インフラ",
    survival_avoid:"感情論が支配する議論・根拠のない慣習・時間を守らない文化",
    good_env:"論理と根拠が評価される職場・専門性への投資が当たり前の組織・時間と品質にシビアな環境",
    match_countries:[{country:"ドイツ",reason:"論理と規律への共通した信念が深い信頼を生む"},{country:"オランダ",reason:"合理性と率直でフラットな対話文化が好相性"},{country:"日本",reason:"品質へのこだわりと時間厳守の価値観が自然に共鳴する"}],
    match_workplace:"エンジニアリング企業・製造業・研究機関・コンサルティング。根拠と品質が最優先される環境で本領を発揮。",
    match_person:"知的で自立したパートナーと相性◎。互いの専門性を尊重し、論理的に対話できる関係が理想。感情優先・計画性のないタイプとは価値観の摩擦が生じやすい。",
    stress:"非論理的な意思決定・時間を守らない文化・根拠なきルール",
    code_detail:{S:"独りを愛する自律型——個人の専門性と論理への絶対的な信頼",L:"自由でフラットな寛容型——実力と根拠で評価する平等観",O:"緻密に組む計画型——長期的計画と構造化された精密な思考",D:"高みを目指す向上心型——目標達成と品質への妥協なき競争意識"}},

  NLD:{flag:"🇳🇱",country:"オランダ",name:"合理の航海士",tagline:"世界一フラットな海で、実利と自由を操る",cluster:"SAcluster",hofstede:{PDI:38,IDV:80,MAS:14,UAI:53,LTO:67,IVR:68},
    personality:`あなたは世界で最もフラットな文化構造を持つ、実利主義の航海士です。権力格差への感受性は低く、相手が誰であろうと率直に意見を言い、率直に言われることを歓迎します。個人主義は非常に強く、自分の時間・意見・選択への干渉を好みません。一方で競争志向は世界屈指の低さ——勝ち負けより「全員が納得する合意」を重視する、合意形成文化の体現者です。

不確実性への態度は中庸で、計画は立てるが硬直はしない。長期志向は高めで、堅実な備えと実利的な投資を好みます。充足感は高く、働くために生きるのではなく、生きるために働くスタイルを自然に実践しています。

率直すぎる物言いが、時に「そっけない」と受け取られることがあります。ただ、その裏表のなさこそが、あなたが長期的に深く信頼される最大の理由です。合理と自由と生活の質を同時に成立させるバランス感覚は、どんな組織にとっても貴重な羅針盤になります。`,
    survival_best:"貿易・物流・金融・デザイン・アグリテック・国際機関",
    survival_avoid:"過度な上下関係の組織・建前が多い職場・長時間労働が美徳の文化",
    good_env:"フラットで率直な議論ができる職場・成果と生活の両立が当たり前の組織",
    match_countries:[{country:"オランダ",reason:"率直さと実利のバランスが完全に共鳴する"},{country:"スウェーデン",reason:"フラットな対話と生活の質への価値観が一致する"},{country:"ドイツ",reason:"合理性と実直さへの共通した信頼がある"}],
    match_workplace:"国際企業・貿易/物流・デザイン・金融。率直な議論と実利で動く環境で本領を発揮。",
    match_person:"自立していて率直に話せるパートナーと相性◎。互いの時間と自由を尊重し合える関係が理想。遠回しな表現を好むタイプとはすれ違いやすい。",
    stress:"建前だらけの会議・非効率な階層・生活を犠牲にする働き方"},

  SLAD:{flag:"🇺🇸",country:"アメリカ",name:"フロンティアの開拓者",tagline:"失敗は学習コスト、チャレンジこそが正義",cluster:"SAcluster",hofstede:{PDI:40,IDV:91,MAS:62,UAI:46,LTO:26,IVR:68},
    personality:`あなたは変化の中にこそ自分の居場所を見出す、本物のフロンティア精神の持ち主です。肩書きや年齢ではなく実績と行動力で人を評価し、失敗を「学習の証明」として誇ります。不確実性をチャンスと捉えて即座に行動に移す機動力は最大の武器ですが、「計画なき行動」が後からのコスト増につながることも時に見落とします。

あらゆることをスピードと効率で判断するがあまり、深く育てるべき関係や技術を早期に見切ってしまうリスクがあります。ただ、そのようなリスクを取りながらも前に進み続けるエネルギーと楽観性こそが、あなたの最大の魅力——あなたのそばにいると、「自分にもできるかもしれない」と多くの人が思えます。`,
    survival_best:"スタートアップ・ベンチャー投資・セールス・エンターテインメント・新規事業",
    survival_avoid:"変化のない官僚組織・失敗を許さない文化・年功序列が絶対の環境",
    good_env:"挑戦と失敗が歓迎されるスタートアップ文化・成果主義・スピードと変化が日常の環境",
    match_countries:[{country:"アメリカ",reason:"挑戦と成功へのエネルギーが同じ周波数で共鳴する"},{country:"スイス",reason:"実力主義と革新への静かな情熱が共鳴する"},{country:"ドイツ",reason:"実力主義の信念が共通しており、互いを高め合える関係になれる"}],
    match_workplace:"スタートアップ・ベンチャーキャピタル・セールス・エンターテインメント・新規事業部門。変化とスピードが当たり前の環境で最高に輝く。",
    match_person:"行動力があり前向きなパートナーと相性◎。共に挑戦を楽しめる関係が理想。安定志向で変化を嫌うタイプとは価値観のズレが大きくなりやすい。",
    stress:"硬直した階層・遅い意思決定・失敗への過度な批判",
    code_detail:{S:"独りを愛する自律型——自己責任と個人達成への強い信念",L:"自由でフラットな寛容型——実力主義、結果で評価される文化",A:"変化に乗る適応型——変化を最大のチャンスと捉える思想",D:"高みを目指す向上心型——成功・競争・成果への激しい欲求"}},

  SLAM:{flag:"🇸🇪",country:"スウェーデン",name:"北欧の調和設計者",tagline:"全員が幸せになるか、全員でやめるか",cluster:"SAcluster",hofstede:{PDI:31,IDV:71,MAS:5,UAI:29,LTO:53,IVR:78},
    personality:`あなたは競争ではなく協調、速度ではなくサステナビリティを本能的に選ぶ、稀有な個人主義者です。「全員が意見を言える場を作る」ことへの強いコミットメントがあり、それが自然とリーダーシップに見えます——肩書きなきリーダーとして機能できる数少ないタイプです。

競争心は低く、勝ち負けより全員が持続可能な状態でいることを優先します。「結果にこだわらない」と見られ、成果主義の環境では評価されにくいことも——ただ、あなたのような人こそが、長期的に人々が戻ってきたいと思える職場や関係を作れる存在です。そのしなやかな強さは、今の時代に最も必要とされている力の一つです。`,
    survival_best:"デザイン・福祉・環境政策・フラットな組織・教育・NGO",
    survival_avoid:"権威主義的なトップダウン組織・激しい競争文化・短期成果主義",
    good_env:"フラットな組織・サステナビリティを重視する職場・全員参加型の意思決定環境",
    match_countries:[{country:"スウェーデン",reason:"調和・平等・持続可能性への価値観が完全に一致する"},{country:"オランダ",reason:"フラットさと生活の質を大切にする価値観が一致する"},{country:"ドイツ",reason:"誠実さと落ち着いた対話が心地よく合う"}],
    match_workplace:"デザイン会社・教育機関・NGO・環境系企業・フラットな組織。全員が声を持てる場所で最も輝く。",
    match_person:"価値観と人生観を共有できるパートナーと相性◎。互いの自律性を尊重し合える関係が理想。支配的・競争的なタイプとは根本的な価値観の衝突が起きやすい。",
    stress:"激しい競争・誰かを切り捨てる意思決定・権威的なコミュニケーション",
    code_detail:{S:"独りを愛する自律型——個人の自律性と自由を最優先",L:"自由でフラットな寛容型——平等と対話を重視する組織観",A:"変化に乗る適応型——柔軟・即興・変化への開放性",M:"今を慈しむ充実型——協調・持続可能性・心の豊かさ"}},

  GROM:{flag:"🇰🇷",country:"韓国",name:"不屈の情熱家",tagline:"礼節と競争心、相反する二つを同時に燃やす火",cluster:"GOcluster",hofstede:{PDI:60,IDV:18,MAS:39,UAI:85,LTO:100,IVR:29},
    personality:`あなたは縦の関係性への強い敬意と激烈な競争心を同時に持つ、矛盾を力に変える人物です。先輩・後輩・上司という序列を命綱として機能させる一方、そのヒエラルキーの中で頂点を目指すことへの執念は誰にも負けません。仲間への「情（チョン）」は深く、一度認めた人への忠誠心は絶対的です。

不確実性への耐性は低く、試験・成績・ランキングという明確な指標を好みます。充足感の軸では自己抑制傾向があり、楽しむことへの罪悪感が強い——その絶え間ない緊張があなたの成果の源泉ですが、「戦略的に回復すること」も競争力の一部です。何より、あなたの情熱と誠実さは、周囲に深く刻まれる本物の存在感を生み出しています。`,
    survival_best:"教育・製造業・IT・K-コンテンツ・半導体・スポーツ",
    survival_avoid:"年齢・役職を無視したフラットすぎる環境・努力が報われない評価制度",
    good_env:"明確な評価基準と階層がある組織・努力が正当に報われる職場・高い目標を持つチーム",
    match_countries:[{country:"韓国",reason:"情と競争への共鳴が深い仲間意識を生む"},{country:"ドイツ",reason:"勤勉さと長期志向・品質へのこだわりが共鳴する"},{country:"日本",reason:"規律と長期志向の共通した価値観が深い信頼を生む"}],
    match_workplace:"大企業・製造業・IT・エンターテインメント・スポーツ関連。高い目標と明確な評価がある環境で最高に輝く。",
    match_person:"誠実で向上心があり、関係を大切にするパートナーと相性◎。深い情と責任感を共有できる相手が理想。表面的・無責任なタイプとは深い関係を築きにくい。",
    stress:"明確なヒエラルキーのない組織・努力が見えない評価・曖昧な期待",
    code_detail:{G:"絆を重んじる協調型——集団への帰属と深い仲間意識",R:"秩序を守る敬意型——敬語・序列・礼節への執着",O:"緻密に組む計画型——長期的努力と計画的自己投資",M:"今を慈しむ充実型——競争しながらも調和を大切に"}},

  GRAM:{flag:"🇹🇭",country:"タイ",name:"微笑みの求道者",tagline:"どんな嵐の中でも笑顔を忘れない、柔軟な精神の達人",cluster:"GOcluster",hofstede:{PDI:64,IDV:20,MAS:34,UAI:64,LTO:32,IVR:45},
    personality:`あなたは「マイペンライ（気にしない）」という哲学を単なる言葉ではなく、生き方として体現しています。権威と年長者への敬意は文化的かつ精神的な根に基づき、和を乱すことへの強い回避傾向があります。この「表面の調和を保つ」スキルは高度な社会的知性の表れですが、時に本音が伝わりにくいという副作用を生みます。

怒りを感じていないのではなく「表現しない」という選択であることを、信頼できる人に伝えることが、より深い人間関係への鍵になるかもしれません。それでも、どんな状況でも笑顔と温かさを失わないあなたの存在は、人々にとって心の拠り所であり、その精神的な強さは言葉にならないほどの価値を持っています。`,
    survival_best:"ホスピタリティ・観光・精神文化・地域コミュニティ・癒し系産業",
    survival_avoid:"過度な競争主義・怒りが蔓延する職場・感情的プレッシャーが強い環境",
    good_env:"温かい人間関係が中心の職場・精神的健全さを大切にする組織・サービス精神が評価される環境",
    match_countries:[{country:"タイ",reason:"穏やかさと今この瞬間への感謝が深く共鳴する"},{country:"フィリピン",reason:"南国の温かさと家族的な絆が自然に合う"},{country:"メキシコ",reason:"今を楽しむ空気感が心地よく合う"}],
    match_workplace:"ホスピタリティ・観光・医療・福祉・コミュニティ組織。温かさと精神的健全さが価値を持つ環境で輝く。",
    match_person:"穏やかで温かみのあるパートナーと相性◎。精神的な平和を共有し、お互いのペースを尊重できる関係が理想。怒りっぽい・競争的なタイプとは疲弊しやすい。",
    stress:"怒りや過度な競争を強制される環境・感情的プレッシャー",
    code_detail:{G:"絆を重んじる協調型——和と調和を自然に体現する存在感",R:"秩序を守る敬意型——権威と年長者への自然な尊敬",A:"変化に乗る適応型——今この瞬間の平和と柔軟な適応",M:"今を慈しむ充実型——調和・穏やかさ・感謝を原動力とする"}},

  SROM:{flag:"🇸🇬",country:"シンガポール",name:"戦略的精密機械",tagline:"効率と規律で未来を設計する、都市国家の申し子",cluster:"SOcluster",hofstede:{PDI:74,IDV:20,MAS:48,UAI:8,LTO:72,IVR:46},
    personality:`あなたは権威への敬意と個人の卓越性を同時に最大化しようとする、極めてバランスの取れた実用主義者です。「実力こそが正当な階層を生む」という信念が確固たる基盤にあり、感情より数字、人情より仕組みを信頼します。効率の悪い慣習や感情的な議論に対して隠しきれない苛立ちを感じることがありますが、それはあなたの高い水準の裏返しでもあります。

不確実性への対処は計算的で、リスクを数値化して受け入れる傾向があります。長期志向は適度で、未来への投資と現在の享受のバランスが取れています。多様な文化を受け入れるグローバル適応力は高く、それがあなたの最大の武器です。あなたの精密な論理と実行力は、どんな組織においても替えの利かない存在感を放ちます。`,
    survival_best:"金融・テクノロジー・国際ビジネス・政策立案",
    survival_avoid:"感情優先の職場・非効率な官僚組織・成果より空気を読むことを優先する環境",
    good_env:"グローバルなビジネス環境・成果主義の組織・専門性とデータが尊重される職場",
    match_countries:[{country:"シンガポール",reason:"多文化・高効率・実力主義の価値観が完全に一致する"},{country:"日本",reason:"規律と品質へのこだわりが共鳴し、深い信頼関係を構築できる"},{country:"中国",reason:"実利主義と長期戦略の思考が深く噛み合う"}],
    match_workplace:"多国籍企業・金融機関・テクノロジー企業・コンサルティングファーム。データと論理で意思決定する環境で最高のパフォーマンスを発揮。",
    match_person:"知的で目標志向の強いパートナーと相性◎。互いの専門性を尊重し合える関係が理想。感情に流されやすいタイプより、冷静に物事を進められる相手と深く繋がれる。",
    stress:"非効率・感情的意思決定・不透明な評価",
    code_detail:{S:"独りを愛する自律型——個人の専門性と実績への強い誇り",R:"秩序を守る敬意型——権威と実績に基づく信頼構造",O:"緻密に組む計画型——計画と長期的視点による精密な行動",M:"今を慈しむ充実型——対立を避け論理と調和で前進"}},

  GROD:{flag:"🇨🇳",country:"中国",name:"龍の戦略家",tagline:"千手千眼で人脈を織り上げる、関係性の錬金術師",cluster:"GOcluster",hofstede:{PDI:80,IDV:20,MAS:66,UAI:30,LTO:87,IVR:24},
    personality:`あなたは表向きの謙虚さと内側の強烈な野心を完璧に共存させている、長期戦略の達人です。権力格差への感受性が高く、面子（メンツ）を深く尊重しながら、「関係性を最大の資産とする」という信念に基づき人脈を戦略的に構築します。10年後の絵を描きながら今日の関係を丁寧に耕す——その忍耐力は並外れています。

不確実性への耐性は高く、曖昧な状況でも柔軟に戦略を修正できます。充足感の軸では自己制御傾向があり、「本心が見えない」という障壁になることも。それでも、あなたの長期的視野と関係構築力は、ほとんどの人が一生かけても身につけられない戦略的資産です。`,
    survival_best:"事業開発・政府系プロジェクト・長期投資・ネットワーク型ビジネス・交渉",
    survival_avoid:"短期成果主義・個人主義的な文化・メンツを無視した批判が横行する環境",
    good_env:"関係性と信頼が価値を持つビジネス環境・長期プロジェクト・ネットワーク重視の組織",
    match_countries:[{country:"中国",reason:"面子と長期的関係への共通した価値観が深い信頼を生む"},{country:"韓国",reason:"階層への敬意と競争心の共鳴が強力な連帯を生む"},{country:"シンガポール",reason:"実利と長期戦略への共通した信念がある"}],
    match_workplace:"大手企業・政府系機関・投資会社・事業開発部門。長期的な関係と戦略が評価される環境で真価を発揮。",
    match_person:"誠実で長期的なコミットメントができるパートナーと相性◎。面子を大切にし、関係の深さを重視できる相手が理想。即興的・表面的なコミュニケーションを好む人とは温度差が生まれやすい。",
    stress:"メンツを傷つける批判・短期的な評価・不透明な約束",
    code_detail:{G:"絆を重んじる協調型——集団・関係・面子を最優先する価値観",R:"秩序を守る敬意型——権威と階層への深い敬意と戦略的服従",O:"緻密に組む計画型——超長期的な戦略と計画性",D:"高みを目指す向上心型——競争と実績への強い野心"}},

  GRAD:{flag:"🇲🇽",country:"メキシコ",name:"祝祭の魂の守り人",tagline:"家族と祭りと今日の喜びが、宇宙の中心にある",cluster:"GOcluster",hofstede:{PDI:81,IDV:30,MAS:69,UAI:82,LTO:24,IVR:97},
    personality:`あなたは権威への敬意と今この瞬間の生の充実を、まったく矛盾なく共存させています。上司や年長者への敬意は自然で深く、家族と仲間は自己の自然な拡張です。緻密な計画より「今この流れに乗る」という即興的な判断を好み、長期的な資産形成や計画実行で後手に回ることも。感情・食・音楽への全力投球はあなたのライフスタイルの核心です。

時に感情の強さが交渉の場面で「感情的だ」と評価されることもありますが、感情を全身で表現できるということは、多くの人が失ってしまった本当の豊かさの証です。あなたのそばにいると、人々は「生きているってこういうことだ」と感じます——それは絶大な人間的引力です。`,
    survival_best:"飲食・ホスピタリティ・家族経営ビジネス・コミュニティ組織・創造産業",
    survival_avoid:"感情を押し殺すコーポレート文化・人間的繋がりのない職場・孤独な作業環境",
    good_env:"人との繋がりが中心にある職場・感情と情熱が歓迎される環境・家族的なチーム文化",
    match_countries:[{country:"メキシコ",reason:"情熱・家族・今日の喜びへの共鳴が深い絆を生む"},{country:"フィリピン",reason:"家族と祝祭を愛する文化が深く共鳴する"},{country:"タイ",reason:"温かさと今この瞬間を大切にする価値観が合う"}],
    match_workplace:"飲食業・ホスピタリティ・コミュニティビジネス・エンターテインメント。人との繋がりが価値の源泉となる環境で最高に輝く。",
    match_person:"感情豊かで温かみのあるパートナーと相性◎。一緒に喜びを分かち合えるコミュニティを大切にできる相手が理想。感情表現を「非合理」と見なすタイプとは深い理解が難しい。",
    stress:"感情を見せることが弱さとされる環境・人間的温かみのない組織",
    code_detail:{G:"絆を重んじる協調型——家族と集団こそが自己の拡張",R:"秩序を守る敬意型——尊重と権威への文化的な敬意",A:"変化に乗る適応型——今この瞬間の感情と直感を最優先",D:"高みを目指す向上心型——情熱と競争への燃えるような衝動"}},

  PHL:{flag:"🇵🇭",country:"フィリピン",name:"家族の太陽",tagline:"バハラ・ナ——なんとかなるさ、家族と笑っていれば",cluster:"GAcluster",hofstede:{PDI:94,IDV:32,MAS:64,UAI:44,LTO:27,IVR:42},
    personality:`あなたは家族と目上の人への敬意を、とても自然に体現する人です。年長者・恩人・まとめ役を立てることが呼吸のように身についていて、その礼節は周囲に安心感を与えます。家族はあなたの世界の中心であり、大切な人のためなら海を越えてでも働ける強さがあります。

「バハラ・ナ（なんとかなるさ）」の精神で、不確実な状況にも動じません。緻密な計画より、その場その場を明るさと機転で乗り切るスタイル。競争心もしっかりあり、ホスピタリティと粘り強さでどんな環境でも生き抜きます。

周囲を大切にするあまり、自分の本音が後回しになる場面があるかもしれません。あなたの声にも、家族と同じだけの価値があります。それでも、どんな場所でも人に愛され、場を明るくできるあなたの太陽のような存在感は、世界中どこでも通用する本物の才能です。`,
    survival_best:"ホスピタリティ・医療/介護・サービス業・海外で働く仕事・エンタメ",
    survival_avoid:"人間的つながりのない職場・冷たい合理主義だけの組織",
    good_env:"家族的な温かさのあるチーム・人に感謝される仕事・明るい雰囲気の職場",
    match_countries:[{country:"フィリピン",reason:"家族と笑いを中心にした生き方が完全に共鳴する"},{country:"メキシコ",reason:"家族と祝祭を愛する文化が深く共鳴する"},{country:"タイ",reason:"南国の温かさとゆるやかな時間感覚が合う"}],
    match_workplace:"ホスピタリティ・医療介護・サービス業・エンタメ。人を温かくもてなす力が価値になる環境で最高に輝く。",
    match_person:"家族を大切にする温かいパートナーと相性◎。一緒に笑い、支え合える関係が理想。ドライで個人主義的なタイプとは寂しさを感じやすい。",
    stress:"孤独な環境・家族と切り離される状況・感謝のない扱い"},

  MYS:{flag:"🇲🇾",country:"マレーシア",name:"多民族の調律師",tagline:"ゆるやかに、したたかに——違いを束ねる常夏の商人",cluster:"GAcluster",hofstede:{PDI:100,IDV:26,MAS:50,UAI:36,LTO:41,IVR:57},
    personality:`あなたは世界一の権力格差スコアが示す通り、目上の人や秩序への敬意が呼吸のように身についた人です。同時に、多民族が隣り合って暮らす文化で磨かれた「違いを受け流し、束ねる」寛容さを持っています。序列は守るが、こだわりすぎない——このバランス感覚が最大の武器です。

不確実性への構えはおおらかで、「ティダ・アパアパ（気にしない）」の精神で予定変更にも動じません。競争心はほどほど、勝ち負けより commerce——実利と関係の両立を静かに追う商人気質です。時間感覚は今寄りで、家族との食事と今日の充実を大切にします。

周囲を立てるあまり自分の意見が後回しになる時、流れに任せて機会を逃しそうな時は、少しだけ自分の声を優先してみてください。ただ、立場も文化も違う人たちを一つのテーブルに着かせられるあなたの調律力は、多様性の時代に最も価値が上がり続ける才能です。`,
    survival_best:"貿易・観光・多国籍チームの調整役・飲食・サービス業",
    survival_avoid:"単一文化で同質性を求める組織・過度な競争主義",
    good_env:"多様な人が働く職場・おおらかな社風・人間関係を大切にする環境",
    match_countries:[{country:"マレーシア",reason:"多様性への寛容と序列への敬意が完全に共鳴する"},{country:"タイ",reason:"おおらかな時間感覚と調和の文化が合う"},{country:"フィリピン",reason:"家族と目上を大切にする価値観が深く共鳴する"}],
    match_workplace:"貿易・観光・多国籍企業のアジア拠点・サービス業。文化の橋渡しが価値になる環境で輝く。",
    match_person:"おおらかで家族を大切にするパートナーと相性◎。違いを楽しめる関係が理想。白黒つけたがるタイプとは疲れやすい。",
    stress:"違いを認めない環境・せかされ続ける毎日"},

  CHE:{flag:"🇨🇭",country:"スイス",name:"静かなる革新者",tagline:"中立の顔の下で、世界一新しいものを生み出す",cluster:"SAcluster",hofstede:{PDI:34,IDV:68,MAS:70,UAI:58,LTO:74,IVR:66},
    personality:`あなたは「保守的に見えて、実は誰よりも新しい」タイプです。フラットで個人主義的、感情を大げさに見せず淡々と——けれど競争心は世界屈指（MAS70）で、品質と成果への要求は一切妥協しません。イノベーション指数で世界首位を守り続けるスイスと同じく、静かに、確実に、新しいものを作り続けます。

長期志向は74と高く、10年単位で技術や信頼やお金を積み上げていきます。不確実性への構えは、この診断の収録国の中では柔軟寄り。直接民主制で国の仕組みそのものを更新し続けるように、必要なら前提から作り直せる適応力を持っています。人生の楽しみもきちんと確保する（IVR66）、実利的なバランス感覚も魅力です。

感情を見せない距離感が「冷たい」と誤解されることがあります。ただ、口ではなく成果と誠実さで信頼を積み上げるあなたのスタイルは、時間が経つほど強くなる本物の信用です。`,
    survival_best:"金融・精密機器・医薬/バイオ・研究開発・高付加価値製造",
    survival_avoid:"感情論が支配する職場・品質より速度だけを求める環境",
    good_env:"実力と成果で評価される職場・長期的な視点が尊重される組織",
    match_countries:[{country:"スイス",reason:"静かな革新と実利のバランスが完全に共鳴する"},{country:"ドイツ",reason:"品質への妥協なき姿勢が深く合う"},{country:"オランダ",reason:"実利とフラットな率直さが心地よい"}],
    match_workplace:"金融機関・精密機器・医薬・研究開発。長期の信頼と品質が価値になる環境で本領を発揮。",
    match_person:"自立していて誠実なパートナーと相性◎。互いの領域を尊重し、静かに支え合える関係が理想。感情の起伏が激しいタイプとは疲れやすい。",
    stress:"感情的な対立・短期成果だけの評価・雑な仕事の強要"},

  AUT:{flag:"🇦🇹",country:"オーストリア",name:"優雅な実力者",tagline:"ウィーンの優雅さで、今日を上質に勝ち抜く",cluster:"SOcluster",hofstede:{PDI:11,IDV:55,MAS:79,UAI:70,LTO:60,IVR:63},
    personality:`あなたは世界で最もフラットな感覚（PDI11は世界最低級）と、非常に高い達成意欲（MAS79）を併せ持つ人です。役職や肩書きではなく腕前で語り、腕前で認められたい——マイスター文化の体現者です。仕事の段取りと正確さへのこだわりも強く（UAI70）、任された仕事の完成度は折り紙つきです。

同時に、音楽・カフェ・山歩きといった「今日の生活の質」を絶対に手放しません。バリバリ働くけれど、夕方からの人生も本気——達成と享受の両立があなたのスタイルです。

完璧にやりたい気持ちと楽しみたい気持ちの板挟みで、自分に厳しくなりすぎることがあります。100点でなくても、あなたの85点は多くの人の100点です。質の高い仕事と質の高い生活を両立できるあなたの生き方そのものが、周囲の憧れになっています。`,
    survival_best:"音楽/文化産業・製造/マイスター職・観光・専門職",
    survival_avoid:"形だけの上下関係・質を軽視する薄利多売の環境",
    good_env:"腕前が正当に評価される職場・生活の質を尊重する組織",
    match_countries:[{country:"オーストリア",reason:"優雅さと実力主義の両立が完全に共鳴する"},{country:"ドイツ",reason:"職人気質と品質へのこだわりが深く合う"},{country:"スイス",reason:"実力主義と生活の質のバランスが心地よい"}],
    match_workplace:"文化産業・製造業・観光・専門職。腕前と質が評価される環境で最高に輝く。",
    match_person:"人生を楽しむ心と向上心を両方持つパートナーと相性◎。おいしいものや音楽を一緒に味わえる関係が理想。雑さや手抜きが多いタイプとは噛み合いにくい。",
    stress:"腕前を評価されない環境・楽しみのない働き方"},

  FIN:{flag:"🇫🇮",country:"フィンランド",name:"静寂の実務家",tagline:"SISU——静かな粘り強さで、穏やかな今日を守る",cluster:"SAcluster",hofstede:{PDI:33,IDV:63,MAS:26,UAI:59,LTO:38,IVR:57},
    personality:`あなたは誇張しない誠実さの人です。フラットで対等、口数は多くないけれど、言ったことは必ず守る。競争や自己アピールより、信頼と調和を静かに積み上げるスタイル（MAS26）で、その寡黙な粘り強さはフィンランド語で「SISU」と呼ばれる国民的美徳そのものです。

段取りと約束はきちんと守り（UAI59）、仕事が終われば森とサウナで自分を充電する。未来を過度に心配せず、今日の暮らしを丁寧に整える——世界幸福度ランキング1位の常連国と同じ生き方です。

静かすぎて「何を考えているかわからない」と誤解されたり、自己主張が控えめすぎて損をすることがあります。ただ、騒がしい自己PRが飛び交う時代に、静かな信頼で選ばれ続けるあなたの存在は、どんな組織にとっても最後に頼られる本物です。`,
    survival_best:"教育・IT/エンジニアリング・デザイン・公共サービス",
    survival_avoid:"自己アピール合戦の職場・騒がしく落ち着かない環境",
    good_env:"静かに集中できる職場・信頼ベースで任される組織",
    match_countries:[{country:"フィンランド",reason:"静かな誠実さと自然を愛する暮らしが完全に共鳴する"},{country:"スウェーデン",reason:"北欧的な調和とフラットさが深く合う"},{country:"オランダ",reason:"実直さと生活の質への価値観が一致する"}],
    match_workplace:"教育機関・IT・デザイン・公共。静かな集中と信頼が価値になる環境で輝く。",
    match_person:"穏やかで、沈黙が気まずくならないパートナーと相性◎。自然の中で一緒にくつろげる関係が理想。にぎやかさを常に求めるタイプとは疲れやすい。",
    stress:"絶え間ない自己アピールの要求・騒音と混雑"},

  LVA:{flag:"🇱🇻",country:"ラトビア",name:"森の堅忍者",tagline:"琥珀のように——時間をかけて、静かに価値になる",cluster:"SAcluster",hofstede:{PDI:44,IDV:70,MAS:9,UAI:63,LTO:69,IVR:13},
    personality:`あなたは世界トップクラスに競争心が低く（MAS9）、勝ち負けや自慢からいちばん遠い場所で生きる人です。個人主義は高く、自分の内側の世界と静かな自立を大切にします。口数より行動、宣言より継続——控えめですが、芯の強さは相当なものです。

慎重さと長期志向を併せ持ち、派手な近道より確実な積み上げを選びます。欲求への自制心は世界屈指（IVR13）。楽しみは慎ましく、森を歩くこと、歌うこと、手仕事のような静かな豊かさを好みます。

自分を出さなすぎて損をしたり、我慢が当たり前になりすぎることには注意を。ただ、ラトビアが「歌う革命」で示したように、静かな粘り強さは時に歴史さえ動かします。あなたの堅忍は、琥珀のように時間が価値へ変えていく才能です。`,
    survival_best:"研究・職人技/ものづくり・IT/エンジニアリング・自然に関わる仕事",
    survival_avoid:"自己PR合戦の職場・ノルマと競争だけの組織",
    good_env:"静かで誠実な人が集まる環境・コツコツが正当に評価される組織",
    match_countries:[{country:"ラトビア",reason:"静かな粘り強さと自制の美学が完全に共鳴する"},{country:"フィンランド",reason:"寡黙な誠実さと森の暮らしが深く合う"},{country:"ドイツ",reason:"実直さと長期の積み上げへの信頼が合う"}],
    match_workplace:"研究機関・製造/職人・IT。静かな集中と積み上げが評価される環境で本領を発揮。",
    match_person:"静かで誠実なパートナーと相性◎。派手さより深さを共有できる関係が理想。自慢や浪費が多いタイプとは価値観がずれやすい。",
    stress:"騒がしい競争・浪費の強要・成果の横取り"},

  SVK:{flag:"🇸🇰",country:"スロバキア",name:"タトラの登坂者",tagline:"世界一の序列と、世界一の闘志を胸に、黙々と頂へ",cluster:"GOcluster",hofstede:{PDI:100,IDV:52,MAS:100,UAI:51,LTO:77,IVR:28},
    personality:`あなたは「秩序への敬意」（PDI100）と「勝利への意志」（MAS100）がどちらも世界最高値という、極めて稀な組み合わせの持ち主です。信頼できるリーダーの下、明確な目標に向かって全力を尽くすとき、あなたの力は最大化します。曖昧なチームより、役割と序列がはっきりした登山隊のような組織が合っています。

長期志向は77。成果は一夜の花火ではなく、登山のように一歩ずつ積み上げるものだと知っています。自制心も強く、目先の快楽より達成を選ぶ。個の野心と組織への忠誠を両立できる、頼れる登坂者です。

上にも自分にも厳しくなりすぎて、休むことに罪悪感を覚えがちな点には注意を。休憩は登頂計画の一部です。頂に立つ人の多くは、あなたのように黙々と登り続けた人です。`,
    survival_best:"製造/自動車・スポーツ・公安/防災・営業・建設",
    survival_avoid:"目標が曖昧な組織・ぬるま湯の環境",
    good_env:"目標と役割が明確な組織・努力と成果が正当に報われる環境",
    match_countries:[{country:"スロバキア",reason:"序列への敬意と闘志の両立が完全に共鳴する"},{country:"中国",reason:"長期的な野心と秩序への感覚が深く合う"},{country:"日本",reason:"規律と達成への執念が共鳴する"}],
    match_workplace:"製造業・スポーツ・営業・公安系。明確な目標と序列の中で闘える環境で最高に輝く。",
    match_person:"目標に向かって一緒に頑張れるパートナーと相性◎。努力を認め合える関係が理想。向上心のないタイプとは温度差が出やすい。",
    stress:"曖昧な指示・評価されない努力・だらけた空気"},

  TTO:{flag:"🇹🇹",country:"トリニダード・トバゴ",name:"カーニバルの申し子",tagline:"人生は祭り、リズムに乗って今日を全力で",cluster:"GAcluster",hofstede:{PDI:47,IDV:16,MAS:58,UAI:55,LTO:13,IVR:80},
    personality:`あなたは「人生はカーニバル」を地で行く、リズムと自由の申し子です。集団の絆を大切にしながら、カリブでは珍しくフラットな感覚を持ち、肩書きや形式より「一緒に楽しめるかどうか」で人と繋がります。細かい計画やルールに縛られるのは苦手で、その場のノリと機転で状況を乗りこなします。

競争心と人生を楽しむ力はどちらも高く、遊びも仕事も「全力で楽しむ」が基本姿勢。長期志向は低く、貯蓄や遠い将来の設計より、今日の充実に価値を置きます。

将来への備えが後回しになりやすい点は、意識しておくと人生の選択肢が広がります。ただ、あなたの周りにいつも人と笑いが絶えないのは偶然ではありません。どんな状況でも場を明るくできる力は、お金では買えない一生ものの資産です。`,
    survival_best:"観光・音楽・イベント・スポーツ・サービス業",
    survival_avoid:"細かい規則で縛る組織・変化のない単調な仕事",
    good_env:"自由な雰囲気の職場・人を楽しませる仕事",
    match_countries:[{country:"トリニダード・トバゴ",reason:"祭りとリズムの感覚が完全に共鳴する"},{country:"メキシコ",reason:"祝祭と音楽を愛する生命力が自然に合う"},{country:"タイ",reason:"ゆるやかで温かい時間感覚が心地よく合う"}],
    match_workplace:"観光・イベント・音楽・サービス業。人を楽しませることが価値になる環境で輝く。",
    match_person:"一緒に楽しめるノリの合うパートナーと相性◎。自由を縛らない関係が理想。計画をきっちり求めるタイプとは摩擦が出やすい。",
    stress:"ガチガチの管理・楽しみのない毎日"},
};

const MBTI_GROUPS=[
  {label:"分析家 (NT)",color:"#7c3aed",types:["INTJ","INTP","ENTJ","ENTP"]},
  {label:"外交官 (NF)",color:"#059669",types:["INFJ","INFP","ENFJ","ENFP"]},
  {label:"番人 (SJ)",  color:"#2563eb",types:["ISTJ","ISFJ","ESTJ","ESFJ"]},
  {label:"探検家 (SP)",color:"#d97706",types:["ISTP","ISFP","ESTP","ESFP"]},
];
const MBTI_DESC={INTJ:"建築家",INTP:"論理学者",ENTJ:"指揮官",ENTP:"討論者",INFJ:"提唱者",INFP:"仲介者",ENFJ:"主人公",ENFP:"広報運動家",ISTJ:"管理者",ISFJ:"擁護者",ESTJ:"幹部",ESFJ:"領事",ISTP:"巨匠",ISFP:"冒険家",ESTP:"起業家",ESFP:"エンターテイナー"};

/* ══ MBTI × ホフステード6次元 統合分析エンジン ══
   ペア4セクション（4パターン）＋ソロ2セクション（2パターン）＝20ブロック。
   組合せは 4^4 × 2^2 = 1,024通り。向きは本人の回答スコア（各次元50を境）で判定。 */
const MBTI_CHAR_NAME={E:"外向",I:"内向",N:"直感",S:"感覚",T:"思考",F:"感情",J:"判断",P:"知覚"};
const DIM_JA={PDI:"権力格差",IDV:"個人主義",MAS:"競争志向",UAI:"不確実性回避",LTO:"長期志向",IVR:"充足感"};

const SYNTH={
  /* ⚡ エネルギーと人間関係: MBTI E/I × IDV（個人主義） */
  energy:{
    "I-L":{title:"静かな貢献者",text:"ひとりの時間で充電しながら、仲間の輪の中では自分の役割をきっちり果たすタイプ。目立つ場所より一歩引いた場所からチームを支え、信頼を静かに積み上げていきます。人に合わせる場面が多いぶん気疲れしやすいので、ひとりに戻れる時間の確保が生命線です。"},
    "I-H":{title:"独立独歩の職人",text:"ひとりの時間を愛し、生き方も「個」で選ぶタイプ。群れずに成果で語るスタイルで、干渉されない環境では無類の集中力を発揮します。自立と孤立は紙一重——「困ったら頼る先」を2〜3人持っておくと、強みだけが残ります。"},
    "E-L":{title:"輪の中心のまとめ役",text:"人といると元気になり、仲間とのつながりも人一倍大切にするタイプ。飲み会でも職場でも自然と輪の中心になり、人と人をつなぐ潤滑油として欠かせない存在です。みんなの調整役を続けるうちに自分の希望が後回しになりがちな点だけ、意識してみてください。"},
    "E-H":{title:"越境するネットワーカー",text:"人が好きで、それでいて特定の群れに縛られないタイプ。部署も業界も国境も越えて、対等なつながりをどんどん作れる天性のハブです。つながりが広がるほど一つ一つが浅くなりやすいので、「深める相手」を意識的に選ぶとさらに強くなります。"},
  },
  /* 🗺️ 進め方: MBTI J/P × UAI(不確実性回避) */
  structure:{
    "J-H":{title:"二重の設計者",text:"心の中でも社会でも計画派。段取りが二重に効いていて、締切と品質の信頼性は最強クラスです。弱点があるとすれば想定外への耐性——「プランBまで作っておく」を習慣にすると、死角がなくなります。"},
    "J-L":{title:"内は几帳面、外は柔軟",text:"本心では計画を立てたいのに、社会では臨機応変に振る舞っているタイプ。実は頭の中で常に段取りを再計算していて、その見えない努力こそが「柔軟さ」の正体です。頑張りが外から見えにくいので、たまには準備の過程も口に出してみてください。"},
    "P-H":{title:"外向けの優等生",text:"本来は流れに任せたいのに、社会では計画的に振る舞っているタイプ。環境に鍛えられた後天的な段取り力の持ち主で、締切前の集中力と帳尻合わせのうまさは天下一品です。ただし無理が続くと反動が来るので、あえて予定を入れない日を作るのがおすすめです。"},
    "P-L":{title:"完全な即興家",text:"心も行動も即興派。変化やハプニングをむしろ楽しみ、その場の最適解を見つける速さは誰にも負けません。長期の案件だけは苦手になりやすいので、「小さな締切」を自分に課す仕組みを外部に持つとバランスが取れます。"},
  },
  /* ⚖️ 決め方と勝負ごと: MBTI T/F × MAS(競争志向) */
  decision:{
    "T-H":{title:"冷静な達成者",text:"理屈で決めて、勝ちを狙うタイプ。感情に流されず目標への最短ルートを引ける実行家で、数字と成果で語れる環境なら最強です。正しさで押し切る前に、周囲の感情へ一言ケアを足すだけで、敵がいなくなります。"},
    "T-L":{title:"合理的調停者",text:"理屈で考えるけれど、争いより調和を選ぶタイプ。論理で場を整理しながら角を立てない、会議の影のMVPです。遠慮して主張を引っ込めがちなので、「あと一歩だけ強く言う」を意識すると評価が跳ね上がります。"},
    "F-H":{title:"情熱の闘士",text:"気持ちで動き、勝負にも燃えるタイプ。仲間のため・信念のためなら、周囲が驚く突破力を発揮します。熱が空回りしないよう、主張に数字の裏付けを一つ添える習慣をつけると、無敵になります。"},
    "F-L":{title:"共感の癒し手",text:"気持ちで決めて、調和を大切にするタイプ。人の痛みにいち早く気づく力は、チームの安全網そのものです。その優しさが「自分の後回し」にならないよう、自分の希望も声に出す練習をしてみてください。"},
  },
  /* ⏳ 時間の使い方: MBTI N/S × LTO(長期志向) */
  horizon:{
    "N-H":{title:"未来のビジョナリー",text:"新しい可能性を追いかけ、社会でも未来に備えるタイプ。10年後の絵を描いて、そこから逆算して今日を決められる生まれつきの戦略家です。足元の細かい実務は、得意な人に任せる勇気を持つと構想に集中できます。"},
    "N-L":{title:"今すぐ試す実験者",text:"アイデアが好きで、今を生きるタイプ。思いついたら即プロトタイプ、の高速実験スタイルです。飽きっぽさは弱点ではなく探索能力——ただし「続ける仕組み」だけは、リマインダーや仲間など外部に持ってください。"},
    "S-H":{title:"コツコツ職人",text:"現実的で、未来に備えるタイプ。今日の一歩を10年積み上げる、複利型の努力家です。派手さはありませんが、気づけば誰も追いつけない場所にいる——それがこの組合せの必勝パターンです。"},
    "S-L":{title:"目の前の実務家",text:"現実的で、今を生きるタイプ。目の前の課題を確実に片付ける、現場の即戦力です。長期の話が苦手に感じたら「今月やることは何か」に翻訳してみてください。急にあなたの得意分野に変わります。"},
  },
  /* 👑 上下関係との付き合い方: PDI（MBTIに対応概念なし・単独分析） */
  power:{
    H:{title:"秩序を力に変える人",text:"役割分担や上下関係がはっきりした環境で、安心して力を出せるタイプ。目上を立て、筋を通すことが自然にできるので、組織の中で確実に信頼を積み上げていきます。序列が曖昧な場では物足りなさを感じることも。信頼できるリーダーの存在が、あなたの実行力のエンジンです。"},
    L:{title:"対等をつらぬく人",text:"肩書きより中身で人と付き合うタイプ。おかしいと思えば、相手が誰でも意見を言えます。堅い上下関係の組織では窮屈さを感じやすいので、フラットな文化の職場やチームを選ぶと、実力が素直に発揮されます。"},
  },
  /* 🎉 楽しみとの付き合い方: IVR（MBTIに対応概念なし・単独分析） */
  joy:{
    H:{title:"人生を味わう人",text:"楽しいことに時間もお金も素直に使えるタイプ。よく笑い、よく遊び、その明るさが周囲の元気の源にもなっています。楽しみを我慢しすぎる環境では消耗するので、遊びの予定を先にカレンダーへ入れるくらいでちょうどいいバランスです。"},
    L:{title:"自分を律する人",text:"欲求に流されず、自分をコントロールできるタイプ。遊んでいる最中に「こんなことしていていいのかな」と罪悪感を覚えることもありますが、それは真面目さの裏返しです。ときどき「今日は楽しむ日」と自分に許可を出すと、バランスが完成します。"},
  },
};
const SYNTH_META=[
  {key:"energy",   icon:"⚡", label:"エネルギーと人間関係",   dim:"IDV", mbtiIdx:0},
  {key:"structure",icon:"🗺️", label:"進め方",               dim:"UAI", mbtiIdx:3},
  {key:"decision", icon:"⚖️", label:"決め方と勝負ごと",       dim:"MAS", mbtiIdx:2},
  {key:"horizon",  icon:"⏳", label:"時間の使い方",           dim:"LTO", mbtiIdx:1},
  {key:"power",    icon:"👑", label:"上下関係との付き合い方", dim:"PDI", solo:true},
  {key:"joy",      icon:"🎉", label:"楽しみとの付き合い方",   dim:"IVR", solo:true},
];
function synthesizeProfile(mbti,scores){
  if(!mbti||mbti==="不明"||!scores)return null;
  const sections=SYNTH_META.map(m=>{
    const v=scores[m.dim];const side=v>=50?"H":"L";
    const block=m.solo?SYNTH[m.key][side]:SYNTH[m.key][`${mbti[m.mbtiIdx]}-${side}`];
    if(!block)return null;
    return{...m,mbtiChar:m.solo?null:mbti[m.mbtiIdx],side,val:Math.round(v),close:Math.abs(v-50)<5,title:block.title,text:block.text};
  }).filter(Boolean);
  return sections.length===6?{sections,mbti}:null;
}

function computeScores(answers,questions){
  const sum={PDI:0,IDV:0,MAS:0,UAI:0,LTO:0,IVR:0},cnt={PDI:0,IDV:0,MAS:0,UAI:0,LTO:0,IVR:0};
  questions.forEach(q=>{const v=answers[q.id];if(v==null)return;sum[q.dim]+=q.reverse?6-v:v;cnt[q.dim]++;});
  const s={};for(const d of Object.keys(sum))s[d]=cnt[d]>0?Math.round(sum[d]/(cnt[d]*5)*100):50;return s;
}
/* ── 次元ごとの標準偏差（13カ国の実データから算出）── */
const DIM_SD=(()=>{
  const dims=["PDI","IDV","MAS","UAI","LTO","IVR"];const sd={};
  dims.forEach(k=>{
    const vals=Object.values(TYPES).filter(t=>!t.phantom).map(t=>t.hofstede[k]);
    const m=vals.reduce((a,b)=>a+b,0)/vals.length;
    sd[k]=Math.sqrt(vals.reduce((s,v)=>s+Math.pow(v-m,2),0)/vals.length)||1;
  });
  return sd;
})();

/* ── 実際のホフステード国別スコアとの標準化距離計算 ── */
function computeCountryMatches(scores){
  const dims=["PDI","IDV","MAS","UAI","LTO","IVR"];
  return Object.entries(TYPES).map(([code,t])=>{
    const z=Math.sqrt(dims.reduce((s,k)=>s+Math.pow(((scores[k]??50)-t.hofstede[k])/DIM_SD[k],2),0)/dims.length);
    return{code,sim:Math.max(0,Math.min(100,Math.round(100-z*30)))};
  }).sort((a,b)=>b.sim-a.sim);
}

/* ── 回答の信頼性チェック（逆転項目の一貫性）── */
function computeReliability(answers,questions){
  const vals=questions.map(q=>answers[q.id]).filter(v=>v!=null);
  if(vals.length<4)return{level:"高",note:""};
  if(vals.every(v=>v===vals[0]))return{level:"低",note:"すべて同じ回答が選択されています。結果の精度が低い可能性があります。直感で答え直すことをおすすめします。"};
  const dims={};
  questions.forEach(q=>{
    const v=answers[q.id];if(v==null)return;
    dims[q.dim]=dims[q.dim]||{n:[],r:[]};
    (q.reverse?dims[q.dim].r:dims[q.dim].n).push(v);
  });
  const gaps=[];
  Object.values(dims).forEach(d=>{
    if(d.n.length&&d.r.length){
      const mn=d.n.reduce((a,b)=>a+b,0)/d.n.length;
      const mr=d.r.reduce((a,b)=>a+b,0)/d.r.length;
      gaps.push(Math.abs(mn-(6-mr)));
    }
  });
  if(!gaps.length)return{level:"高",note:""};
  const avg=gaps.reduce((a,b)=>a+b,0)/gaps.length;
  if(avg>=1.8)return{level:"低",note:"逆転項目の回答に矛盾が多く見られます。直感で答え直すと精度が上がります。"};
  if(avg>=1.1)return{level:"中",note:"一部の回答にゆらぎがありますが、概ね信頼できる結果です。"};
  return{level:"高",note:"回答パターンは一貫しています。信頼性の高い結果です。"};
}
/* ── 軸の強度ラベル ── */
function axisStrength(v){
  const inten=Math.abs(v-50)*2;
  if(inten>=70)return"非常に強い";
  if(inten>=40)return"明確";
  if(inten>=15)return"やや";
  return"中間的";
}

const DIM_LABELS={PDI:"権力格差",IDV:"個人主義",MAS:"競争志向",UAI:"不確実回避",LTO:"長期志向",IVR:"充足感"};
const DIM_BADGE={PDI:{label:"権力格差",color:"#db2777"},IDV:{label:"個人主義",color:"#2563eb"},MAS:{label:"競争志向",color:"#d97706"},UAI:{label:"不確実性回避",color:"#7c3aed"},LTO:{label:"長期志向",color:"#059669"},IVR:{label:"充足感",color:"#0891b2"}};
const CHOICES=[{value:5,label:"強くそう思う"},{value:4,label:"そう思う"},{value:3,label:"どちらでもない"},{value:2,label:"あまり思わない"},{value:1,label:"全くそう思わない"}];
const DIM_ORDER=["PDI","IDV","MAS","UAI","LTO","IVR"];
const DIM_META={
  PDI:{label:"権力格差（PDI）",  low:"フラット重視",   high:"秩序・上下を尊重"},
  IDV:{label:"個人主義（IDV）",  low:"みんな・絆",     high:"自分・自立"},
  MAS:{label:"競争志向（MAS）",  low:"調和・生活の質", high:"達成・競争"},
  UAI:{label:"不確実性回避（UAI）",low:"変化に柔軟",   high:"準備・確実さ"},
  LTO:{label:"長期志向（LTO）",  low:"今・この瞬間",   high:"未来への備え"},
  IVR:{label:"充足感（IVR）",    low:"自制・控えめ",   high:"楽しみを追求"},
};

const STORE_KEY="skshindan_progress_v1";
/* 進捗保存: メモリ内保持（同一セッション内で有効）。
   ブラウザストレージはプレビュー環境で利用できないため使用しない。
   自前ドメインへデプロイする際は、下の3メソッドを localStorage 実装に差し替えるだけで
   タブを閉じても復帰できる永続保存になります。 */
/* ══ ④ 匿名データ収集・計測（デフォルト無効・ゼロ依存）══
   有効化: DATA_COLLECT.enabled=true にして Supabase の URL / anonキー を設定。
   送信は匿名の統計情報のみ（スコア・判定・所要秒）。個人情報・自由記述は一切送らない。
   失敗してもUXに影響しない（fire-and-forget）。テーブルDDLは仕様書15章参照。 */
const DATA_COLLECT={enabled:false,url:"",anonKey:"",table:"results"};
function trackEvent(name,payload){
  try{if(typeof window!=="undefined"&&typeof window.gtag==="function")window.gtag("event",name,payload||{});}catch(e){}
}
function submitResult(rec){
  if(!DATA_COLLECT.enabled||!DATA_COLLECT.url)return;
  try{
    fetch(`${DATA_COLLECT.url}/rest/v1/${DATA_COLLECT.table}`,{
      method:"POST",
      headers:{"Content-Type":"application/json",apikey:DATA_COLLECT.anonKey,Authorization:`Bearer ${DATA_COLLECT.anonKey}`,Prefer:"return=minimal"},
      body:JSON.stringify(rec),
      keepalive:true,
    }).catch(()=>{});
  }catch(e){}
}

/* ── 結果のURL共有: スコア等をURLハッシュへ符号化（サーバー不要で結果を再現・リロードでも消えない）── */
function encodeResultHash(scores,mbti,mode,relLevel){
  const d=["PDI","IDV","MAS","UAI","LTO","IVR"].map(k=>Math.max(0,Math.min(100,Math.round(scores[k]??50))));
  const m=mbti&&mbti!=="不明"?mbti:"X";
  const r=relLevel==="低"?"l":relLevel==="中"?"m":"h";
  return `r=${d.join(".")}.${m}.${mode==="simple"?"s":"f"}.${r}`;
}
function decodeResultHash(hash){
  try{
    const m=/^#?r=(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.([A-Z]{4}|X)\.([sf])\.([hml])$/.exec(hash||"");
    if(!m)return null;
    const vals=m.slice(1,7).map(Number);
    if(vals.some(v=>v<0||v>100))return null;
    const mbti=m[7]==="X"?"不明":m[7];
    if(mbti!=="不明"&&!MBTI_DESC[mbti])return null;
    return{scores:{PDI:vals[0],IDV:vals[1],MAS:vals[2],UAI:vals[3],LTO:vals[4],IVR:vals[5]},mbti,mode:m[8]==="s"?"simple":"detail",relLevel:m[9]==="l"?"低":m[9]==="m"?"中":"高"};
  }catch(e){return null;}
}
const REL_NOTES={"高":"回答パターンは一貫しています。信頼性の高い結果です。","中":"一部の回答にゆらぎがありますが、概ね信頼できる結果です。","低":"回答の一貫性が低い可能性があります。結果は参考程度にご覧ください。"};
function buildResultFromHash(dec){
  try{
    const matches=computeCountryMatches(dec.scores);
    const code=matches[0].code;
    return{scores:dec.scores,code,type:TYPES[code],matches,
      synthesis:synthesizeProfile(dec.mbti,dec.scores),
      compat:getCompatibilityRanking(code),
      reliability:{level:dec.relLevel,note:REL_NOTES[dec.relLevel]}};
  }catch(e){return null;}
}

/* ══ 2人の相性診断エンジン（Version 24）══
   相手の「相性コード」（＝結果URLハッシュと同一形式）から6次元スコアを復元し、
   決定論的に相性を算出。テキストは6次元×近い/離れているの12ブロック合成。AI・サーバー不要。 */
function parsePartnerInput(str){
  if(!str)return null;
  const m=/r=\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\.(?:[A-Z]{4}|X)\.[sf]\.[hml]/.exec(String(str).trim());
  return m?decodeResultHash("#"+m[0]):null;
}
const PAIR_TEXT={
  PDI:{near:"上下関係や秩序との距離感がほぼ同じ2人。目上への接し方、ルールへの構え方で「わかる」が多く、組織や家族の話が噛み合います。",
       far:"片方は筋と序列を大切にし、片方はフラットに踏み込むスタイル。「礼儀がなってない」「堅苦しい」と感じたら、それは性格ではなく価値観の違いです。かしこまった場面と率直さが要る場面で担当を分けると、内にも外にも強いペアになります。"},
  IDV:{near:"「一緒にいる時間」と「ひとりの時間」のバランス感覚が近い2人。距離の取り方で消耗しない、いちばん楽な組み合わせです。",
       far:"一緒にいたい人と、ひとりの充電が必要な人。すれ違いの正体は愛情の差ではなく充電方式の違いです。「ひとり時間はお互いの電源ケーブル」と合意できれば、束縛のない強い信頼に変わります。"},
  MAS:{near:"頑張り方の温度が同じ2人。勝負どころの感覚も、休むタイミングも合わせやすい関係です。",
       far:"高みを目指したい人と、穏やかに暮らしたい人。アクセルとブレーキが1台に揃った、実は完成度の高いコンビです。相手の野心（またはゆとり）を否定しないことが唯一のルール。"},
  UAI:{near:"計画の立て方・準備の量がほぼ同じで、旅行や引っ越しなど段取りが要る場面でストレスが少ない2人です。",
       far:"石橋を叩く人と、まず飛び込む人。旅行の準備で揉める典型パターンですが、「段取り担当」と「ハプニング担当」に分ければ、想定内も想定外も楽しめる最強の旅チームになります。"},
  LTO:{near:"お金と将来の話が噛み合う2人。貯める・備えるのペースが近く、長期の計画を一緒に立てやすい関係です。",
       far:"未来に備えたい人と、今を楽しみたい人。お金の使い方でぶつかりやすいペアですが、予算を「将来枠」と「今日を楽しむ枠」に最初から分けておくと、驚くほど平和になります。"},
  IVR:{near:"遊び方・休み方のリズムが合う2人。盛り上がりたい日と、静かに過ごしたい日のタイミングが揃いやすい関係です。",
       far:"パーッと楽しみたい人と、ほどほどでいい人。誘いを断られても嫌われたわけではなく、楽しみの適量が違うだけ。「全力で遊ぶ日」を月に何回か決めておくと、両方が満たされます。"},
};
function computePair(myScores,dec){
  const ps=dec.scores;
  const z=Math.sqrt(DIM_ORDER.reduce((s,k)=>s+Math.pow(((myScores[k]??50)-(ps[k]??50))/DIM_SD[k],2),0)/6);
  const sim=Math.max(0,Math.min(100,Math.round(100-z*30)));
  const gaps=DIM_ORDER.map(k=>({dim:k,me:Math.round(myScores[k]??50),them:Math.round(ps[k]??50),gap:Math.abs(Math.round((myScores[k]??50)-(ps[k]??50)))}));
  const sorted=[...gaps].sort((a,b)=>a.gap-b.gap);
  const harmony=sorted[0];
  const frictions=sorted.slice(-2).reverse().filter(g=>g.gap>=20);
  const pm=computeCountryMatches(ps)[0];
  let level,levelText;
  if(sim>=85){level="鏡のような2人";levelText="ほぼ同じ価値観。説明のいらない楽さがある一方、弱点も同じ方向に偏りがちです。あえて外の視点を借りると、さらに強くなります。";}
  else if(sim>=70){level="よく似た2人";levelText="大きな価値観が同じで、細部の違いがちょうどいい刺激になる組み合わせです。";}
  else if(sim>=55){level="ほどよい距離の2人";levelText="共通の土台と、互いに持っていない視点の両方があるバランス型です。";}
  else if(sim>=40){level="違いから学ぶ2人";levelText="価値観はけっこう違います。ぶつかる前に「担当分け」ができると、一気に強いチームになります。";}
  else{level="正反対の補完ペア";levelText="ほぼ逆の価値観。すれ違いは起きやすいですが、力を合わせれば1人では絶対に届かない範囲をカバーできる2人です。";}
  return{sim,level,levelText,gaps,harmony,frictions,partner:{scores:ps,mbti:dec.mbti,match:pm,type:TYPES[pm.code]}};
}

/* 2人の位置を1本のバーに重ねて表示 */
function PairBar({label,me,them,accent}){
  return (
    <div style={{marginBottom:11}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <span style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,0.75)"}}>{label}</span>
        <span style={{fontSize:10,fontFamily:"monospace",color:"rgba(255,255,255,0.45)"}}>●あなた{me}　○相手{them}</span>
      </div>
      <div style={{position:"relative",height:10,background:"rgba(255,255,255,0.08)",borderRadius:5}}>
        <div style={{position:"absolute",left:`${Math.min(me,them)}%`,width:`${Math.max(2,Math.abs(me-them))}%`,top:0,height:10,background:`${accent}30`,borderRadius:5}}/>
        <div style={{position:"absolute",left:`calc(${me}% - 6px)`,top:-1,width:12,height:12,borderRadius:"50%",background:accent,boxShadow:"0 0 6px rgba(0,0,0,0.4)"}}/>
        <div style={{position:"absolute",left:`calc(${them}% - 6px)`,top:-1,width:12,height:12,borderRadius:"50%",background:"#0b0f14",border:`2.5px solid ${accent}`,boxSizing:"border-box"}}/>
      </div>
    </div>
  );
}


let _progress=null;
const safeStore={
  get(){return _progress;},
  set(d){try{_progress=JSON.parse(JSON.stringify(d));}catch(e){_progress=null;}},
  clear(){_progress=null;},
};

function useIsMobile(){
  const[m,setM]=useState(typeof window!=="undefined"?window.innerWidth<768:false);
  useEffect(()=>{const fn=()=>setM(window.innerWidth<768);window.addEventListener("resize",fn);return()=>window.removeEventListener("resize",fn);},[]);
  return m;
}

/* ── SNS Share Modal ── */
function ShareModal({typeName,country,flag,sim,ac,lt,onClose}){
  const[copied,setCopied]=useState(false);
  const shareText=`🌏 性格国籍診断の結果

${flag} ${country}「${typeName}」${sim!=null?`（マッチ度${sim}%）`:""}

#性格国籍診断 #価値観診断`;
  const pageUrl=typeof window!=="undefined"?window.location.href:"https://example.com";

  function copyUrl(){
    navigator.clipboard?.writeText(pageUrl).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});
  }
  function copyForIG(){
    navigator.clipboard?.writeText(`性格国籍診断の結果

${flag} ${country}「${typeName}」${sim!=null?`（マッチ度${sim}%）`:""}

#性格国籍診断 #価値観診断 #性格診断`).then(()=>alert("📋 テキストをコピーしました！Instagramのキャプションに貼り付けてください。"));
  }
  const encodedText=encodeURIComponent(shareText);
  const encodedUrl=encodeURIComponent(pageUrl);

  /* Canvas APIで結果カード画像を生成してダウンロード */
  function saveImage(){
    try{
      const cv=document.createElement("canvas");cv.width=1080;cv.height=1080;
      const ctx=cv.getContext("2d");
      const g=ctx.createLinearGradient(0,0,1080,1080);
      g.addColorStop(0,"#0a0a1a");g.addColorStop(0.55,"#14142a");g.addColorStop(1,"#1a1a2e");
      ctx.fillStyle=g;ctx.fillRect(0,0,1080,1080);
      ctx.fillStyle=ac+"1c";ctx.beginPath();ctx.arc(540,340,320,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=ac+"14";ctx.beginPath();ctx.arc(540,340,420,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle=ac+"55";ctx.lineWidth=3;
      ctx.strokeRect(48,48,984,984);
      ctx.textAlign="center";
      ctx.fillStyle="rgba(255,255,255,0.55)";ctx.font="600 34px 'Noto Sans JP',sans-serif";
      ctx.fillText("性 格 国 籍 診 断",540,130);
      ctx.font="210px sans-serif";ctx.fillText(flag,540,430);
      ctx.fillStyle="#ffffff";ctx.font="900 68px 'Noto Sans JP',sans-serif";
      ctx.fillText(country,540,610);
      ctx.font="700 50px 'Noto Sans JP',sans-serif";
      ctx.fillText("「"+typeName+"」",540,700);
      if(sim!=null){
        ctx.fillStyle=ac;ctx.font="bold 46px monospace";
        ctx.fillText("マッチ度 "+sim+"%",540,840);
      }
      ctx.fillStyle="rgba(255,255,255,0.38)";ctx.font="30px 'Noto Sans JP',sans-serif";
      ctx.fillText("#性格国籍診断  #ホフステード",540,970);
      const a=document.createElement("a");
      a.download="seikaku-kokuseki-result.png";
      a.href=cv.toDataURL("image/png");
      a.click();
    }catch(e){alert("画像の生成に失敗しました。スクリーンショットをご利用ください。");}
  }

  const options=[
    {icon:"🔗",label:"URLをコピー",sublabel:copied?"コピーしました！":"開いた人にあなたの結果が表示されます",color:"#64748b",action:copyUrl,isCopied:copied},
    {icon:"🖼️",label:"結果画像を保存",sublabel:"シェア用カード画像（PNG）をダウンロード",color:"#8b5cf6",action:saveImage},
    {icon:"𝕏",label:"Xでシェア",sublabel:"ポストする",color:"#000000",href:`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`},
    {icon:"📸",label:"Instagramにシェア",sublabel:"テキストをコピーしてInstagramに貼り付け",color:"#E1306C",action:copyForIG},
    {icon:"💬",label:"LINEでシェア",sublabel:"LINEで送る",color:"#00B900",href:`https://social-plugins.line.me/lineit/share?url=${encodedUrl}&text=${encodedText}`},
  ];

  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",zIndex:9999,display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"fadeIn .2s ease",backdropFilter:"blur(4px)"}}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:480,background:"#1a1a2e",borderRadius:"20px 20px 0 0",padding:"24px 20px 40px",animation:"slideUp .3s ease",border:`1px solid ${ac}33`,borderBottom:"none"}}>
        {/* Handle bar */}
        <div style={{width:40,height:4,background:"rgba(255,255,255,0.2)",borderRadius:2,margin:"0 auto 20px"}}/>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:36,marginBottom:8}}>{flag}</div>
          <div style={{fontSize:14,fontWeight:700,color:"#fff",marginBottom:3}}>{country}「{typeName}」</div>
          {sim!=null&&<div style={{fontFamily:"monospace",fontSize:12,color:ac,fontWeight:700}}>マッチ度 {sim}%</div>}
        </div>
        <p style={{textAlign:"center",fontSize:13,color:"rgba(255,255,255,0.5)",marginBottom:20}}>シェア方法を選んでください</p>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {options.map((opt,i)=>(
            opt.href
              ? <a key={i} href={opt.href} target="_blank" rel="noopener noreferrer"
                  style={{display:"flex",alignItems:"center",gap:14,padding:"14px 18px",borderRadius:14,background:`${opt.color}15`,border:`1px solid ${opt.color}44`,textDecoration:"none",transition:"all .15s ease"}}
                  onMouseEnter={e=>{e.currentTarget.style.background=`${opt.color}28`;}}
                  onMouseLeave={e=>{e.currentTarget.style.background=`${opt.color}15`;}}>
                  <span style={{fontSize:20,flexShrink:0,width:28,textAlign:"center"}}>{opt.icon}</span>
                  <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700,color:"#fff"}}>{opt.label}</div><div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginTop:1}}>{opt.sublabel}</div></div>
                  <span style={{fontSize:16,color:"rgba(255,255,255,0.3)"}}>→</span>
                </a>
              : <button key={i} onClick={opt.action}
                  style={{display:"flex",alignItems:"center",gap:14,padding:"14px 18px",borderRadius:14,background:opt.isCopied?"rgba(74,222,128,0.15)":`${opt.color}15`,border:`1px solid ${opt.isCopied?"rgba(74,222,128,0.5)":opt.color+"44"}`,textAlign:"left",width:"100%",transition:"all .15s ease"}}
                  onMouseEnter={e=>{if(!opt.isCopied)e.currentTarget.style.background=`${opt.color}28`;}}
                  onMouseLeave={e=>{if(!opt.isCopied)e.currentTarget.style.background=`${opt.color}15`;}}>
                  <span style={{fontSize:20,flexShrink:0,width:28,textAlign:"center"}}>{opt.isCopied?"✅":opt.icon}</span>
                  <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700,color:opt.isCopied?"#4ade80":"#fff"}}>{opt.isCopied?"コピーしました！":opt.label}</div><div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginTop:1}}>{opt.sublabel}</div></div>
                </button>
          ))}
        </div>
        <button onClick={onClose} style={{width:"100%",marginTop:14,padding:"13px",borderRadius:12,background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.1)",color:"rgba(255,255,255,0.5)",fontSize:14,fontWeight:600}}>閉じる</button>
      </div>
    </div>
  );
}

/* ── Hofstede 6次元イラスト ── */
function HofstedeIllustration(){
  const dims=[
    {key:"PDI",label:"権力格差",icon:"👑",desc:"上下関係を大事にする？",color:"#db2777"},
    {key:"IDV",label:"個人主義",icon:"🧍",desc:"自分派？みんな派？",color:"#2563eb"},
    {key:"MAS",label:"競争志向",icon:"🏆",desc:"勝ち負け派？仲良し派？",color:"#d97706"},
    {key:"UAI",label:"不確実回避",icon:"🗺️",desc:"準備派？ぶっつけ派？",color:"#7c3aed"},
    {key:"LTO",label:"長期志向",icon:"🌱",desc:"将来のため派？今派？",color:"#059669"},
    {key:"IVR",label:"充足感",icon:"🎉",desc:"遊びは全力派？ほどほど派？",color:"#0891b2"},
  ];
  return(
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginTop:16}}>
      {dims.map(d=>(
        <div key={d.key} style={{background:LIGHT_CARD,border:`1.5px solid ${d.color}22`,borderRadius:12,padding:"12px 10px",textAlign:"center",boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
          <div style={{fontSize:24,marginBottom:5,lineHeight:1}}>{d.icon}</div>
          <div style={{fontSize:11,fontWeight:700,color:d.color,fontFamily:"monospace",marginBottom:3}}>{d.key}</div>
          <div style={{fontSize:11,fontWeight:700,color:LIGHT_TEXT,marginBottom:2}}>{d.label}</div>
          <div style={{fontSize:10,color:LIGHT_SUBTLE,lineHeight:1.4}}>{d.desc}</div>
        </div>
      ))}
    </div>
  );
}

function RadarChart({scores,accent,size=240}){
  const dims=Object.keys(DIM_LABELS);const n=dims.length;
  const cx=size/2,cy=size/2,r=size*0.3;const step=(2*Math.PI)/n;
  const pt=(i,rad)=>({x:cx+rad*Math.sin(i*step),y:cy-rad*Math.cos(i*step)});
  const grids=[.25,.5,.75,1].map(f=>{const pts=dims.map((_,i)=>{const p=pt(i,r*f);return `${p.x},${p.y}`;});return <polygon key={f} points={pts.join(" ")} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>;});
  const spokes=dims.map((_,i)=>{const e=pt(i,r);return <line key={i} x1={cx} y1={cy} x2={e.x} y2={e.y} stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>;});
  const dpts=dims.map((d,i)=>pt(i,r*(scores[d]??50)/100));
  return(
    <svg width={size} height={size} style={{overflow:"visible"}}>
      {grids}{spokes}
      <polygon points={dpts.map(p=>`${p.x},${p.y}`).join(" ")} fill={accent+"22"} stroke={accent} strokeWidth="2.5" strokeLinejoin="round"/>
      {dpts.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="5" fill={accent} stroke="rgba(0,0,0,0.4)" strokeWidth="2"/>)}
      {dims.map((d,i)=>{const pos=pt(i,r*1.46);return(<g key={d}><text x={pos.x} y={pos.y-7} textAnchor="middle" fontSize="8.5" fill="rgba(255,255,255,0.45)" fontFamily="sans-serif">{DIM_LABELS[d]}</text><text x={pos.x} y={pos.y+6} textAnchor="middle" fontSize="11" fontWeight="700" fill={accent} fontFamily="monospace">{scores[d]??50}</text></g>);})}
    </svg>
  );
}

function ResultScoreBar({label,value,accent,lowLabel,highLabel,th=50}){
  const hi=value>=th;
  return(
    <div style={{marginBottom:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
        <span style={{fontSize:13,fontWeight:700,color:"#fff"}}>{label}</span>
        <span style={{fontSize:11,fontWeight:600,color:hi?accent:"rgba(255,255,255,0.4)",fontFamily:"monospace"}}>{hi?"HIGH":"LOW"} · {value} · {axisStrength(value)}</span>
      </div>
      <div style={{height:10,background:"rgba(255,255,255,0.1)",borderRadius:6,position:"relative"}}>
        <div style={{height:"100%",width:`${value}%`,borderRadius:6,background:`linear-gradient(90deg,${accent}55,${accent})`,transition:"width 1.2s cubic-bezier(.34,1.56,.64,1)"}}/>
        <div style={{position:"absolute",left:`${th}%`,top:-2,width:2,height:14,background:"rgba(255,255,255,0.25)",borderRadius:1}}/>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
        <span style={hi?{fontSize:10,fontWeight:400,color:"rgba(255,255,255,0.28)"}:{fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.82)"}}>{lowLabel}</span>
        <span style={hi?{fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.82)"}:{fontSize:10,fontWeight:400,color:"rgba(255,255,255,0.28)"}}>{highLabel}</span>
      </div>
    </div>
  );
}

function RCard({title,icon,ac,children,compact}){
  return(
    <div style={{background:"rgba(0,0,0,0.38)",border:`1px solid ${ac}22`,borderRadius:16,padding:compact?"14px 16px":"20px 18px",marginBottom:12,backdropFilter:"blur(12px)"}}>
      {title&&<div style={{fontFamily:"monospace",fontSize:10,fontWeight:700,color:ac,letterSpacing:"0.1em",textTransform:"uppercase",opacity:.8,marginBottom:compact?8:13}}>{icon} {title}</div>}
      {children}
    </div>
  );
}

/* ══════ エラー境界: 一部が壊れても全体を落とさない ══════ */
class ErrorBoundary extends Component{
  constructor(p){super(p);this.state={err:null};}
  static getDerivedStateFromError(err){return{err};}
  componentDidCatch(err,info){console.error("ErrorBoundary:",err,info);}
  render(){
    if(this.state.err)return(
      <div style={{background:"rgba(0,0,0,0.38)",border:"1px solid rgba(251,146,60,0.4)",borderRadius:16,padding:"18px 16px",marginBottom:12}}>
        <div style={{fontSize:13,fontWeight:800,color:"#fb923c",marginBottom:6}}>⚠ この部分の表示でエラーが発生しました</div>
        <p style={{fontSize:12,color:"rgba(255,255,255,0.6)",lineHeight:1.8,marginBottom:10}}>他のタブは正常にご覧いただけます。詳細: {String(this.state.err?.message||this.state.err).slice(0,120)}</p>
        <button onClick={()=>this.setState({err:null})} style={{background:"rgba(251,146,60,0.15)",border:"1px solid rgba(251,146,60,0.45)",color:"#fb923c",borderRadius:8,padding:"7px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>再表示する</button>
      </div>
    );
    return this.props.children;
  }
}

/* ══════ MAIN APP ══════ */
export default function App(){
  /* URLハッシュに結果があれば復元（共有リンク・リロード対応） */
  const _fromUrl=(()=>{try{
    const dec=typeof window!=="undefined"?decodeResultHash(window.location.hash):null;
    return dec?{dec,result:buildResultFromHash(dec)}:null;
  }catch(e){return null;}})();
  const[screen,setScreen]=useState(_fromUrl&&_fromUrl.result?"result":"home");
  const[mode,setMode]=useState(_fromUrl?_fromUrl.dec.mode:null);
  const[mbti,setMbti]=useState(_fromUrl?_fromUrl.dec.mbti:null);
  const[cur,setCur]=useState(0);
  const[ans,setAns]=useState({});
  const[result,setResult]=useState(_fromUrl?_fromUrl.result:null);
  const[saved,setSaved]=useState(()=>safeStore.get());
  const isMobile=useIsMobile();
  const qs=mode==="simple"?SIMPLE_QS:QUESTIONS;
  const q=qs[cur];

  function startMode(m){setMode(m);setScreen("mbti");}
  function resume(){
    if(!saved)return;
    const savedQs=saved.mode==="simple"?SIMPLE_QS:QUESTIONS;
    setMode(saved.mode);setMbti(saved.mbti??null);
    setAns(saved.ans||{});setCur(Math.min(saved.cur||0,savedQs.length-1));
    setScreen("quiz");
  }
  function selectMBTI(m){setMbti(m);setCur(0);setAns({});setScreen("quiz");trackEvent("quiz_start",{mode,type_input:m!=="不明"});window.__quizT0=Date.now();}
  function answer(v){
    const next={...ans,[q.id]:v};setAns(next);
    if(cur<qs.length-1){
      safeStore.set({mode,mbti,cur:cur+1,ans:next});
      setTimeout(()=>setCur(c=>c+1),90);
    }
    else{
      safeStore.clear();setSaved(null);
      const scores=computeScores(next,qs);
      const matches=computeCountryMatches(scores);
      const code=matches[0].code;
      const type=TYPES[code]??TYPES["SLAD"];
      const synthesis=synthesizeProfile(mbti,scores);
      const compat=getCompatibilityRanking(code);
      const reliability=computeReliability(next,qs);
      setResult({scores,code,type,matches,synthesis,compat,reliability});
      try{window.history.replaceState(null,"","#"+encodeResultHash(scores,mbti,mode,reliability.level));}catch(e){}
      trackEvent("quiz_complete",{mode,country:type.country,sim:matches[0].sim});
      submitResult({mode,mbti:mbti!=="不明"?mbti:null,pdi:scores.PDI,idv:scores.IDV,mas:scores.MAS,uai:scores.UAI,lto:scores.LTO,ivr:scores.IVR,country:type.country,sim:matches[0].sim,reliability:reliability.level,duration_sec:window.__quizT0?Math.round((Date.now()-window.__quizT0)/1000):null});
      setTimeout(()=>setScreen("result"),150);
    }
  }
  function back(){
    if(screen==="mbti")setScreen("home");
    else if(screen==="quiz"&&cur===0)setScreen("mbti");
    else if(screen==="quiz")setCur(c=>c-1);
  }
  function restart(){
    try{window.history.replaceState(null,"",window.location.pathname+window.location.search);}catch(e){}safeStore.clear();setSaved(null);setScreen("home");setMode(null);setMbti(null);setCur(0);setAns({});setResult(null);}

  return(
    <div style={screen==="result"?{minHeight:"100vh"}:{background:LIGHT_BG,minHeight:"100vh"}}>
      <style>{BASE_STYLES}</style>
      {screen==="home"   &&<HomeScreen   onStart={startMode} saved={saved} onResume={resume} isMobile={isMobile}/>}
      {screen==="mbti"   &&<MBTIScreen   mode={mode} onSelect={selectMBTI} onBack={()=>setScreen("home")} isMobile={isMobile}/>}
      {screen==="quiz"   &&<QuizScreen   q={q} cur={cur} total={qs.length} ans={ans} mode={mode} onAnswer={answer} onBack={back} isMobile={isMobile}/>}
      {screen==="result" &&result&&<ResultScreen result={result} mode={mode} mbti={mbti} onRestart={restart} isMobile={isMobile}/>}
    </div>
  );
}

/* ══════ HOME ══════ */
function HomeScreen({onStart,saved,onResume,isMobile}){
  const px=isMobile?"16px":"22px";
  return(
    <div style={{maxWidth:680,margin:"0 auto",padding:`40px ${px} 64px`,animation:"fadeUp .6s ease"}}>
      <div style={{textAlign:"center",marginBottom:28}}>
        <p style={{fontFamily:"monospace",fontSize:10,letterSpacing:"0.26em",color:LIGHT_MUTED,marginBottom:16,textTransform:"uppercase"}}>Values × 16 Types · Cultural DNA Analysis</p>
        <h1 style={{fontSize:isMobile?"clamp(32px,9vw,48px)":"clamp(38px,6vw,58px)",fontWeight:900,lineHeight:1.1,marginBottom:14,color:LIGHT_TEXT}}>
          性格国籍<br/>
          <span style={{background:"linear-gradient(90deg,#2563eb,#0891b2,#7c3aed,#db2777)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>診断</span>
        </h1>
        <p style={{fontSize:isMobile?14:15,color:LIGHT_MUTED,lineHeight:1.9,maxWidth:460,margin:"0 auto 6px"}}>
          あなたの「内側の文化」を、世界19カ国の実測データで解析。
        </p>
        <p style={{fontSize:isMobile?12:13,color:LIGHT_SUBTLE,lineHeight:1.75,maxWidth:440,margin:"0 auto"}}>
          質問に答えると「あなたが大事にしていること」が6つの数字になります。<br/>
          それを世界19カ国の実データと比べて、いちばん近い性格国籍を判定します。
        </p>
      </div>
      {saved&&saved.ans&&Object.keys(saved.ans).length>0&&(
        <button onClick={onResume} style={{width:"100%",marginBottom:16,padding:"14px 18px",borderRadius:14,background:"#fff7ed",border:"1.5px solid rgba(251,146,60,0.5)",display:"flex",alignItems:"center",gap:12,textAlign:"left",boxShadow:"0 2px 10px rgba(251,146,60,0.12)"}}>
          <span style={{fontSize:22,flexShrink:0}}>⏸️</span>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:800,color:"#c2410c"}}>前回の続きから再開する</div>
            <div style={{fontSize:11,color:"#9a3412",marginTop:2}}>{saved.mode==="simple"?"簡易診断":"詳細診断"} · {Object.keys(saved.ans).length}問回答済み</div>
          </div>
          <span style={{fontSize:13,fontWeight:700,color:"#ea580c",flexShrink:0}}>再開 →</span>
        </button>
      )}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:36}}>
        {[{m:"simple",icon:"⚡",title:"簡易診断",sub:"12問 · 約2分",desc:"まず性格の輪郭を掴む",ac:"#2563eb"},{m:"detail",icon:"🔬",title:"詳細診断",sub:"40問 · 約8分",desc:"完全レポート・16タイプ統合分析",ac:"#db2777"}].map(({m,icon,title,sub,desc,ac})=>(
          <button key={m} onClick={()=>onStart(m)} style={{background:LIGHT_CARD,border:`2px solid ${ac}33`,borderRadius:16,padding:isMobile?"18px 14px":"22px 18px",textAlign:"left",boxShadow:"0 2px 12px rgba(0,0,0,0.06)",transition:"all .2s ease"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.borderColor=ac+"77";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.borderColor=ac+"33";}}>
            <div style={{fontSize:34,marginBottom:10,lineHeight:1}}>{icon}</div>
            <div style={{fontSize:isMobile?16:18,fontWeight:800,color:LIGHT_TEXT,marginBottom:3}}>{title}</div>
            <div style={{fontFamily:"monospace",fontSize:10,color:ac,fontWeight:700,marginBottom:6}}>{sub}</div>
            <div style={{fontSize:12,color:LIGHT_MUTED,marginBottom:12}}>{desc}</div>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,background:ac+"12",border:`1px solid ${ac}33`,borderRadius:20,padding:"5px 12px"}}>
              <span style={{fontSize:12,fontWeight:700,color:ac}}>診断を始める →</span>
            </div>
          </button>
        ))}
      </div>
      <div style={{marginBottom:32}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
          <div style={{flex:1,height:1,background:LIGHT_BORDER}}/>
          <span style={{fontSize:11,color:LIGHT_SUBTLE,fontFamily:"monospace",letterSpacing:"0.14em",whiteSpace:"nowrap"}}>HOFSTEDE 6 DIMENSIONS</span>
          <div style={{flex:1,height:1,background:LIGHT_BORDER}}/>
        </div>
        <div style={{background:LIGHT_CARD,borderRadius:16,padding:"18px 16px",boxShadow:"0 1px 8px rgba(0,0,0,0.06)",border:`1px solid ${LIGHT_BORDER}`}}>
          <p style={{fontSize:13,color:LIGHT_MUTED,lineHeight:1.85,marginBottom:4}}>
            オランダの学者ホフステードが、世界中の会社員11万人へのアンケートから発見したこと——<span style={{color:LIGHT_TEXT,fontWeight:700}}>「国ごとに、大事にしていることのクセがある」</span>。それを6つの数字にしたのがこのモデル。この診断は、あなたの答えを世界19カ国の実際の数字と比べて、いちばん似ている国を探します。
          </p>
          <HofstedeIllustration/>
        </div>
      </div>
      <p style={{textAlign:"center",fontSize:10.5,color:LIGHT_SUBTLE,lineHeight:1.8,marginTop:16}}>※判定は19カ国の実測データとの距離計算のみで行い、タイプ分けのしきい値は使いません。結果は上の6つの次元の連続スコアでそのまま表示されます。収録国は今後拡張していきます。</p>
      <p style={{textAlign:"center",fontSize:11,color:LIGHT_SUBTLE,lineHeight:1.8,marginTop:12}}>※各タイプの解説は国別の実測データに基づく「価値観の傾向」の描写であり、特定の国や人々の優劣・断定を意図するものではありません。本診断はGeert Hofstede博士の文化的次元理論を参考にした学術的エンターテインメントです。「MBTI」はThe Myers & Briggs Foundation等の商標であり、本診断はHofstede Insights社およびMBTI関連団体のいずれとも無関係です。16タイプの入力は、お手持ちの診断結果の自己申告によるものです。</p>
    </div>
  );
}

/* ══════ MBTI SCREEN ══════ */
function MBTIScreen({mode,onSelect,onBack,isMobile}){
  const ac=mode==="simple"?"#2563eb":"#db2777";
  const px=isMobile?"16px":"22px";
  return(
    <div style={{maxWidth:640,margin:"0 auto",padding:`32px ${px} 48px`,animation:"fadeUp .5s ease"}}>
      <button onClick={onBack} style={{marginBottom:20,padding:"8px 16px",borderRadius:8,fontSize:13,fontWeight:700,background:LIGHT_CARD,border:`1px solid ${LIGHT_BORDER}`,color:LIGHT_MUTED}}>← 戻る</button>
      <div style={{textAlign:"center",marginBottom:24}}>
        <div style={{display:"inline-block",background:`${ac}12`,border:`1px solid ${ac}33`,borderRadius:20,padding:"4px 14px",fontFamily:"monospace",fontSize:10,color:ac,letterSpacing:"0.2em",textTransform:"uppercase",marginBottom:12}}>Step 1 of 2</div>
        <h2 style={{fontSize:isMobile?20:24,fontWeight:900,color:LIGHT_TEXT,marginBottom:8}}>あなたの16タイプ（素の自分）を選んでください</h2>
        <p style={{fontSize:13,color:LIGHT_MUTED,lineHeight:1.75}}>お手持ちの16タイプ性格診断の結果（INTJなどの4文字）と、ホフステード6次元を掛け合わせて1,024通りの統合プロファイルを作ります。タイプは受ける時期で変わることもあるので、いちばん自分らしいものを選べばOKです。</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:12}}>
        {MBTI_GROUPS.map(grp=>grp.types.map(t=>(
          <button key={t} onClick={()=>onSelect(t)} style={{background:LIGHT_CARD,border:`1.5px solid ${grp.color}33`,borderRadius:12,padding:isMobile?"12px 6px":"13px 8px",textAlign:"center",boxShadow:"0 1px 4px rgba(0,0,0,0.06)",transition:"all .18s ease"}}
            onMouseEnter={e=>{e.currentTarget.style.background=grp.color+"12";e.currentTarget.style.borderColor=grp.color+"77";e.currentTarget.style.transform="translateY(-2px)";}}
            onMouseLeave={e=>{e.currentTarget.style.background=LIGHT_CARD;e.currentTarget.style.borderColor=grp.color+"33";e.currentTarget.style.transform="none";}}>
            <div style={{fontFamily:"monospace",fontSize:isMobile?14:15,fontWeight:800,color:grp.color}}>{t}</div>
            <div style={{fontSize:isMobile?9:10,color:LIGHT_MUTED,marginTop:3,lineHeight:1.2}}>{MBTI_DESC[t]}</div>
          </button>
        )))}
      </div>
      <div style={{display:"flex",gap:12,justifyContent:"center",marginBottom:16,flexWrap:"wrap"}}>
        {MBTI_GROUPS.map(g=>(<div key={g.label} style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:8,height:8,borderRadius:"50%",background:g.color,flexShrink:0}}/><span style={{fontSize:11,color:LIGHT_MUTED}}>{g.label}</span></div>))}
      </div>
      <button onClick={()=>onSelect("不明")} style={{width:"100%",padding:"14px",borderRadius:12,background:LIGHT_CARD,border:`1px dashed ${LIGHT_BORDER}`,color:LIGHT_MUTED,fontSize:14,fontWeight:500,transition:"all .18s ease"}}
        onMouseEnter={e=>{e.currentTarget.style.background="#f1f5f9";}}
        onMouseLeave={e=>{e.currentTarget.style.background=LIGHT_CARD;}}>
        🤔 タイプが分からない・スキップする
      </button>
        <p style={{fontSize:10,color:LIGHT_SUBTLE,lineHeight:1.7,marginTop:14,textAlign:"center"}}>※「MBTI」はThe Myers & Briggs Foundation等の商標です。本診断は関連団体とは無関係で、お手持ちの16タイプ診断の結果を自己申告で入力いただくものです。</p>
    </div>
  );
}

/* ══════ QUIZ SCREEN ══════ */
function QuizScreen({q,cur,total,ans,mode,onAnswer,onBack,isMobile}){
  const pct=Math.round((cur/total)*100);
  const ac=mode==="simple"?"#2563eb":"#db2777";
  const db=DIM_BADGE[q.dim];
  const px=isMobile?"14px":"20px";
  return(
    <div style={{maxWidth:600,margin:"0 auto",padding:`24px ${px} 80px`}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:isMobile?16:20}}>
        <button onClick={onBack} style={{padding:isMobile?"10px 14px":"8px 14px",borderRadius:8,fontSize:13,fontWeight:700,background:LIGHT_CARD,border:`1px solid ${LIGHT_BORDER}`,color:LIGHT_MUTED,flexShrink:0}}>← 戻る</button>
        <div style={{flex:1}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,fontSize:12,fontFamily:"monospace",color:LIGHT_MUTED}}>
            <span>Q{cur+1}<span style={{color:LIGHT_SUBTLE}}> / {total}</span></span>
            <span style={{color:ac,fontWeight:700}}>{pct}%</span>
          </div>
          <div style={{height:isMobile?5:4,background:"#e2e8f0",borderRadius:3}}>
            <div style={{height:"100%",width:`${pct}%`,borderRadius:3,background:`linear-gradient(90deg,${ac}88,${ac})`,transition:"width .4s ease"}}/>
          </div>
        </div>
        <span style={{padding:"4px 10px",borderRadius:6,fontSize:10,fontWeight:700,background:db.color+"15",border:`1px solid ${db.color}33`,color:db.color,fontFamily:"monospace",whiteSpace:"nowrap",flexShrink:0}}>{db.label}</span>
      </div>
      <div style={{background:LIGHT_CARD,border:`1px solid ${LIGHT_BORDER}`,borderRadius:16,padding:isMobile?"20px 18px":"26px 22px",marginBottom:isMobile?14:16,boxShadow:"0 2px 8px rgba(0,0,0,0.06)",animation:"fadeUp .35s ease"}}>
        <p style={{fontSize:isMobile?"clamp(14px,3.8vw,17px)":"clamp(15px,2.6vw,17px)",fontWeight:500,lineHeight:2.1,color:LIGHT_TEXT}}>{q.text}</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:isMobile?9:7}}>
        {CHOICES.map(c=>{
          const sel=ans[q.id]===c.value;const frac=(c.value-1)/4;
          return(
            <button key={c.value} onClick={()=>onAnswer(c.value)} style={{padding:isMobile?"15px 18px":"13px 18px",borderRadius:isMobile?14:12,textAlign:"left",display:"flex",alignItems:"center",gap:14,background:sel?`${ac}0f`:LIGHT_CARD,border:sel?`1.5px solid ${ac}55`:`1px solid ${LIGHT_BORDER}`,color:sel?LIGHT_TEXT:LIGHT_MUTED,fontSize:isMobile?15:14,fontWeight:sel?700:400,transition:"all .15s ease",minHeight:isMobile?54:"auto",boxShadow:sel?`0 2px 8px ${ac}18`:"0 1px 3px rgba(0,0,0,0.04)"}}
              onMouseEnter={e=>{if(!sel){e.currentTarget.style.background="#f8fafc";e.currentTarget.style.color=LIGHT_TEXT;}}}
              onMouseLeave={e=>{if(!sel){e.currentTarget.style.background=LIGHT_CARD;e.currentTarget.style.color=LIGHT_MUTED;}}}>
              <div style={{width:26,height:5,borderRadius:3,flexShrink:0,background:`linear-gradient(90deg,${ac}44,${ac})`,opacity:0.3+frac*0.7}}/>
              <span style={{flex:1}}>{c.label}</span>
              {sel&&<span style={{width:20,height:20,borderRadius:"50%",flexShrink:0,background:ac,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#fff",fontWeight:900}}>✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ══════ RESULT SCREEN ══════ */
function ResultScreen({result,mode,mbti,onRestart,isMobile}){
  const{scores,code,type,synthesis,compat,matches,reliability}=result;
  const[showShare,setShowShare]=useState(false);
  const[tab,setTab]=useState("overview");
  const[pairInput,setPairInput]=useState("");
  const[pair,setPair]=useState(null);
  const[pairErr,setPairErr]=useState(false);
  const myPairCode=encodeResultHash(scores,mbti,mode,(reliability&&reliability.level)||"高");
  function runPair(){
    const dec=parsePartnerInput(pairInput);
    if(!dec){setPairErr(true);setPair(null);return;}
    setPairErr(false);setPair(computePair(scores,dec));
  }
  const[expandedCountry,setExpandedCountry]=useState(null);
  const toggleCountry=k=>setExpandedCountry(p=>p===k?null:k);
  const confGap=matches&&matches.length>1?matches[0].sim-matches[1].sim:99;
  const confidence=confGap>=5?{label:"明確な判定",color:"#4ade80"}:confGap>=2?{label:"標準的な判定",color:"#facc15"}:{label:"境界型（複数の国が近接）",color:"#fb923c"};
  const isSimple=mode==="simple";
  const cluster=CLUSTERS[type.cluster];
  const ac=cluster.accent;const lt=cluster.light;
  const px=isMobile?"14px":"22px";


  /* ── 国の概要展開パネル ── */
  function CountryDetail({t}){
    return(
      <div style={{marginTop:9,paddingTop:9,borderTop:"1px solid rgba(255,255,255,0.12)",animation:"fadeUp .22s ease"}} onClick={e=>e.stopPropagation()}>
        <p style={{fontSize:11,color:lt,marginBottom:6,opacity:.85}}>〜 {t.tagline} 〜</p>
        <p style={{fontSize:11.5,color:"rgba(255,255,255,0.65)",lineHeight:1.75,marginBottom:7}}>{t.personality.split("\n\n")[0]}</p>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.5)",lineHeight:1.7}}><span style={{color:lt,fontWeight:700}}>🌟 輝く環境: </span>{t.survival_best}</div>
      </div>
    );
  }

  function SynthesisCard(){
    if(!synthesis)return null;
    return(
      <RCard title="16タイプ × 6次元 統合分析" icon="🧬" ac={ac}>
        <p style={{fontSize:12,color:"rgba(255,255,255,0.6)",lineHeight:1.85,marginBottom:12}}>
          16タイプ（<span style={{color:"#fff",fontWeight:700}}>素の自分</span>）と、<span style={{color:"#fff",fontWeight:700}}>あなたの回答から出たホフステード6次元の向き</span>（社会での自分）を掛け合わせた、<span style={{color:ac,fontWeight:700}}>1,024通り中の1通り</span>のプロファイルです。向きは国のタイプではなく、あなた自身の回答で判定。権力格差と充足感は16タイプに対応する概念がないため、<span style={{color:"#c4b5fd",fontWeight:700}}>「16タイプにない視点」</span>として単独で分析します。
        </p>
        <div style={{background:"rgba(0,0,0,0.25)",borderRadius:10,padding:"10px 14px",marginBottom:12,borderLeft:`3px solid ${ac}`,display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
          <span style={{fontFamily:"monospace",fontSize:15,fontWeight:800,color:"#fff"}}>{synthesis.mbti}</span>
          <span style={{fontSize:12,color:"rgba(255,255,255,0.4)"}}>×</span>
          <span style={{fontSize:14,fontWeight:800,color:ac}}>{type.flag} {type.country}</span>
          <span style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>（{type.name}）</span>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {synthesis.sections.map((sec,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.04)",borderRadius:12,padding:"12px 13px",border:"1px solid rgba(255,255,255,0.08)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7,gap:8,flexWrap:"wrap"}}>
                <span style={{fontSize:12.5,fontWeight:800,color:"#fff"}}>{sec.icon} {sec.label}</span>
                <span style={{display:"flex",gap:5,alignItems:"center"}}>
                  <span style={{fontSize:10,fontFamily:"monospace",fontWeight:700,color:sec.solo?"#c4b5fd":lt,background:"rgba(0,0,0,0.3)",border:`1px solid ${sec.solo?"rgba(196,181,253,0.45)":ac+"33"}`,padding:"3px 10px",borderRadius:20,whiteSpace:"nowrap"}}>{sec.mbtiChar?`${sec.mbtiChar}（${MBTI_CHAR_NAME[sec.mbtiChar]}）`:"16タイプにない視点"} × {DIM_JA[sec.dim]}{sec.side==="H"?"高め":"低め"}（{sec.val}）</span>
                  {sec.close&&<span style={{fontSize:9,fontWeight:700,color:"rgba(255,255,255,0.45)",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.15)",padding:"3px 8px",borderRadius:20,whiteSpace:"nowrap"}}>接戦</span>}
                </span>
              </div>
              <div style={{fontSize:13.5,fontWeight:800,color:ac,marginBottom:5}}>{sec.title}</div>
              <p style={{fontSize:12,color:"rgba(255,255,255,0.68)",lineHeight:1.85}}>{sec.text}</p>
            </div>
          ))}
        </div>
      </RCard>
    );
  }

  function PairCheckCard(){
    return (
      <RCard title="2人の相性診断" icon="💞" ac={ac}>
        <div style={{background:"rgba(0,0,0,0.25)",borderRadius:10,padding:"10px 12px",marginBottom:10}}>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.5)",marginBottom:5}}>あなたの相性コード</div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <code style={{flex:1,fontSize:10.5,fontFamily:"monospace",color:"#fff",wordBreak:"break-all",lineHeight:1.5}}>{myPairCode}</code>
            <button onClick={()=>{try{navigator.clipboard?.writeText(myPairCode);alert("📋 相性コードをコピーしました！相手に送ってください。");}catch(e){}}} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",borderRadius:8,padding:"7px 12px",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>コピー</button>
          </div>
        </div>
        <p style={{fontSize:11.5,color:"rgba(255,255,255,0.6)",lineHeight:1.8,marginBottom:10}}>相手にも診断してもらい、<span style={{color:"#fff",fontWeight:700}}>相性コード（または結果URL）</span>を送ってもらって、下に貼り付けてください。</p>
        <input value={pairInput} onChange={e=>setPairInput(e.target.value)} placeholder="r=54.46.95… または https://…#r=…" style={{width:"100%",boxSizing:"border-box",background:"rgba(0,0,0,0.3)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:10,padding:"12px",fontSize:12,color:"#fff",fontFamily:"monospace",marginBottom:8,outline:"none"}}/>
        <button onClick={runPair} style={{width:"100%",background:ac,border:"none",borderRadius:10,padding:"13px",fontSize:13,fontWeight:800,color:"#0b0f14",cursor:"pointer"}}>💞 相性を診断する</button>
        {pairErr&&<p style={{fontSize:11,color:"#fb923c",lineHeight:1.7,marginTop:10}}>コードを読み取れませんでした。相手の結果画面にある「相性コード」か、結果URLをそのまま貼り付けてください。</p>}
        {pair&&(
          <div style={{marginTop:14}}>
            <div style={{textAlign:"center",marginBottom:12}}>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.6)",marginBottom:6}}>{type.flag} あなた（{type.country}） × {pair.partner.type.flag} 相手（{pair.partner.type.country}）</div>
              <div style={{fontSize:36,fontWeight:900,color:ac,fontFamily:"monospace",lineHeight:1}}>{pair.sim}<span style={{fontSize:17}}>%</span></div>
              <div style={{fontSize:15,fontWeight:800,color:"#fff",margin:"6px 0"}}>「{pair.level}」</div>
              <p style={{fontSize:11.5,color:"rgba(255,255,255,0.65)",lineHeight:1.85,textAlign:"left"}}>{pair.levelText}</p>
            </div>
            {pair.gaps.map(g=>(<PairBar key={g.dim} label={DIM_META[g.dim].label} me={g.me} them={g.them} accent={ac}/>))}
            <div style={{marginTop:12,display:"flex",flexDirection:"column",gap:10}}>
              <div style={{background:"rgba(255,255,255,0.04)",borderRadius:12,padding:"11px 12px",border:"1px solid rgba(255,255,255,0.08)"}}>
                <div style={{fontSize:12,fontWeight:800,color:ac,marginBottom:5}}>✨ いちばん息が合うところ：{DIM_JA[pair.harmony.dim]}</div>
                <p style={{fontSize:11.5,color:"rgba(255,255,255,0.68)",lineHeight:1.85}}>{PAIR_TEXT[pair.harmony.dim].near}</p>
              </div>
              {pair.frictions.map(f=>(
                <div key={f.dim} style={{background:"rgba(255,255,255,0.04)",borderRadius:12,padding:"11px 12px",border:"1px solid rgba(251,191,36,0.2)"}}>
                  <div style={{fontSize:12,fontWeight:800,color:"#fbbf24",marginBottom:5}}>⚡ 違い＝補完ポイント：{DIM_JA[f.dim]}（差{f.gap}）</div>
                  <p style={{fontSize:11.5,color:"rgba(255,255,255,0.68)",lineHeight:1.85}}>{PAIR_TEXT[f.dim].far}</p>
                </div>
              ))}
              {pair.frictions.length===0&&<p style={{fontSize:11,color:"rgba(255,255,255,0.5)",lineHeight:1.7}}>大きくぶつかる次元はありません。細かい違いを楽しめる2人です。</p>}
            </div>
            <p style={{fontSize:10,color:"rgba(255,255,255,0.35)",lineHeight:1.7,marginTop:12}}>※「近い＝良い」ではありません。違いは役割分担できれば強みになります。この相性は2人の価値観スコアの距離に基づく参考情報です。</p>
          </div>
        )}
      </RCard>
    );
  }

  function CompatCard(){
    const medals=["🥇","🥈","🥉"];const badMedals=["💔","😬","🙈"];
    const renderRow=(item,i,prefix,icons,scoreColor)=>{
      const t=TYPES[item.code];if(!t)return null;
      const k=prefix+item.code;const open=expandedCountry===k;
      return(
        <div key={item.code} onClick={()=>toggleCountry(k)} style={{background:open?"rgba(255,255,255,0.09)":"rgba(255,255,255,0.05)",borderRadius:10,padding:"9px 11px",cursor:"pointer",transition:"background .15s ease"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:18,flexShrink:0}}>{icons[i]}</span>
            <span style={{fontSize:20,flexShrink:0}}>{t.flag}</span>
            <div style={{flex:1,minWidth:0}}><div style={{fontSize:12,fontWeight:700,color:"#fff"}}>{t.country}</div><div style={{fontSize:11,color:lt,opacity:.75,marginTop:1}}>{t.name}</div></div>
            <div style={{fontFamily:"monospace",fontSize:11,color:scoreColor,fontWeight:700,flexShrink:0}}>{item.score}%</div>
            <span style={{fontSize:10,color:"rgba(255,255,255,0.4)",flexShrink:0}}>{open?"▲":"▼"}</span>
          </div>
          {open&&<CountryDetail t={t}/>}
        </div>
      );
    };
    return(
      <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:10}}>
        <RCard title="相性の良い性格 TOP3（タップで詳細）" icon="🤝" ac={ac} compact>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {compat.good.map((item,i)=>renderRow(item,i,"good-",medals,ac))}
          </div>
        </RCard>
        <RCard title="相性の悪い性格 TOP3（タップで詳細）" icon="⚡" ac={ac} compact>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {compat.bad.map((item,i)=>renderRow(item,i,"bad-",badMedals,"rgba(255,100,100,0.8)"))}
          </div>
        </RCard>
      </div>
    );
  }

  /* ── 回答の信頼性カード ── */
  function ReliabilityCard(){
    if(!reliability)return null;
    const col=reliability.level==="高"?"#4ade80":reliability.level==="中"?"#facc15":"#fb923c";
    return(
      <RCard title="回答の信頼性" icon="🔍" ac={ac} compact>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:14,fontWeight:800,color:col,background:col+"18",border:`1px solid ${col}44`,borderRadius:20,padding:"4px 16px",flexShrink:0}}>{reliability.level}</span>
          <p style={{fontSize:12,color:"rgba(255,255,255,0.6)",lineHeight:1.7}}>{reliability.note||"回答パターンは一貫しています。"}</p>
        </div>
      </RCard>
    );
  }

  /* ── 国別マッチ度ランキング ── */
  function MatchRankCard(){
    if(!matches)return null;
    return(
      <RCard title="国別マッチ度 TOP5（タップで詳細）" icon="🌍" ac={ac}>
        <p style={{fontSize:11.5,color:"rgba(255,255,255,0.5)",lineHeight:1.7,marginBottom:12}}>
          世界19カ国の実データとあなたの答えを比べて、「似ている順」に並べています。
        </p>
        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
          {matches.slice(0,5).map((m,i)=>{
            const t=TYPES[m.code];if(!t)return null;
            const isTop=i===0;
            const k="rank-"+m.code;const open=expandedCountry===k;
            return(
              <div key={m.code} onClick={()=>toggleCountry(k)} style={{background:isTop?`${ac}14`:open?"rgba(255,255,255,0.08)":"rgba(255,255,255,0.04)",border:isTop?`1px solid ${ac}55`:"1px solid rgba(255,255,255,0.06)",borderRadius:10,padding:"9px 12px",cursor:"pointer",transition:"background .15s ease"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{fontFamily:"monospace",fontSize:12,fontWeight:700,color:isTop?ac:"rgba(255,255,255,0.35)",flexShrink:0,minWidth:22}}>#{i+1}</span>
                  <span style={{fontSize:20,flexShrink:0}}>{t.flag}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                      <span style={{fontSize:12,fontWeight:700,color:isTop?"#fff":"rgba(255,255,255,0.7)"}}>{t.country}</span>
                      <span style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontFamily:"monospace",fontSize:12,fontWeight:700,color:isTop?ac:"rgba(255,255,255,0.45)"}}>{m.sim}%</span><span style={{fontSize:9,color:"rgba(255,255,255,0.4)"}}>{open?"▲":"▼"}</span></span>
                    </div>
                    <div style={{height:5,background:"rgba(255,255,255,0.08)",borderRadius:3}}>
                      <div style={{height:"100%",width:`${m.sim}%`,borderRadius:3,background:isTop?`linear-gradient(90deg,${ac}66,${ac})`:"rgba(255,255,255,0.25)",transition:"width 1s ease"}}/>
                    </div>
                  </div>
                </div>
                {open&&<CountryDetail t={t}/>}
              </div>
            );
          })}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,background:"rgba(0,0,0,0.25)",borderRadius:8,padding:"8px 12px"}}>
          <span style={{width:8,height:8,borderRadius:"50%",background:confidence.color,flexShrink:0}}/>
          <span style={{fontSize:11,color:"rgba(255,255,255,0.6)"}}>判定信頼度: <span style={{color:confidence.color,fontWeight:700}}>{confidence.label}</span>（1位と2位の差 {confGap}pt）</span>
        </div>
      </RCard>
    );
  }

  function MatchEnvCard(){
    return(
      <RCard title="マッチする外部環境" icon="🌐" ac={ac}>
        <div style={{marginBottom:14}}>
          <div style={{fontSize:11,fontWeight:700,color:lt,fontFamily:"monospace",letterSpacing:"0.08em",marginBottom:8,opacity:.8}}>🗾 マッチする国</div>
          <div style={{display:"flex",flexDirection:"column",gap:7}}>
            {type.match_countries.map((c,i)=>(
              <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",background:"rgba(255,255,255,0.04)",borderRadius:9,padding:"9px 11px"}}>
                <span style={{fontFamily:"monospace",fontSize:11,color:ac,fontWeight:700,flexShrink:0,minWidth:20}}>#{i+1}</span>
                <div><div style={{fontSize:12,fontWeight:700,color:"#fff",marginBottom:2}}>{c.country}</div><div style={{fontSize:11,color:"rgba(255,255,255,0.55)",lineHeight:1.6}}>{c.reason}</div></div>
              </div>
            ))}
          </div>
        </div>
        <div style={{marginBottom:14,background:"rgba(0,0,0,0.18)",borderRadius:10,padding:"12px 13px"}}>
          <div style={{fontSize:11,fontWeight:700,color:lt,fontFamily:"monospace",letterSpacing:"0.08em",marginBottom:6,opacity:.8}}>🏢 マッチする職場</div>
          <p style={{fontSize:12.5,color:"rgba(255,255,255,0.72)",lineHeight:1.8}}>{type.match_workplace}</p>
        </div>
        <div style={{background:"rgba(0,0,0,0.18)",borderRadius:10,padding:"12px 13px"}}>
          <div style={{fontSize:11,fontWeight:700,color:lt,fontFamily:"monospace",letterSpacing:"0.08em",marginBottom:6,opacity:.8}}>💑 マッチする人・恋人</div>
          <p style={{fontSize:12.5,color:"rgba(255,255,255,0.72)",lineHeight:1.8}}>{type.match_person}</p>
        </div>
      </RCard>
    );
  }

  return(
    <div style={{minHeight:"100vh",background:cluster.gradient,position:"relative",overflow:"hidden"}}>
      {showShare&&<ShareModal typeName={type.name} country={type.country} flag={type.flag} sim={matches?matches[0].sim:null} ac={ac} lt={lt} onClose={()=>setShowShare(false)}/>}
      <div aria-hidden style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0}}>
        <div style={{position:"absolute",width:500,height:500,borderRadius:"50%",background:cluster.glow,filter:"blur(100px)",top:"0%",left:"50%",transform:"translateX(-50%)",opacity:.6}}/>
      </div>
      <div style={{position:"relative",zIndex:2,maxWidth:740,margin:"0 auto",padding:`40px ${px} 88px`}}>

        {/* Hero */}
        <div style={{textAlign:"center",marginBottom:isMobile?22:28,animation:"popIn .6s ease"}}>
          <div style={{display:"inline-block",marginBottom:14,fontFamily:"monospace",fontSize:10,letterSpacing:"0.2em",color:lt,textTransform:"uppercase",opacity:.7,padding:"4px 14px",border:`1px solid ${ac}33`,borderRadius:20,background:"rgba(0,0,0,0.3)"}}>
            {isSimple?"⚡ Quick":"🔬 Full"} · {cluster.name}
          </div>
          {mbti&&mbti!=="不明"&&(<div style={{marginBottom:12}}><span style={{fontFamily:"monospace",fontSize:12,color:"rgba(255,255,255,0.4)",letterSpacing:"0.08em"}}>TYPE <span style={{color:ac,fontWeight:700,fontSize:14}}>{mbti}</span> ×</span></div>)}
          <div style={{fontSize:isMobile?68:80,marginBottom:16,lineHeight:1,animation:"floatY 4s ease-in-out infinite"}}>{type.flag}</div>
          <div style={{fontSize:13,color:lt,opacity:.8,marginBottom:5}}>{type.flag} {type.country}</div>
          {matches&&<div style={{display:"inline-block",fontFamily:"monospace",fontSize:11,fontWeight:700,color:ac,background:"rgba(0,0,0,0.35)",border:`1px solid ${ac}44`,borderRadius:20,padding:"3px 12px",marginBottom:9}}>マッチ度 {matches[0].sim}%</div>}
          <h2 style={{fontSize:isMobile?"clamp(22px,6vw,32px)":"clamp(24px,5vw,36px)",fontWeight:900,color:"#fff",lineHeight:1.2,marginBottom:9,textShadow:`0 0 40px ${cluster.glow}`}}>{type.name}</h2>
          <p style={{fontSize:isMobile?12.5:13.5,color:lt,lineHeight:1.85,maxWidth:460,margin:"0 auto 20px",opacity:.85}}>〜 {type.tagline} 〜</p>
          {/* シェアボタン（Hero直下） */}
          <button onClick={()=>setShowShare(true)} style={{display:"inline-flex",alignItems:"center",gap:10,padding:"13px 28px",borderRadius:50,background:`${ac}22`,border:`1.5px solid ${ac}66`,color:"#fff",fontSize:14,fontWeight:700,boxShadow:`0 4px 20px ${cluster.glow}`,transition:"all .2s ease"}}
            onMouseEnter={e=>{e.currentTarget.style.background=`${ac}44`;e.currentTarget.style.transform="translateY(-2px)";}}
            onMouseLeave={e=>{e.currentTarget.style.background=`${ac}22`;e.currentTarget.style.transform="none";}}>
            <span style={{fontSize:18}}>📤</span>
            <span>結果をシェアする</span>
          </button>
        </div>

        <div style={{animation:"fadeUp .5s .15s ease both"}}>

          {/* ══ タブ切替 ══ */}
          <div style={{display:"flex",gap:5,marginBottom:14,background:"rgba(0,0,0,0.35)",borderRadius:14,padding:5,position:"sticky",top:8,zIndex:10,backdropFilter:"blur(12px)"}}>
            {[["overview","📋 概要"],["analysis","📊 詳細分析"],["compat","🤝 相性・環境"]].map(([k,l])=>(
              <button key={k} onClick={()=>setTab(k)} style={{flex:1,padding:isMobile?"11px 2px":"11px 6px",borderRadius:10,fontSize:isMobile?12:13,fontWeight:700,background:tab===k?`${ac}30`:"transparent",border:tab===k?`1px solid ${ac}66`:"1px solid transparent",color:tab===k?"#fff":"rgba(255,255,255,0.42)",transition:"all .18s ease",whiteSpace:"nowrap"}}>{l}</button>
            ))}
          </div>

          {/* ══ タブ1: 概要 ══ */}
          {tab==="overview"&&(<ErrorBoundary key="tab-overview">
          {/* 性格・気質 */}
          <RCard title="性格・気質" icon="🧠" ac={ac}>
            <div style={{fontSize:isMobile?13.5:14,lineHeight:2.05,color:"rgba(255,255,255,0.85)"}}>
              {type.personality.split("\n\n").map((para,i,arr)=>(<p key={i} style={{marginBottom:i<arr.length-1?14:0}}>{para}</p>))}
            </div>
          </RCard>
          {/* 国別マッチ度ランキング */}
          <MatchRankCard/>
          {/* 回答の信頼性 */}
          <ReliabilityCard/>
          </ErrorBoundary>)}

          {/* ══ タブ2: 詳細分析 ══ */}
          {tab==="analysis"&&(<ErrorBoundary key="tab-analysis">
          {/* 6次元スコア */}
          <RCard title="ホフステード6次元スコア" icon="📊" ac={ac}>
            <p style={{fontSize:11,color:"rgba(255,255,255,0.5)",lineHeight:1.7,marginBottom:12}}>あなたの回答から計算した、6つの次元の上の「あなたの位置」です。中央の線（50）は読み取りの目安で、この診断はしきい値によるタイプ分けを行いません。位置そのものがあなたの個性です。</p>
            {DIM_ORDER.map(dim=>{const m=DIM_META[dim];return(<ResultScoreBar key={dim} label={m.label} value={scores[dim]??50} accent={ac} lowLabel={m.low} highLabel={m.high}/>);})}
          </RCard>
          {/* MBTI×性格国籍 統合分析 */}
          <SynthesisCard/>
          {/* 詳細版のみ: レーダーチャート */}
          {!isSimple&&(
            <RCard title="6次元 Cultural Radar" icon="📡" ac={ac}>
              <div style={{display:"flex",justifyContent:"center",padding:"8px 0"}}>
                <RadarChart scores={scores} accent={ac} size={isMobile?210:255}/>
              </div>
            </RCard>
          )}
          </ErrorBoundary>)}

          {/* ══ タブ3: 相性・環境 ══ */}
          {tab==="compat"&&(<ErrorBoundary key="tab-compat">
          {/* 2人の相性診断 */}
          <PairCheckCard/>
          {/* マッチする外部環境 */}
          <MatchEnvCard/>
          {/* 相性ランキング */}
          <CompatCard/>
          {/* 相性の良い環境 */}
          <RCard title="相性の良い環境" icon="✅" ac={ac} compact>
            <p style={{fontSize:13,color:lt,lineHeight:1.85}}>{type.good_env}</p>
          </RCard>
          {/* 8. 苦手・避けるべき環境（統合） */}
          <RCard title="苦手な環境・避けるべき環境" icon="⚠️" ac={ac} compact>
            <p style={{fontSize:13,color:"rgba(255,255,255,0.65)",lineHeight:1.85,marginBottom:6}}>{type.survival_avoid}</p>
            <p style={{fontSize:12,color:"rgba(255,255,255,0.45)",lineHeight:1.7}}>ストレス要因: {type.stress}</p>
          </RCard>
          {/* 詳細版のみ: 最も輝く職場 */}
          {!isSimple&&(
            <RCard title="最も輝く職場環境" icon="🌟" ac={ac} compact>
              <p style={{fontSize:13,lineHeight:1.85,color:"rgba(255,255,255,0.75)"}}>{type.survival_best}</p>
            </RCard>
          )}
          </ErrorBoundary>)}
        </div>

        {/* Restart */}
        <div style={{textAlign:"center",marginTop:36,display:"flex",flexDirection:"column",gap:12,alignItems:"center"}}>
          <button onClick={()=>setShowShare(true)} style={{padding:isMobile?"14px 36px":"12px 36px",borderRadius:50,fontSize:14,fontWeight:700,background:`${ac}22`,border:`1.5px solid ${ac}66`,color:"#fff",display:"inline-flex",alignItems:"center",gap:8,transition:"all .2s"}}
            onMouseEnter={e=>{e.currentTarget.style.background=`${ac}44`;}}
            onMouseLeave={e=>{e.currentTarget.style.background=`${ac}22`;}}>
            <span>📤</span><span>結果をシェアする</span>
          </button>
          <p style={{textAlign:"center",fontSize:10,color:"rgba(255,255,255,0.35)",lineHeight:1.7,marginBottom:14}}>※解説は実測データに基づく価値観の傾向の描写です。特定の国・人々の優劣を示すものではありません。</p>
          <button onClick={onRestart} style={{padding:isMobile?"14px 36px":"12px 36px",borderRadius:12,fontSize:14,fontWeight:700,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.2)",color:"rgba(255,255,255,0.6)",transition:"all .2s"}}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.14)";}}
            onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.08)";}}>
            🔄 もう一度診断する
          </button>
        </div>
      </div>
    </div>
  );
}
