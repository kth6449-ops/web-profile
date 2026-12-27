(() => {
  const url = new URL(location.href);
  let lang = url.searchParams.get('lang');
  try { lang ||= localStorage.getItem('site-language'); } catch {}
  if (!['ko','en','ja'].includes(lang)) lang = 'ko';
  try { localStorage.setItem('site-language',lang); } catch {}
  document.documentElement.lang = lang;
  const dict = new Map([["새로운 경험에서 배우고, 연결하며, 생각을 직접 만들어봅니다.",{"en":"I learn from new experiences, make connections and bring ideas to life.","ja":"新しい経験から学び、つなげ、自分の手で考えを形にします。"}],["삶의 중요한 가치",{"en":"What I value","ja":"大切にしていること"}],["정해진 답을 따라가기보다, 배우고 실험하면서 스스로 선택할 수 있는 삶",{"en":"A life where learning and experimenting give me the freedom to choose my own path.","ja":"決まった答えに従うより、学び、試しながら自分で選べる人生。"}],["변화에 대한 태도",{"en":"How I approach change","ja":"変化への姿勢"}],["배움은 변화에서 좋은 판단을 하기 위한 도구",{"en":"Learning helps me make sound decisions amid change.","ja":"学びは変化の中でよい判断をするための道具です。"}],["나를 움직이는 것",{"en":"What drives me","ja":"私を動かすもの"}],["목표가 생기면 그 목표는 날 강하게 움직인다",{"en":"A clear goal gives me the energy to act.","ja":"目標ができると、その目標が私を強く動かします。"}],["배움·연결·선택·실행으로 풀어낸 나의 이야기",{"en":"My story through learning, connections, choices and action","ja":"学び・つながり・選択・実践でたどる私の歩み"}],["세상에 대한 생각과 질문, 그리고 기록",{"en":"Observations and questions about the world","ja":"世界についての考えと問いの記録"}],["아이디어를 도구로 옮긴 과정과 기록",{"en":"How ideas became tools","ja":"アイデアをツールに変えた過程と記録"}],["스코틀랜드 평원에서의 시간",{"en":"Time in the Scottish countryside","ja":"スコットランドの草原で"}],["세상과 일상에서 발견한 질문을 남깁니다. 완성된 결론을 서둘러 내기보다, 지금 보고 있는 것과 직접 확인해본 것을 차분히 적습니다.",{"en":"I collect questions from everyday life and the wider world. I take time to record what I see and what I have tested for myself.","ja":"日々の暮らしや世界で見つけた問いを残します。結論を急がず、今見ていること、自分で確かめたことを丁寧に書きます。"}],["떠오른 생각을 화면과 코드, 데이터 구조로 옮겨봅니다. 작동하는 부분과 아직 풀어야 할 문제를 함께 기록하며 다음 버전을 만듭니다.",{"en":"I turn ideas into interfaces, code and data structures. I record what works and what remains to be solved as I build the next version.","ja":"思いついたことを画面やコード、データ構造に落とし込みます。動く部分と残された課題を記録しながら次の版を作ります。"}],["각 글에는 출발점, 시도한 방식, 현재 상태를 남깁니다. GitHub 프로젝트 글에서 코드와 문서를 함께 볼 수 있습니다.",{"en":"Each entry covers the starting point, approach and current status. GitHub projects include code and documentation.","ja":"各記事に出発点、試した方法、現状を記録します。GitHubのプロジェクトではコードと資料も確認できます。"}],["아직 이 분류의 글이 없습니다.",{"en":"No posts in this category yet.","ja":"このカテゴリーにはまだ記事がありません。"}],["아직 모르는 세계를 배우고, 서로 다른 것을 연결하며, 선택할 수 있는 삶을 조금씩 만들어가고 있습니다.",{"en":"I explore unfamiliar worlds and connect different ideas, gradually building a life in which I can choose my own path.","ja":"未知の世界を学び、異なるものをつなぎながら、自分で選べる人生を少しずつ築いています。"}],["하나의 선으로 설명되지 않지만, 같은 방향으로 이어지는 이야기",{"en":"Many paths leading in the same direction","ja":"一本道では語れない、同じ方向へ続く物語"}],["배움 · 질문을 넓히는 일",{"en":"Learning · Asking broader questions","ja":"学び・問いを広げる"}],["새로운 것을 경험하고, 사고를 확장하는 일.",{"en":"New experiences broaden my thinking.","ja":"新しい経験を通して思考を広げること。"}],["새로운 분야를 배울 때마다 기존의 경험을 버리기보다 서로 연결해봅니다. 제도와 시장, 기술과 사람이 어떤 영향을 주고받는지 살펴보는 과정에서 세상을 보는 범위도 조금씩 넓어졌습니다.",{"en":"I connect each new field I explore with past experience. Watching how institutions, markets, technology and people influence one another has gradually broadened my view of the world.","ja":"新しい分野を学ぶたび、これまでの経験とつなげてみます。制度と市場、技術と人が互いにどう影響するかを見つめる中で、視野も少しずつ広がりました。"}],["이렇게 얻은 배움은 변화 속에서 더 좋은 판단을 하는 데 도움이 됩니다.",{"en":"What I learn helps me make better decisions as things change.","ja":"こうした学びは、変化の中でより良い判断をする助けになります。"}],["연결 · 함께 움직이게 하는 일",{"en":"Connections · Moving together","ja":"つながり・共に動く"}],["연결하고 조합하고 함께 움직이는 즐거움.",{"en":"I enjoy bringing things together and working in concert.","ja":"つなぎ、組み合わせ、共に動く楽しさ。"}],["서로 다른 이질적인 것은 각자의 언어를 이해하고 같은 목표로 연결을 요구합니다.",{"en":"Bringing different worlds together takes an understanding of each one’s language and a shared goal.","ja":"異なるものをつなぐには、それぞれの言葉を理解し、共通の目標を持つ必要があります。"}],["복잡한 일을 작게 나누고 다시 하나의 흐름으로 묶는 데 익숙합니다. 함께 움직일 수 있는 구조를 만듭니다.",{"en":"I break complex work into smaller pieces and reconnect them into a workflow that helps people act together.","ja":"複雑な仕事を小さく分け、再び一つの流れにまとめるのが得意です。共に動ける仕組みを作ります。"}],["선택 · 내 방향을 정하는 일",{"en":"Choices · Setting my course","ja":"選択・自分の方向を決める"}],["정해진 테두리보다, 스스로 선택할 수 있는 삶을 지향합니다.",{"en":"I want the freedom to choose my own course in life.","ja":"決められた枠にとらわれず、自分で選べる人生を目指します。"}],["저에게 자율성은 무엇을 중요하게 여길지 스스로 정할 수 있는 힘에 가깝습니다.",{"en":"For me, autonomy means deciding for myself what matters.","ja":"私にとって自律とは、大切なことを自分で決められる力です。"}],["방향을 스스로 정하는 일에는 불확실성과 책임이 함께 따릅니다. 하나의 확신을 서둘러 만들기보다 가능한 시나리오를 그리고, 작은 목표를 통해 다음 선택의 근거를 쌓아갑니다.",{"en":"Choosing my own direction brings uncertainty and responsibility. I imagine different scenarios and use small goals to gather evidence for my next choice.","ja":"自分で方向を決めることには不確実性と責任が伴います。確信を急がず、可能なシナリオを描き、小さな目標を通じて次の選択の根拠を積み上げます。"}],["생각 · 실행을 하는 일",{"en":"Ideas · Taking action","ja":"思考・実践する"}],["생각을 현실로 옮깁니다.",{"en":"I turn ideas into reality.","ja":"考えを現実に移します。"}],["생각을 오래 다듬는 편이지만, 완전한 답을 기다리면 출발이 늦습니다.",{"en":"I spend time refining ideas, but waiting for a perfect answer delays the start.","ja":"考えをじっくり練る方ですが、完璧な答えを待つと出発が遅れます。"}],["실행의 목적은 무엇이 작동하고 무엇을 바꿔야 하는지 배우는 데 있습니다.",{"en":"I act to learn what works and what needs to change.","ja":"実践の目的は、何が機能し、何を変えるべきかを学ぶことです。"}],["나의 철학",{"en":"Philosophy","ja":"私の哲学"}],["나의 이야기",{"en":"My story","ja":"私の歩み"}],["나의 생각",{"en":"Notes","ja":"私の考え"}],["생각을 실현하기",{"en":"Projects","ja":"アイデアを形に"}],["뉴스레터",{"en":"Newsletter","ja":"ニュースレター"}],["뉴스레터 허브",{"en":"Newsletter","ja":"ニュースレター"}],["시장 · 기술 · 사업",{"en":"Markets · Technology · Business","ja":"市場・技術・ビジネス"}],["AI가 바꾸는 업무, 자본이 움직이는 방향, 국내외 기업의 성장과 실패를 다룬 정기 뉴스레터를 모았습니다.",{"en":"Explore how AI changes work, where capital flows, and why businesses grow or fail in Korea and beyond.","ja":"AIが変える仕事、資金の流れ、国内外の企業の成長と失敗を追う定期ニュースレターです。"}],["최신 포스트",{"en":"Latest issues","ja":"最新号"}],["레터 아카이브",{"en":"Archive","ja":"バックナンバー"}],["제목·본문에서 검색",{"en":"Search titles and articles","ja":"タイトル・本文を検索"}],["제목과 본문 검색",{"en":"Search titles and articles","ja":"タイトル・本文を検索"}],["전체 발행월",{"en":"All months","ja":"すべての月"}],["발행월",{"en":"Month","ja":"発行月"}],["정렬",{"en":"Sort","ja":"並び順"}],["최신순",{"en":"Newest first","ja":"新しい順"}],["오래된순",{"en":"Oldest first","ja":"古い順"}],["전체 주제",{"en":"All topics","ja":"すべてのテーマ"}],["필터 초기화",{"en":"Clear filters","ja":"絞り込みを解除"}],["AI 시장 환경 분석",{"en":"AI market analysis","ja":"AI市場環境分析"}],["AI 시장",{"en":"AI markets","ja":"AI市場"}],["비즈니스 모델",{"en":"Business models","ja":"ビジネスモデル"}],["국내외 비즈니스 성공과 실패모델 분석",{"en":"Business successes and failures","ja":"国内外のビジネスの成功と失敗"}],["자본 흐름과 거시환경",{"en":"Capital flows and macroeconomics","ja":"資金フローとマクロ経済"}],["자본 흐름",{"en":"Capital flows","ja":"資金フロー"}],["← 뉴스레터 목록",{"en":"← All issues","ja":"← 一覧に戻る"}],["본문을 불러오는 중입니다.",{"en":"Loading article…","ja":"記事を読み込み中…"}],["검색 조건에 맞는 레터가 없습니다.",{"en":"No matching issues.","ja":"該当する記事はありません。"}],["본문으로 바로가기",{"en":"Skip to content","ja":"本文へ"}],["메뉴 열기",{"en":"Open menu","ja":"メニューを開く"}],["메뉴 닫기",{"en":"Close menu","ja":"メニューを閉じる"}],["주 메뉴",{"en":"Main navigation","ja":"メインメニュー"}],["언어 선택",{"en":"Language","ja":"言語"}],["페이지 바로가기",{"en":"Pages","ja":"ページ一覧"}],["레터 주제",{"en":"Topics","ja":"テーマ"}],["아카이브 검색 및 필터",{"en":"Search and filter","ja":"検索と絞り込み"}],["김태현",{"en":"Taehyun Kim","ja":"キム・テヒョン"}],["전체",{"en":"All","ja":"すべて"}],["생각",{"en":"Thoughts","ja":"考え"}],["일",{"en":"Work","ja":"仕事"}],["데이터",{"en":"Data","ja":"データ"}],["배움",{"en":"Learning","ja":"学び"}],["연결",{"en":"Connections","ja":"つながり"}],["선택",{"en":"Choices","ja":"選択"}],["실행",{"en":"Action","ja":"実践"}],["최근 기록",{"en":"Recent notes","ja":"最近の記録"}],["질문과 배움의 기록",{"en":"Questions and discoveries","ja":"問いと学びの記録"}],["생각을 남기고, 다시 봅니다.",{"en":"Thoughts I return to","ja":"書き留め、振り返る"}],["아이디어에서 작은 실험으로",{"en":"From ideas to small experiments","ja":"アイデアから小さな実験へ"}],["만드는 과정",{"en":"The process","ja":"制作の過程"}],["도구 · 실험 · 오픈소스",{"en":"Tools · Experiments · Open source","ja":"ツール・実験・オープンソース"}],["만들고 확인한 기록",{"en":"What I built and tested","ja":"作って確かめた記録"}],["나의 이야기 보기",{"en":"Read my story","ja":"私の歩みを読む"}],["나의 생각 보기",{"en":"Read my notes","ja":"私の考えを読む"}],["짧은 소개",{"en":"About me","ja":"自己紹介"}],["조금 더 알아보기",{"en":"Explore more","ja":"もっと知る"}],["과정에서 배우고, 서로 다른 관점을 연결하고, 생각을 실행합니다.",{"en":"I learn by doing, connect different perspectives and put ideas into practice.","ja":"過程から学び、異なる視点をつなぎ、考えを実行に移します。"}],["새로운 분야를 이해하고 서로 다른 생각의 연결 고리를 찾습니다. 문제를 구조화하고, 떠오른 생각은 작은 실행으로 확인합니다.",{"en":"I explore unfamiliar fields and look for links between ideas. I break problems down and test my ideas in small steps.","ja":"新しい分野を学び、異なる考えの接点を探します。問題を整理し、小さな実践でアイデアを確かめます。"}],["도구를 새로 만드는 것보다, 고객이 끝내지 못하는 업무를 찾는다",{"en":"Find the work customers struggle to finish before building another tool","ja":"新しいツールを作る前に、顧客が完了できない仕事を探す"}],["제조 AI의 두 번째 도입에서 다시 드는 비용",{"en":"What manufacturers pay again on their second AI rollout","ja":"製造AIの2度目の導入で再びかかる費用"}],["변동성은 낮아졌지만 장기금리는 제자리",{"en":"Volatility eased but long-term rates held steady","ja":"変動率は低下、長期金利は横ばい"}],["이미지 자동화 구독료에 빠진 검수 비용",{"en":"The review costs missing from image automation subscriptions","ja":"画像自動化の月額料金に含まれない検品費用"}],["설계 AI가 도면을 읽을 때 필요한 개정 이력",{"en":"Why design AI needs revision histories to read drawings","ja":"設計AIが図面を読むために必要な改訂履歴"}],["미국 정책금리가 오를 때 10년물 금리는 왜 내렸을까",{"en":"Why did ten-year yields fall as US policy rates rose?","ja":"米政策金利が上がる中、なぜ10年債利回りは下がったのか"}],["구독료를 받아도 일이 밀리는 이유",{"en":"Why work piles up despite subscription revenue","ja":"月額料金を受け取っても仕事がたまる理由"}],["AWS가 연결 비용을 낮추면 어디에 비용이 남을까",{"en":"Where costs remain as AWS makes integration cheaper","ja":"AWSが接続費用を下げても残るコストは何か"}],["국채금리 상승과 신용스프레드 축소가 겹친 한 주",{"en":"A week of rising Treasury yields and narrowing credit spreads","ja":"国債利回りの上昇と信用スプレッドの縮小が重なった週"}],["Tally·Buttondown·Intros에서 본 작은 팀의 수익 구조",{"en":"How small teams earn revenue at Tally, Buttondown and Intros","ja":"Tally・Buttondown・Introsに見る小規模チームの収益構造"}],["Siemens 산업 AI의 유료 도입과 검수 비용",{"en":"Siemens industrial AI adoption and verification costs","ja":"Siemensの産業AIの有料導入と検収費用"}],["Tally의 무료 폼과 Buttondown의 발행 지원, Revue의 서비스 종료를 비교합니다. 국내에서 신청 접수와 뉴스레터 발행 대행의 유료 수요를 확인할 기준을 살펴봅니다.",{"en":"Compare Tally’s free forms, Buttondown’s publishing support and Revue’s closure. What would establish paid demand in Korea for managing applications and newsletters?","ja":"Tallyの無料フォーム、Buttondownの配信支援、Revueの終了を比較し、韓国での申込受付・配信代行の有料需要を見極めます。"}],["Mendix의 코딩 에이전트 지원과 TCS 제조업 조사를 바탕으로 다음 공장에서도 재사용할 수 있는 업무 규칙을 살펴봅니다.",{"en":"Mendix’s coding agents and a TCS survey shed light on which rules can be reused at the next plant.","ja":"Mendixのコーディングエージェント対応とTCSの製造業調査から、別の工場でも使える業務ルールを考えます。"}],["미국 10년물 금리는 12월 11일부터 16일까지 2bp 올랐습니다. 변동성지수는 비교 시작일에 따라 방향이 달라졌습니다.",{"en":"US ten-year yields rose 2 bp from December 11 to 16. The direction of volatility depended on the starting date.","ja":"12月11〜16日に米10年債利回りは2bp上昇。変動率指数の方向は比較開始日で変わりました。"}],["Bannerbear의 반복 제작 모델을 통해 이미지 한 장을 생성하는 비용과 고객에게 납품하는 비용을 비교합니다.",{"en":"Bannerbear’s production model reveals how the cost of generating an image differs from the cost of delivering it.","ja":"Bannerbearの反復制作モデルを通じて画像の生成費用と納品費用を比較します。"}],["Siemens의 설계 도구 연결 기능과 Subaru의 디지털 제품 여권 계약에서 제품 데이터 관리가 맡는 역할을 살펴봅니다.",{"en":"We examine product data management in Siemens design integrations and Subaru’s digital product passport agreement.","ja":"Siemensの設計ツール連携とスバルのデジタル製品パスポート契約から製品データ管理の役割を探ります。"}],["12월 3일부터 9일까지 미국 10년물 금리는 16bp 내렸고 하이일드 스프레드는 17bp 올랐습니다. 두 지표가 기업 조달비용에 미치는 영향을 짚습니다.",{"en":"From December 3 to 9, US ten-year yields fell 16 bp and high-yield spreads rose 17 bp. What did that mean for corporate borrowing costs?","ja":"12月3〜9日に米10年債利回りは16bp低下し、ハイイールド債スプレッドは17bp拡大。企業の調達費用への影響を考えます。"}],["Designjoy와 Plausible, 서비스를 종료한 Ink의 사례에서 반복 결제와 작업량의 관계를 살펴봅니다.",{"en":"Designjoy, Plausible and the now closed Ink illustrate the link between recurring payments and workloads.","ja":"Designjoy、Plausible、サービスを終了したInkから継続課金と作業量の関係を見ます。"}],["AWS가 일부 서비스의 관계를 보여주는 그래프 생성과 저장을 무료로 제공합니다. 현장에서 필요한 데이터 정리와 승인 비용을 따져봅니다.",{"en":"AWS offers free graph creation and storage for selected service relationships. We examine data preparation and approval costs.","ja":"AWSは一部サービスの関係を示すグラフの作成・保存を無料化。現場でのデータ整理と承認費用を検討します。"}],["미국 국채금리와 신용위험 지표가 서로 다른 방향으로 움직였습니다. 기업 조달비용과 은행 준비금을 함께 읽습니다.",{"en":"US Treasury yields and credit risk indicators diverged. We examine corporate borrowing costs alongside bank reserves.","ja":"米国債利回りと信用リスク指標が逆方向に動きました。企業の調達費用と銀行準備預金を併せて読み解きます。"}],["무료 이용자와 유료 구매자, 지원 티켓과 실제 지원 시간을 나눠 세 서비스의 사업성을 살펴봅니다.",{"en":"We distinguish free users from paying customers and ticket counts from support hours to assess three businesses.","ja":"無料利用者と有料顧客、問い合わせ件数と実際の対応時間を分けて3事業の採算性を考えます。"}],["산업 AI의 유료 라이선스 증가와 엔지니어 승인 절차를 통해 현장 도입의 효과를 어떻게 평가할지 살펴봅니다.",{"en":"Paid license growth and engineering approvals offer two ways to assess industrial AI deployments.","ja":"産業AIの有料ライセンス増加と技術者の承認手順から、現場導入の効果をどう評価するか考えます。"}]]);
  dict.set('발행 목록을 불러오는 중입니다.',{en:'Loading issues…',ja:'一覧を読み込み中…'});
  dict.set('A. Tally — 매출 검증은 창업자 자기보고, 지속 수익성은 유보',{en:'A. Tally — Founder-reported revenue, sustained profitability unconfirmed',ja:'A. Tally — 売上は創業者の自己申告、継続的な収益性は未確認'});
  dict.set('B. Buttondown — 반복 수요·현금흐름 흑자 자기보고',{en:'B. Buttondown — Recurring demand and self-reported positive cash flow',ja:'B. Buttondown — 継続需要とプラスのキャッシュフローを自己申告'});
  dict.set('C. Revue — 서비스 종료 확인 / 모델 실패 판단 유보',{en:'C. Revue — Closure confirmed, business model failure unproven',ja:'C. Revue — サービス終了は確認、事業モデルの失敗は判断保留'});
  const translate = s => dict.get(s)?.[lang] || s;
  window.siteLocale = {lang, translate};
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    button.onclick = () => {
      const next = button.dataset.lang;
      try { localStorage.setItem('site-language',next); } catch {}
      const target = new URL(location.href);
      target.searchParams.set('lang',next);
      location.assign(target);
    };
  });
  if (lang === 'ko') return;
  const ja = lang === 'ja';
  const hasKo = /[가-힣]/;
  const queue = new Map();
  let running = false;
  const notice = document.createElement('div');
  notice.className = 'translation-status';
  notice.role = 'status';
  let failed = false;
  function announce() {
    notice.textContent = failed ? (ja?'一部は韓国語で表示しています。再試行':'Some text is in Korean. Retry') :
      (ja?'翻訳中…':'Translating…');
    if (failed) {
      const retry = document.createElement('button');
      retry.textContent = notice.textContent;
      retry.onclick = () => location.reload();
      notice.replaceChildren(retry);
    }
    document.body.append(notice);
  }
  function lookup(s) {
    if (dict.has(s)) return translate(s);
    if (/^\d+편$/.test(s)) return parseInt(s)+(ja?'件':parseInt(s)===1?' issue':' issues');
    if (/^\d{4}-\d\d-\d\d · /.test(s) || s.endsWith(' — 뉴스레터') || s.endsWith('김태현'))
      {
        const result = s.split(/( — | · |© 2026 )/).map(translate).join('');
        if (!hasKo.test(result)) return result;
      }
    try { return localStorage.getItem('public-v1:'+lang+':'+s); } catch {}
  }
  async function machine(lines) {
    const endpoint = new URL('https://translate.googleapis.com/translate_a/single');
    endpoint.search = new URLSearchParams({client:'gtx',sl:'ko',tl:lang,dt:'t',q:lines.join('\n')});
    const r = await fetch(endpoint,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
    if (!r.ok) throw Error('Translation unavailable');
    const parts = (await r.json())[0].map(row=>row[0]).join('').trim().split(/\s*\n\s*/);
    if (parts.length !== lines.length || parts.some(x=>!x.trim())) {
      if (lines.length === 1) return [parts.join(' ')];
      const mid = Math.floor(lines.length/2);
      return [...await machine(lines.slice(0,mid)), ...await machine(lines.slice(mid))];
    }
    return parts;
  }
  async function drain() {
    if (running || !queue.size) return;
    running = true;
    announce();
    let errors = 0;
    while (queue.size && errors < 2) {
      const group = [];
      let length = 0;
      for (const key of queue.keys()) {
        if (length && length + key.length > 1000) break;
        group.push(key); length += key.length+1;
      }
      try {
        const values = await machine(group);
        group.forEach((key,i)=>{
          const value = values[i];
          try {localStorage.setItem('public-v1:'+lang+':'+key,value);} catch {}
          queue.get(key).forEach(update=>update(value));
          queue.delete(key);
        });
      } catch { errors++; }
    }
    failed = !!queue.size;
    running = false;
    if (failed) announce(); else notice.remove();
  }
  function apply(node,attr) {
    if ((attr ? node : node.parentElement)?.closest('[data-local]')) return;
    const raw = attr ? node.getAttribute(attr) : node.nodeValue;
    if (!raw || !hasKo.test(raw)) return;
    const s = raw.trim();
    const update = value => {
      if (!value || value === s || !node.isConnected) return;
      if (attr && node.getAttribute(attr) === raw) node.setAttribute(attr,value);
      if (!attr && node.nodeValue === raw) node.nodeValue = raw.replace(s,()=>value);
    };
    const known = lookup(s);
    if (known) return update(known);
    const parent = attr ? node : node.parentElement;
    if (!parent || parent.closest('script,style,pre,code,textarea,input,[contenteditable],.lang-switch,.translation-status,[data-local],noscript')) return;
    if (parent.closest('.post-view,.post-link')?.querySelector('.post-draft')) return;
    if (/^https?:\/\/\S+$/.test(s)) return;
    if (!queue.has(s)) queue.set(s,[]);
    queue.get(s).push(update);
  }
  function scan(root) {
    if (root.nodeType === 3) return apply(root);
    if (root.nodeType !== 1 || root.matches('script,style,template,noscript,.translation-status')) return;
    for (const attr of ['alt','aria-label','placeholder','title']) if (root.hasAttribute(attr)) apply(root,attr);
    for (const child of root.childNodes) scan(child);
  }
  function start(){
    scan(document.body);scan(document.querySelector('title'));
    new MutationObserver(records=>{
      for (const record of records) {
        if (record.type === 'attributes') apply(record.target,record.attributeName);
        else record.addedNodes.forEach(scan);
      }
      if (!failed) drain();
    }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-label']});
    drain();
  }
  function prepare(article) {
    const localized = article?.querySelector('template[data-locale="'+lang+'"]');
    if (!localized) return;
    article.querySelector('.post-title').textContent = localized.dataset.title;
    article.querySelector('.report-body').replaceChildren(localized.content.cloneNode(true));
    document.title = localized.dataset.title + ' — ' + translate('뉴스레터');
  }
  window.siteLocale.prepare = prepare;
  prepare(document.querySelector('article[data-letter]'));
  start();
})();
