/* English is written in index.html; this swaps in Korean before the kit's modules run (they are
   deferred, this is not), so the kit only ever sees the final words. The language comes from
   ?lang=, then the last choice, then the browser. */
(function () {
  var KO = {
    title: "HyperDesk: RDP, Hyper-V, Horizon 세션을 한 앱에서",
    desc: "원격 세션 4개를 한 창에 띄워 두고 Alt+1~4로 오갑니다. Microsoft Store에서 무료, 인터넷 연결이 필요 없습니다.",
    skip: "본문으로 건너뛰기",
    navMain: "주 메뉴",
    menu: "메뉴",
    navFeatures: "기능",
    navClients: "클라이언트",
    navFaq: "질문",
    menuSwitchT: "세션 전환",
    menuSwitchL: "세션 4개, Alt+1~4",
    menuHvT: "Hyper-V 관리",
    menuHvL: "VM, 스냅샷, 이벤트 로그",
    menuHostsT: "원격 데스크톱",
    menuHostsL: "이 PC에서 찾은 호스트와 지연 시간",
    cta: "HyperDesk 받기",
    ctaSource: "GitHub에서 소스 보기",
    pillA: "버전 1.5.0",
    pillB: "릴리스 노트 보기",
    h1: "RDP와 <span class=\"nowrap\">Hyper-V를</span> 한 앱에서",
    lead: "원격 세션 4개를 띄워 두고 Alt+1~4로 오가세요. 나머지 세션은 뒤에서 연결된 채 돌아갑니다. Microsoft Store에서 무료.",
    altHero: "HyperDesk가 원격 데스크톱 세션에서 Hyper-V 콘솔, Horizon 데스크톱으로 전환하는 화면",
    swH: "세션 4개를 키 하나로 전환",
    sw1T: "슬롯마다 세션 넣기",
    sw1P: "슬롯 1~4에 Hyper-V VM, 원격 데스크톱 호스트, Horizon 데스크톱을 고르면 HyperDesk가 진짜 클라이언트 창을 앱 안에 붙입니다.",
    sw2T: "Ctrl+K로 호스트 찾기",
    sw2P: "이름이나 태그 일부를 입력하면 맞는 VM과 호스트가 뜨고, 고른 곳에 바로 연결합니다.",
    sw3T: "Alt+1~4로 전환",
    sw3P: "누르는 즉시 그 세션이 화면을 채우고, 다시 연결하지 않습니다. VM 전체화면에서는 세션이 모니터 전체를 쓰고, 떠 있는 헤더로 슬롯을 바꿉니다.",
    altSlots: "멀티뷰의 슬롯 지정 목록에 나온 가상 머신들",
    altSlotsEmpty: "슬롯 지정 목록: 슬롯에 넣을 Hyper-V VM과 Horizon 데스크톱",
    altPalette: "prod를 입력해 실행 중인 VM 두 개가 뜬 Ctrl+K 팔레트",
    altFull: "VM 전체화면의 Horizon 데스크톱과 상단에 떠 있는 슬롯 헤더",
    clH: "이미 쓰는 클라이언트 그대로",
    clP: "슬롯에 들어가는 건 스트리밍 화면이나 캡처가 아니라 원격 데스크톱 연결, Hyper-V 가상 컴퓨터 연결, Horizon Client의 진짜 창입니다.",
    clF1: "Windows에 저장된 자격 증명과 클립보드 공유가 그대로 동작합니다.",
    clF2: "세션에 포커스가 있으면 Win 키와 Alt+Tab은 원격으로 갑니다.",
    clF3: "슬롯을 닫으면 세션도 끝나서, 숨어서 도는 연결이 남지 않습니다.",
    clLink: "GitHub에서 README 읽기",
    dgClients: '{"layout":"hub","alt":"HyperDesk는 Hyper-V 콘솔, 원격 데스크톱, Horizon Client, Windows에 저장된 자격 증명을 함께 씁니다.","center":{"label":"HyperDesk","icon":"ui:layers"},"spokes":[{"label":"Hyper-V 콘솔","icon":"ui:server"},{"label":"원격 데스크톱","icon":"ui:monitor"},{"label":"Horizon Client","icon":"ui:cloud"},{"label":"Windows 로그인","icon":"windows"}]}',
    hvH: '<span class="nowrap">Hyper-V</span> 관리도 같은 앱에서. <span class="muted"><span class="nowrap">Hyper-V</span> 관리자를 열 필요가 없습니다.</span>',
    hv1T: "VM 시작·중지·일시정지",
    hv1P: "목록에서 바로 시작, 중지, 저장, 일시정지하고, VM 설정에서 메모리와 프로세서 수를 바꿉니다.",
    hv2T: "스냅샷 생성과 복원",
    hv2P: "패치 전에 체크포인트를 만들고, 같은 화면에서 VM별로 되돌립니다.",
    hv3T: "호스트와 VM 부하 확인",
    hv3P: "호스트의 CPU, 메모리, 디스크, 네트워크를 VM 상태와 스냅샷 수 옆에 보여 줍니다.",
    hv4T: "Hyper-V 이벤트 로그 보기",
    hv4P: "VMMS 로그의 오류와 경고를 최신순으로 보여 줍니다. 이벤트 뷰어를 열지 않아도 됩니다.",
    altVms: "시작, 중지, 재개 버튼이 있는 가상 머신 목록",
    altVms2: "가상 머신 목록: 실행 중인 VM 3개는 중지, 저장된 VM은 시작, 일시정지된 VM은 재개 버튼",
    altSnap: "WEB-PROD-01의 체크포인트와 복원, 삭제 버튼이 있는 스냅샷 화면",
    altDash: "메모리 사용량, 지연 시간, 호스트 CPU와 메모리 그래프가 있는 대시보드",
    altEvents: "Hyper-V 정보, 경고, 오류 항목이 있는 이벤트 로그",
    hoH: "이 PC의 원격 데스크톱을 찾아 줍니다",
    hoP: "원격 데스크톱 접속 기록과 Horizon 서버를 읽어, 직접 추가한 호스트 옆에 지연 시간과 함께 보여 줍니다.",
    hoF1: "호스트마다 메모와 태그, Ctrl+K로 검색",
    hoF2: "찾아낸 호스트는 지우지 않고 숨기기",
    hoF3: "rdp:// 링크 열기, 설정에서 끌 수 있음",
    hoLink: "개인정보 문서에서 읽는 항목 보기",
    altRemote: "호스트마다 지연 시간이 표시된 원격 자산 목록",
    altRemote2: "원격 자산: 호스트 5개의 지연 시간, RDP·AUTO 표시, 주소",
    fqH: "자주 묻는 질문",
    fqP: "HyperDesk는 MIT 라이선스의 무료 오픈소스입니다.",
    chipWin: "Windows 10, 11",
    chipMit: "MIT 라이선스, 소스는 GitHub에",
    fqLink: "GitHub에서 묻기",
    q1: "실행하려면 무엇이 필요한가요?",
    a1: "Windows 10(1809 이상) 또는 11. VM 관리에는 Hyper-V와 Hyper-V Administrators 그룹, Horizon에는 Horizon Client가 필요합니다.",
    q2: "관리자 권한이 필요한가요?",
    a2: "아니요, 일반 사용자 권한으로 실행됩니다. 관리자 권한으로 연 Hyper-V 관리자의 콘솔은 붙일 수 없으니 먼저 닫아 주세요.",
    q3: "인터넷에 접속하나요?",
    a3: "아니요. 사용 통계를 모으지 않고 비밀번호도 저장하지 않아 폐쇄망에서도 씁니다. 업데이트는 Microsoft Store가 처리합니다.",
    q4: "왜 2×2 분할이 아니라 한 번에 하나인가요?",
    a4: "세션마다 원래 크기와 해상도를 지키기 위해서입니다. 작은 화면 네 개를 들여다보는 대신 키 하나로 넘깁니다.",
    clsH: "HyperDesk 무료로 설치하기",
    clsP: "10MB 미만. 업데이트는 Microsoft Store가 알아서 합니다.",
    lede: "원격 세션과 Hyper-V를 한 창에서.",
    fcProduct: "제품",
    fSwitch: "세션 전환",
    fcHelp: "도움말",
    fIssue: "문제 신고",
    fRel: "릴리스 노트",
    fcProject: "프로젝트",
    fSource: "소스 코드",
    fLicense: "MIT 라이선스",
    fPrivacy: "개인정보",
    tm: "제품명과 로고는 각 소유자의 상표입니다."
  };

  var lang;
  try {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ko" || q === "en") { lang = q; localStorage.setItem("hd_lang", q); }
    else lang = localStorage.getItem("hd_lang");
  } catch (e) { /* storage blocked: fall through to the browser's language */ }
  if (lang !== "ko" && lang !== "en") lang = /^ko\b/i.test(navigator.language || "") ? "ko" : "en";

  if (lang === "ko") document.querySelectorAll("[data-lang-switch]").forEach(function (sw) {
    sw.textContent = "English"; sw.setAttribute("href", "?lang=en"); sw.setAttribute("lang", "en");
  });
  if (lang !== "ko") return;

  var root = document.documentElement;
  root.lang = "ko";
  document.title = KO.title;
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", KO.desc);

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var v = KO[el.getAttribute("data-i18n")]; if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    var v = KO[el.getAttribute("data-i18n-html")]; if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split(":"), v = KO[p[1]]; if (v != null) el.setAttribute(p[0], v);
    });
  });
  document.querySelectorAll("[data-i18n-json]").forEach(function (el) {
    var v = KO[el.getAttribute("data-i18n-json")]; if (v != null) el.setAttribute("data-diagram", v);
  });
  document.querySelectorAll("img.shot").forEach(function (img) {
    img.setAttribute("src", img.getAttribute("src").replace("/en-", "/ko-"));
    var ss = img.getAttribute("srcset");
    if (ss) img.setAttribute("srcset", ss.split("/en-").join("/ko-"));
  });
})();
