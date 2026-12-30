/* 코믹툰 문의 버튼 + 상품상태 요청하기 (2026-12-10)
   코믹툰 스킨 footer 에서 이 파일 한 줄만 부른다. 고칠 때는 이 파일만 고치면 된다
   (GitHub Pages 라 고친 뒤 10분쯤 안에 사이트에 반영).

   ── 사장님 설정 ──────────────────────────────── */
var CS_SET = {
  inquiryOn: true,       // 문의 버튼(PC 세 개, 휴대폰 「문의」 하나) 켜기 — false 면 끔
  statusOn: true,        // 상품상태 요청 버튼 켜기 — false 면 끔
  statusMinPrice: 50000, // 상품상태 요청을 보일 최소 판매가(원)
  todayMenuOn: true,     // 메뉴(☰) 맨 위 「도서 업데이트」 링크 켜기 — false 면 끔
  keywordOn: true,       // 추천 키워드·인기 검색어를 매일 9시 고른 낱말로 바꿔 보이기 — false 면 카페24에 정해 둔 그대로
  searchBarOn: true,     // 검색 막대(폰=로고 아래, PC=로고 줄 오른쪽) + 창 검색칸 회색 둥근 모양 — false 면 예전 돋보기만
  appBottomHideOn: true, // 코믹툰 앱(카페24 앱, 이름표 Cafe24Plus) 안에서는 쇼핑몰 아래 단추 줄(.fixmenu) 숨김 — 앱 자체 단추 줄과 겹쳐서. false 면 그대로
  pathFixOn: true,       // 상품 화면 경로가 「도서 업데이트」면 원래 분류(예: 만화 > 코믹순정)로 바꿔 보이기 — false 면 카페24 그대로
  adultGuideOn: true,     // 성인 인증 화면 안내 — true 모두에게 켬 / false 끔 / 'test' 는 시험 링크(?cstest=1 또는 2)를 연 기기에서만
  adultGuideVer: 1,      // 모두에게 켤 때 쓸 구성 — 1 새 구성(회원가입을 맨 위로) / 2 심플(원래 화면 + 설명만)
  recentTagOn: true,     // 성인 인증 화면 카카오·네이버 단추에 로그인 화면처럼 「최근 이용」 꼬리표 — false 면 끔 (12-27)
  boardWriteTopOn: true, // 상품문의 목록 「글쓰기」 버튼을 제목 바로 아래로 — false 면 카페24 그대로 맨 아래 (12-29)
  replyWordOn: true,     // 답글 쓸 때 카페24가 넣는 영어 「[ Original Message ]」를 「[ 문의하신 내용 ]」으로 — false 면 영어 그대로 (12-29)
  replyWriteOn: true,    // 상품문의 답글 화면 단순하게(글 칸 낮게·글꼴 단추·UCC·비밀번호·목록 빼기) — false 면 카페24 그대로 (12-29)
  boardPhotoOn: true,    // 상품문의에 사진: 관리자는 글 칸 위 「사진 넣기」, 손님은 「사진 첨부」 칸(3장까지) — false 면 둘 다 숨김 (12-29)
  boardWriteOn: true     // 상품문의 글쓰기 화면 단순하게(글꼴 단추·UCC·목록 빼기, 비밀글 기본) — false 면 카페24 그대로 (12-29)
};
/* ─────────────────────────────────────────────── */

(function () {
  if (window.__csLoaded) return; window.__csLoaded = true;
  var SMSNO = '01058503618', SMSNO_SHOW = '010-5850-3618';
  var URL_IN = 'https://anyak-push.anyak-push.workers.dev/' + encodeURIComponent('문의') + '/' + encodeURIComponent('받기');
  var UA = navigator.userAgent;
  var PHONE = /Android|iPhone|iPad|iPod|Mobile/i.test(UA), IOS = /iPhone|iPad|iPod/i.test(UA);
  var FONT = "'Pretendard','Malgun Gothic',AppleSDGothicNeo,sans-serif";

  function smsHref(body) { return 'sms:' + SMSNO + (IOS ? '&' : '?') + 'body=' + encodeURIComponent(body); }

  var css = ''
    + '#csOne{position:fixed;right:30px;bottom:30px;z-index:99999;font-family:' + FONT + '}'
    + '#csOne .cs-main{display:none;width:52px;height:52px;border-radius:50%;border:0;background:linear-gradient(135deg,#2D7FF9,#03C75A 55%,#FEE500);color:#fff;box-shadow:0 4px 12px rgba(0,0,0,.25);flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;padding:0}'
    + '#csOne .cs-main svg{width:22px;height:22px}'
    + '#csOne .cs-main b{font-size:12px;font-weight:600;line-height:1;letter-spacing:-.3px}'
    + '#csOne .cs-main .x{display:none;font-size:26px;line-height:1;font-weight:300}'
    + '#csOne.open .cs-main svg,#csOne.open .cs-main b{display:none}'
    + '#csOne.open .cs-main .x{display:block}'
    + '#csOne .cs-list{display:flex;flex-direction:column;gap:8px;align-items:flex-end}'
    + '#csOne .cs-list a{display:flex;align-items:center;justify-content:center;min-width:140px;height:44px;padding:0 18px;border-radius:22px;box-shadow:0 3px 10px rgba(0,0,0,.2);font-size:15px;font-weight:600;text-decoration:none;white-space:nowrap;letter-spacing:-.3px;cursor:pointer}'
    + '#csOne .cs-sms{background:#2D7FF9;color:#fff!important}'
    + '#csOne .cs-naver{background:#03C75A;color:#fff!important}'
    + '#csOne .cs-kakao{background:#FEE500;color:#191919!important}'
    + '@media (max-width:1000px){#csOne{right:12px;bottom:84px}#csOne .cs-main{display:flex}#csOne .cs-list{position:absolute;right:0;bottom:62px;display:none}#csOne.open .cs-list{display:flex}}'
    + '#csForm{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;font-family:' + FONT + '}'
    + '#csForm.show{display:flex}'
    + '#csForm .box{width:400px;max-width:calc(100% - 32px);background:#fff;border-radius:14px;padding:24px 24px 20px;box-shadow:0 10px 30px rgba(0,0,0,.25);color:#222;box-sizing:border-box}'
    + '#csForm h3{margin:0 0 6px;font-size:19px;font-weight:700}'
    + '#csForm .sub{margin:0 0 16px;font-size:13px;color:#777;line-height:1.5}'
    + '#csForm .prd{margin:0 0 12px;padding:10px 12px;background:#f5f5f5;border-radius:8px;font-size:14px;line-height:1.4}'
    + '#csForm label.t{display:block;margin:10px 0 5px;font-size:13px;font-weight:600}'
    + '#csForm input.tel,#csForm textarea{width:100%;box-sizing:border-box;border:1px solid #ccc;border-radius:8px;padding:10px 12px;font-size:15px;font-family:inherit;height:auto}'
    + '#csForm textarea{height:90px;resize:none}'
    + '#csForm .agree{display:flex;gap:8px;align-items:flex-start;margin:12px 0 4px;font-size:12px;color:#555;line-height:1.5;cursor:pointer}'
    + '#csForm .agree input{margin-top:3px}'
    + '#csForm .err{min-height:18px;margin:4px 0;font-size:13px;color:#d33}'
    + '#csForm .btns{display:flex;gap:8px;margin-top:6px}'
    + '#csForm .btns button{flex:1;height:46px;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;font-family:inherit}'
    + '#csForm .send{background:#222;color:#fff;border:0}'
    + '#csForm .send:disabled{opacity:.6}'
    + '#csForm .close{background:#fff;color:#333;border:1px solid #ccc}'
    + '#csForm .done{display:none;text-align:center;padding:20px 0 6px;font-size:16px;line-height:1.6}'
    + '#csForm.ok .form{display:none}'
    + '#csForm.ok .done{display:block}'
    + '.infoArea .price_box.cs-has{flex-wrap:wrap}#csStatus{flex-basis:100%;margin:14px 0 0}'
    + '#csStatus a{display:inline-flex;align-items:center;height:38px;padding:0 18px;border:1px solid #333;border-radius:10px;background:#fff;color:#222!important;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer;letter-spacing:-.2px}'
    + '#csStatus a:hover{background:#222;color:#fff!important}'
    /* 검색 화면 「상세검색」 버튼 숨김 (12-14): 스킨에 눌렀을 때 할 일이 없는 죽은 버튼. 되돌리려면 아래 두 줄 지우기 */
    + '#shoppQbtn{display:none!important}'
    + '.xans-product-searchdata.display_tablet_only:has(>#shoppQbtn){display:none!important}'
    /* 가입완료 화면 빈 줄 숨김 (12-14): 네이버·카카오 간편가입이면 아이디·이메일이 비어 줄이 밀림. 되돌리려면 아래 한 줄 지우기 */
    + '.xans-member-joincomplete .ec-base-desc dt:has(+dd:empty){display:none}';

  function addCss() {
    var s = document.createElement('style'); s.id = 'csStyle'; s.textContent = css;
    document.head.appendChild(s);
  }

  /* ── 번호 남기기 창 (PC) ── */
  var form, cur = {};
  function makeForm() {
    form = document.createElement('div'); form.id = 'csForm';
    form.innerHTML = '<div class="box"><div class="form">'
      + '<h3 class="ttl"></h3><p class="sub"></p><div class="prd" style="display:none"></div>'
      + '<label class="t">휴대폰 번호</label><input type="tel" class="tel" placeholder="010-0000-0000" maxlength="13">'
      + '<label class="t">문의 내용</label><textarea class="msg" maxlength="500"></textarea>'
      + '<label class="agree"><input type="checkbox" class="ag"><span>(필수) 개인정보 수집·이용 동의 — 휴대폰 번호는 이 문의에 문자로 답하는 데만 쓰고, 30일 뒤 지웁니다.</span></label>'
      + '<div class="err"></div>'
      + '<div class="btns"><button type="button" class="close">닫기</button><button type="button" class="send">보내기</button></div>'
      + '</div><div class="done"><span class="dmsg"></span>'
      + '<div class="btns" style="margin-top:16px"><button type="button" class="close">닫기</button></div></div></div>';
    document.body.appendChild(form);
    form.addEventListener('click', function (e) {
      if (e.target === form || (e.target.classList && e.target.classList.contains('close'))) form.classList.remove('show');
    });
    form.querySelector('.send').addEventListener('click', send);
  }
  function openForm(o) {
    o = o || {}; cur = o;
    if (!form) makeForm();
    form.classList.remove('ok');
    form.querySelector('.ttl').textContent = o.title || '문자 문의';
    form.querySelector('.sub').textContent = o.sub || '휴대폰 번호를 남겨 주시면 문자로 답해 드립니다.';
    var p = form.querySelector('.prd');
    if (o.product) { p.textContent = o.product; p.style.display = 'block'; } else p.style.display = 'none';
    form.querySelector('.msg').value = o.msg || '';
    form.querySelector('.dmsg').innerHTML = o.done || ('접수됐습니다.<br>내용 확인 후 준비되면<br><b>' + SMSNO_SHOW + '</b>로 안내 드릴게요.');
    form.querySelector('.err').textContent = '';
    form.classList.add('show');
    setTimeout(function () { form.querySelector('.tel').focus(); }, 50);
  }
  function send() {
    var tel = form.querySelector('.tel').value.replace(/[^0-9]/g, ''),
        msg = form.querySelector('.msg').value.trim(), err = form.querySelector('.err'), btn = this;
    if (!/^(010[0-9]{8}|01[16789][0-9]{7,8})$/.test(tel)) { err.textContent = '휴대폰 번호를 확인해 주세요.'; return; }
    if (!msg) { err.textContent = '문의 내용을 적어 주세요.'; return; }
    if (!form.querySelector('.ag').checked) { err.textContent = '개인정보 수집·이용에 동의해 주세요.'; return; }
    if (window.CS_DEMO) { form.classList.add('ok'); return; }
    btn.disabled = true; err.textContent = '보내는 중...';
    fetch(URL_IN, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: cur.kind || '문자문의', tel: tel, msg: msg, product: cur.product || '', product_no: cur.productNo || '' })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.ok && j.ok) { form.classList.add('ok'); err.textContent = ''; }
        else if (j && j.많음) err.textContent = '오늘은 더 보낼 수 없습니다. ' + SMSNO_SHOW + ' 로 문자 주세요.';
        else throw 0;
      });
    }).catch(function () {
      err.textContent = '보내지 못했습니다. ' + SMSNO_SHOW + ' 로 문자 주세요.';
    }).then(function () { btn.disabled = false; });
  }

  /* ── 오른쪽 아래 문의 버튼 ── */
  function makeInquiry() {
    var old = document.querySelectorAll('.shop-cs-buttons');
    for (var i = 0; i < old.length; i++) old[i].style.display = 'none';
    var box = document.createElement('div'); box.id = 'csOne';
    box.innerHTML = '<div class="cs-list">'
      + '<a class="cs-sms">문자 문의</a>'
      + '<a class="cs-naver" href="https://talk.naver.com/wc89po" target="_blank" rel="noopener noreferrer">네이버 톡톡</a>'
      + '<a class="cs-kakao" href="http://pf.kakao.com/_xixhQxjX/chat" target="_blank" rel="noopener noreferrer">카카오톡 문의</a>'
      + '</div><button type="button" class="cs-main" aria-label="문의하기">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>'
      + '<b>문의</b><span class="x">&times;</span></button>';
    // 다음 화면에서는 header.html 이 이 모양을 처음부터 그려 둠(깜박임 줄이기, 12-30). 누르는 일은 여기 진짜 버튼이 맡음
    var early = document.querySelector('#csOne[data-early]'); if (early) early.parentNode.removeChild(early);
    try { localStorage.setItem('ct_btn_v1', JSON.stringify({ css: css.slice(0, css.indexOf('#csForm{')), html: box.innerHTML })); } catch (e) {}
    document.body.appendChild(box);
    var sms = box.querySelector('.cs-sms');
    if (PHONE) sms.setAttribute('href', smsHref('[코믹툰 문의] '));
    else sms.addEventListener('click', function (e) { e.preventDefault(); openForm({ kind: '문자문의' }); });
    box.querySelector('.cs-main').addEventListener('click', function (e) { e.stopPropagation(); box.classList.toggle('open'); });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) box.classList.remove('open'); });
  }

  /* ── 상품 상세: 상품상태 요청 (가격 바로 아래, 검은 줄 위 — 12-10 사장님) ── */
  // 메뉴(☰) 카테고리 맨 위에 「도서 업데이트」 (분류 200 — C:\\today.used 프로그램이 최근 7일 고친 상품을 채움)
  function makeTodayMenu() {
    var g = document.getElementById('pr_category');
    if (!g || document.getElementById('csToday')) return;
    var d = document.createElement('div');
    d.className = 'panel'; d.id = 'csToday';
    d.innerHTML = '<div class="panel-heading"><a href="/product/list.html?cate_no=200" style="display:block">'
      + '<div class="panel-title font-weight-500 text-extra-dark-gray text-uppercase">'
      + '<p style="color:#e8590c!important">도서 업데이트<span class="padding-10px-left text-small text-extra-light-gray font-weight-500">Update</span></p>'
      + '</div></a></div>';
    g.insertBefore(d, g.firstChild);
  }

  // 성인 인증 화면(/intro/adult_im.html) 안내 — 원래 있던 버튼·칸을 그대로 쓰고 순서와 설명만 바꿈
  //   구성 1 (새 구성): 「처음 오셨나요?」(카카오·네이버·회원가입) 를 맨 위로, 그 아래 로그인, 맨 아래 비회원 휴대폰 인증
  //   구성 2 (심플)   : 원래 화면 그대로 + 설명 두 군데만
  //   시험: 주소에 ?cstest=1 (새 구성) / ?cstest=2 (심플) 을 붙여 한 번 열면 그 기기에서만 보임, ?cstest=0 이면 끔
  function makeAdultGuide() {
    if (!/\/intro\/adult/.test(location.pathname) || document.getElementById('csAdult')) return;
    var ver = CS_SET.adultGuideVer === 2 ? 2 : 1;
    try {
      var m = location.search.match(/[?&]cstest=([012])/);
      if (m) { if (m[1] === '0') localStorage.removeItem('csTest'); else localStorage.setItem('csTest', m[1]); }
      if (CS_SET.adultGuideOn === 'test') {
        var t = localStorage.getItem('csTest');
        if (t !== '1' && t !== '2') return;
        ver = +t;
      }
    } catch (e) { if (CS_SET.adultGuideOn === 'test') return; }
    var adv = document.querySelector('.alert .advice');
    if (!adv) return;

    // 두 구성 공통: 로그인 칸 글씨, 「14세 미만 여부」 → 「19세 이상 여부」
    var id = document.getElementById('member_id'), pw = document.getElementById('member_passwd');
    if (id && !id.placeholder) id.placeholder = '아이디';
    if (pw && !pw.placeholder) pw.placeholder = '비밀번호';
    [].slice.call(document.querySelectorAll('.intro .member p')).forEach(function (el) {   // 글자만 고침(칸을 새로 만들지 않음)
      [].slice.call(el.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && n.nodeValue.indexOf('14세 미만 여부') > -1) n.nodeValue = n.nodeValue.replace('14세 미만 여부', '19세 이상 여부');
      });
    });

    var tip = document.createElement('p');
    tip.id = 'csAdult';
    tip.style.cssText = 'margin:12px 0 0;font-size:14px;line-height:1.6;color:#e8590c;font-weight:600';

    var fs = document.querySelector('.intro fieldset.form');
    var login = fs && fs.querySelector('.login');
    var util = fs && fs.querySelector('.login__util');
    var join = util && util.querySelector('a[href*="/member/agreement"]');
    if (ver === 1 && !(login && util && join && util.children.length >= 3)) ver = 2;   // 화면 구조가 다르면 심플로

    if (ver === 2) {
      tip.innerHTML = '회원가입 때 성인 인증을 <b>한 번만</b> 하면,<br>다음부터는 <b>로그인만 하면</b> 바로 볼 수 있어요.';
      adv.parentNode.insertBefore(tip, adv.nextSibling);
      if (util && util.children.length >= 2 && /혜택/.test(util.children[1].innerHTML)) {
        util.children[1].innerHTML = '회원가입 때 성인 인증을 한 번만 하면<br>다음부터는 로그인만으로 19금 도서를 볼 수 있어요.<br><b>카카오·네이버</b>로 간편하게 가입할 수 있습니다.';
      }
      return;
    }

    // ── 구성 1 ──
    var st = document.createElement('style');
    st.textContent = ''
      + '.cs-adult2 .login__util{margin-top:0!important;padding:22px 18px!important;height:auto!important;min-height:0!important}'
      + '.cs-adult2 .login__util>div:first-child{font-size:18px!important;font-weight:700!important;color:#111827!important}'
      + '.cs-adult2 .login__util>div:nth-child(2){font-size:14px!important;line-height:1.65!important;color:#374151!important;margin:8px 0 16px!important}'
      + '.cs-adult2 .login__util>div:nth-child(2) b{color:#e8590c}'
      + '.cs-adult2 .login__util .wrap_sns_log{display:flex!important;flex-direction:column!important;gap:8px;width:100%!important;align-self:stretch;margin:0 0 8px!important;height:auto!important}'
      + '.cs-adult2 .login__util .wrap_sns_log a:not(.displaynone){display:flex!important;width:100%!important;height:52px!important;max-width:none!important;flex:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:12px!important;justify-content:center!important;align-items:center!important;font-size:16px!important;font-weight:700!important;background-image:none!important;box-sizing:border-box}'
      + '.cs-adult2 .login__util a.btnKakao{background-color:#FEE500!important;color:#191919!important}'
      + '.cs-adult2 .login__util a.btnNaver{background-color:#03C75A!important;color:#fff!important}'
      + '.cs-adult2 .login__util a.cs-join{display:block!important;width:100%!important;height:52px!important;line-height:50px!important;padding:0!important;border-radius:12px!important;box-sizing:border-box;font-size:16px!important}'
      + '.cs-adult2 .cs-ah{font-size:18px;font-weight:700;color:#111827;text-align:center;margin:26px 0 0;padding-top:24px;border-top:1px solid #eceff3}'
      + '.cs-adult2 .cs-ad{font-size:13px;line-height:1.6;color:#6b7280;text-align:center;margin:6px 0 16px}'
      + '.cs-adult2 .member .cs-ad{text-align:left;margin:-6px 0 14px}';
    document.head.appendChild(st);
    var root = document.querySelector('.intro');
    if (root) root.className += ' cs-adult2';

    // ① 19 경고 문구 아래 한 줄
    tip.innerHTML = '19세 이상이면 아래에서 인증해 주세요.<br>회원가입하면 인증은 <b>한 번</b>으로 끝납니다.';
    adv.parentNode.insertBefore(tip, adv.nextSibling);

    // ② 「처음 오셨나요?」 — 원래 있던 회원가입 상자를 맨 위로, 카카오·네이버 버튼을 그 안으로
    util.children[0].innerHTML = '처음 오셨나요?';
    util.children[1].innerHTML = '회원가입 때 성인 인증을 <b>한 번만</b> 하면,<br>다음부터는 <b>로그인만으로</b> 바로 볼 수 있어요.';
    join.innerHTML = '회원가입하기';
    join.className += ' cs-join';
    var sns = fs.querySelector('.login__sns'), wrap = sns && sns.querySelector('.wrap_sns_log');
    var kk = wrap && wrap.querySelector('a.btnKakao'), nv = wrap && wrap.querySelector('a.btnNaver');
    if (wrap && (kk || nv)) {
      if (kk) kk.innerHTML = '카카오로 시작하기';
      if (nv) nv.innerHTML = '네이버로 시작하기';
      util.insertBefore(wrap, join.parentNode);
      sns.style.display = 'none';
      // 「최근 이용」 꼬리표 (12-27) — 로그인 화면과 같은 기록(카페24 쿠키 ec_login_recent_{샵번호}, 로그인 성공 때만 남음)을 읽음. 기록 없으면 안 붙임
      if (CS_SET.recentTagOn) try {
        var shopNo = (window.CAFE24 && CAFE24.SDE_SHOP_NUM) || 1;
        var rm = document.cookie.match(new RegExp('(?:^|;\\s*)ec_login_recent_' + shopNo + '=([^;]*)'));
        var rv = rm ? decodeURIComponent(rm[1]).toLowerCase() : '';
        var rb = rv === 'kakao' ? kk : rv === 'naver' ? nv : null;
        if (rb) {
          var rs = document.createElement('style');
          rs.textContent = ''
            + '.cs-adult2 .login__util .wrap_sns_log a.cs-has-recent{position:relative!important;overflow:visible!important;margin-top:14px!important}'
            + '.cs-recent{position:absolute;top:-18px;right:12px;z-index:1;display:flex;align-items:center;min-height:28px;padding:4px 11px;border-radius:7px;background:#30343b;color:#fff!important;font-size:13px!important;font-weight:600!important;line-height:20px;white-space:nowrap;pointer-events:none;box-sizing:border-box}'
            + '.cs-recent::after{content:"";position:absolute;right:16px;bottom:-4px;width:8px;height:8px;background:#30343b;transform:rotate(45deg)}';
          document.head.appendChild(rs);
          var rt = document.createElement('span');
          rt.className = 'cs-recent';
          rt.textContent = '최근 이용';
          rb.appendChild(rt);
          rb.className += ' cs-has-recent';
        }
      } catch (e) {}
    }
    fs.insertBefore(util, login);

    // ③ 「회원이세요?」 — 로그인 칸 위 제목
    var h = document.createElement('div');
    h.className = 'cs-ah';
    h.innerHTML = '회원이세요?';
    var d = document.createElement('p');
    d.className = 'cs-ad';
    d.innerHTML = (wrap && (kk || nv)) ? '아이디로 로그인해 주세요.<br>카카오·네이버로 가입하셨다면 위 버튼을 눌러 주세요.' : '아이디로 로그인해 주세요.';
    fs.insertBefore(h, login);
    fs.insertBefore(d, login);

    // ④ 비회원 성인인증 — 한 줄 설명
    var gh = document.querySelector('.intro .member h2');
    if (gh) {
      var g = document.createElement('p');
      g.className = 'cs-ad';
      g.innerHTML = '가입 없이 보려면 휴대폰 인증을 해 주세요.';
      gh.parentNode.insertBefore(g, gh.nextSibling);
    }
  }

  function makeStatus() {
    var area = document.querySelector('.xans-product-detail .infoArea');
    var pbox = area && area.querySelector('.price_box');
    if (!pbox || document.getElementById('csStatus')) return;
    var pe = document.getElementById('span_product_price_text');
    var price = pe ? parseInt(pe.textContent.replace(/[^0-9]/g, ''), 10) || 0 : 0;
    if (price < CS_SET.statusMinPrice) return;
    if (document.querySelector('.xans-product-detail .sub_sold:not(.displaynone)')) return;   // 품절
    var nmEl = area.querySelector('.text-extra-large');
    var nm = nmEl ? nmEl.textContent.replace(/\s+/g, ' ').trim() : '';
    var no = (location.search.match(/product_no=(\d+)/) || location.pathname.match(/\/(\d+)\/(?:category|$)/) || [])[1] || '';
    var w = document.createElement('div'); w.id = 'csStatus';
    w.innerHTML = '<a>상품상태 요청</a>';
    var a = w.querySelector('a');
    if (PHONE) a.setAttribute('href', smsHref('[상품상태 요청] ' + nm + '\n실물 사진과 상태 부탁드립니다.'));
    else a.addEventListener('click', function (e) {
      e.preventDefault();
      openForm({ kind: '상태요청', title: '상품상태 요청하기', sub: '휴대폰 번호를 남겨 주시면 상품을 확인한 뒤, 준비되는 대로 실물 사진과 상태를 문자로 보내 드립니다.',
                 done: '접수됐습니다.<br>상품을 확인한 뒤, 준비되면<br><b>' + SMSNO_SHOW + '</b> 번호로 보내 드립니다.',
                 product: nm, productNo: no, msg: '실물 사진과 상태 부탁드립니다.' });
    });
    pbox.classList.add('cs-has');
    pbox.appendChild(w);
  }


  /* ── 추천 키워드·인기 검색어 바꿔 끼우기 (12-14) ──
     매일 9시 C:\main.display 가 cs/keywords.json 을 올림 → 손님 화면의 고정 낱말 6개를 바꿔 보여 줌.
     파일을 못 받거나 3일 넘게 묵었으면 아무것도 안 함(카페24에 정해 둔 그대로). */
  function kwLink(w) { return '/product/search.html?keyword=' + encodeURIComponent(w); }
  function kwFill(links, words, make) {
    for (var i = 0; i < links.length; i++) {
      var a = links[i], li = (a.parentNode && a.parentNode.tagName === 'LI') ? a.parentNode : a;
      if (i < words.length) { a.href = kwLink(words[i]); make(a, words[i], i); li.style.display = ''; }
      else li.style.display = 'none';
    }
  }
  function applyKeywords(d) {
    if (!d || !d['인기'] || !d['추천']) return;
    var t = Date.parse((d['때'] || '').replace(' ', 'T') + ':00+09:00');
    if (!t || Date.now() - t > 3 * 864e5) return;
    var rec = d['추천'], pop = d['인기'];
    kwFill(document.querySelectorAll('ul.xans-search-hotkeyword li a'), rec, function (a, w) { a.textContent = w; });
    kwFill(document.querySelectorAll('.xans-product-hotkeyword .list li a'), rec, function (a, w) { a.textContent = '#' + w; });
    kwFill(document.querySelectorAll('.xans-search-hotkeyword .hotkeyword a'), pop, function (a, w, i) {
      a.innerHTML = ''; var sp = document.createElement('span'); sp.textContent = (i < 9 ? '0' : '') + (i + 1) + ' .';
      a.appendChild(sp); a.appendChild(document.createTextNode(w));
    });
  }
  function makeKeywords() {
    if (!document.querySelector('.xans-search-hotkeyword, .xans-product-hotkeyword')) return;
    try {
      fetch('https://comics.comicstore.co.kr/cs/keywords.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; }).then(applyKeywords).catch(function () {});
    } catch (e) {}
  }


  /* ── 검색 막대 (12-15) ──
     폰(768 미만) = 로고 아래 넓은 막대, PC = 로고 줄 오른쪽 막대(돋보기 자리, 로고 칸은 안 건드림 — 12-15 로고 작아짐 고침).
     누르면 원래 돋보기 창(추천 키워드·최근 본 상품·인기 검색어)을 열고 창 검색칸에 바로 커서를 넣음.
     창 검색칸도 같은 회색 둥근 모양으로 맞춤. 검색 자체는 카페24 그대로. */
  function makeSearchBar() {
    var topbar = document.querySelector('.view_box .row.topbar');
    var btn = document.getElementById('showLeftPush');
    var early = document.querySelectorAll('.csSB[data-early]');   /* 스킨 fixmenu.html 이 미리 그려 둔 막대 (12-30, 깜빡임 막기) */
    if (!topbar || !btn || (!early.length && document.querySelector('.csSB'))) return;
    var ic = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5' fill='none' stroke='%23222' stroke-width='2'/%3E%3Cpath d='M15.5 15.5L21 21' stroke='%23222' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E\")";
    var st = document.createElement('style');
    st.textContent =
      '.csSB{display:flex;align-items:center;gap:10px;height:46px;padding:0 18px;border:0;border-radius:24px;background:#f3f4f3;color:#8a8a8a;font-size:15px;cursor:text;box-sizing:border-box;-webkit-tap-highlight-color:transparent}'
      + '.csSB i{width:20px;height:20px;flex:none;background:' + ic + ' center/contain no-repeat}'
      + '.csSB span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '.csSB.csMo{margin:2px 15px 12px}'
      + '@media(max-width:767px){.csPc{display:none!important}}'
      + '@media(min-width:768px){.csMo{display:none!important}.csPcHide{display:none!important}'
      + '.topbar .csRight{position:relative}'
      + '.topbar li.csPc{position:absolute;right:58px;top:50%;transform:translateY(-50%);width:220px;padding:0!important;z-index:2}'
      + '.csSB.csPcBar{height:42px;padding:0 16px;font-size:14px}}'
      + '.cbp-spmenu-vertical2 .searchbox .search_input .inputTypeText{background:#f3f4f3!important;border:0!important;border-radius:22px!important;height:44px!important;padding:0 18px!important;font-size:15px!important;box-shadow:none!important;outline:0!important}';
    document.head.appendChild(st);
    if (location.pathname.indexOf('/product/search.html') === 0) return; // 검색 화면엔 자체 검색칸이 있어 막대 안 붙임
    function open() {
      btn.click();
      var k = document.getElementById('keyword');
      if (k) { try { k.focus(); } catch (e) {} setTimeout(function () { try { k.focus(); } catch (e) {} }, 350); }
    }
    function bar(cls) {
      var d = document.createElement('div');
      d.className = 'csSB ' + cls; d.setAttribute('role', 'button'); d.setAttribute('aria-label', '검색');
      d.innerHTML = '<i></i><span>책 제목·작가로 찾아보세요</span>';
      d.addEventListener('click', open);
      return d;
    }
    if (early.length) { [].forEach.call(early, function (d) { d.addEventListener('click', open); }); return; }
    topbar.parentNode.insertBefore(bar('csMo'), topbar.nextSibling);
    var li = btn.closest ? btn.closest('li') : null;
    if (li && li.parentNode) {
      li.classList.add('csPcHide');
      var x = document.createElement('li'); x.className = 'csPc';
      var pb = bar('csPcBar'); pb.querySelector('span').textContent = '책 제목·작가 검색'; x.appendChild(pb);
      li.parentNode.insertBefore(x, li.parentNode.firstChild);
      var right = li.parentNode.parentNode; if (right) right.classList.add('csRight');
    }
  }



  /* ── 앱 안에서 아래 단추 줄 숨기기 (12-15) ──
     코믹툰 앱은 자체 아래 단추 줄(홈·마이페이지·장바구니·알림함·더보기)이 있어 쇼핑몰 단추 줄과 두 줄로 겹침.
     앱이 보내는 이름표(브라우저 정보)에 Cafe24Plus 가 있으면 쇼핑몰 쪽(.fixmenu)만 숨김. 브라우저 손님은 그대로. */
  function makeAppBottomHide() {
    if (!/Cafe24Plus/i.test(navigator.userAgent || '')) return;
    var st = document.createElement('style');
    st.textContent = '.fixmenu{display:none!important}';
    document.head.appendChild(st);
  }


  /* ── 상품 화면 경로 원래 분류로 (12-15) ──
     「도서 업데이트」(분류 200)는 최근 고친 상품을 자동으로 넣는 분류라, 분류를 모르고 들어온 손님(첫 화면·검색)에게
     카페24가 경로를 「홈 > 도서 업데이트」로 보여 줌. 도서 업데이트 목록에서 온 게 아니면 원래 분류 경로로 바꿔 보여 줌.
     원래 분류는 카페24 손님 화면용 공개 창구(Front API, 공개용 아이디만 씀 — 비밀 열쇠 아님)에서 읽음. */
  var CS_FRONT = { api: 'https://comicstore.cafe24api.com/api/v2/', cid: '7T2oaWhdHZLpjqZF2dntSA', skip: { '200': 1 } };
  function frontGet(path) {
    return fetch(CS_FRONT.api + path, { headers: { 'X-Cafe24-Client-Id': CS_FRONT.cid } })
      .then(function (r) { return r.ok ? r.json() : null; });
  }
  function catInfo(no) {
    var key = 'csCat' + no;
    try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < 864e5) return Promise.resolve(c.d); } catch (e) {}
    return frontGet('categories/' + no + '?fields=category_no,category_name,category_depth,parent_category_no').then(function (j) {
      var d = j && j.category ? { no: j.category.category_no, name: j.category.category_name, depth: j.category.category_depth, parent: j.category.parent_category_no } : null;
      if (d) { try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }
      return d;
    });
  }
  function catChain(no, out) {
    out = out || [];
    return catInfo(no).then(function (d) {
      if (!d) return null;
      out.unshift(d);
      return (d.depth > 1 && d.parent > 1 && out.length < 4) ? catChain(d.parent, out) : out;
    });
  }
  function makePathFix() {
    var ol = document.querySelector('.xans-product-headcategory ol');
    if (!ol) return;
    var links = ol.querySelectorAll('a'), last = null;
    for (var i = 0; i < links.length; i++) { if (links[i].getAttribute('href') && !/displaynone/.test(links[i].closest('li') ? links[i].closest('li').className : '')) last = links[i]; }
    if (!last || !/\/200\/|cate_no=200(\D|$)/.test(last.getAttribute('href') || '')) return;
    var q = location.search, path = location.pathname;
    if (/[?&]cate_no=200(\D|$)/.test(q) || /\/category\/200\//.test(path)) return;
    var m = q.match(/[?&]product_no=(\d+)/) || path.match(/\/product\/[^\/]*\/(\d+)\//);
    var no = (m && m[1]) || (window.iProductNo ? String(window.iProductNo) : '');
    if (!no) return;
    frontGet('products/' + no + '?fields=category').then(function (j) {
      var cats = (j && j.product && j.product.category) || [];
      var cand = cats.map(function (c) { return String(c.category_no); }).filter(function (c) { return !CS_FRONT.skip[c]; }).slice(0, 3);
      if (!cand.length) return null;
      return Promise.all(cand.map(function (c) { return catChain(c).catch(function () { return null; }); }));
    }).then(function (chains) {
      if (!chains) return;
      var best = null;
      chains.forEach(function (ch) { if (ch && ch.length && (!best || ch.length > best.length)) best = ch; });
      if (!best) return;
      var html = '<li><a href="/">홈</a></li>';
      best.forEach(function (c) {
        var nm = String(c.name).replace(/[<>&"]/g, '');
        html += '<li class=""><a href="/category/' + encodeURIComponent(nm) + '/' + c.no + '/">' + nm + '</a></li>';
      });
      ol.innerHTML = html;
    }).catch(function () {});
  }

  /* 관리자용 「사진 넣기」: 카페24 편집기의 사진 올리기를 그대로 쓴다. 큰 사진은 긴 쪽 1600px 로 줄여서 올림(편집기 한도 5MB) */
  function photoButton(f) {
    var E = window.FroalaEditor, ed = E && E.INSTANCES && E.INSTANCES[0], box = f.querySelector('.fr-box');
    if (!ed || !ed.image || !ed.opts || !ed.opts.imageUpload || !box) return false;
    if (document.getElementById('csPhoto')) return true;
    var b = document.createElement('button'), i = document.createElement('input');
    b.type = 'button'; b.id = 'csPhoto'; b.textContent = '사진 넣기';
    b.style.cssText = 'display:block;margin:0 0 8px;padding:8px 16px;border:1px solid #222;background:#fff;color:#222;font-size:14px;line-height:1.4;cursor:pointer';
    i.type = 'file'; i.accept = 'image/*'; i.id = 'csPhotoFile'; i.style.display = 'none';
    b.onclick = function () { i.value = ''; i.click(); };
    function send(file) { ed.events.focus(); ed.image.upload([file]); }
    i.onchange = function () {
      var file = i.files && i.files[0]; if (!file) return;
      if (file.size < 1500000 || !window.createImageBitmap) { send(file); return; }
      createImageBitmap(file).then(function (m) {
        var k = Math.min(1, 1600 / Math.max(m.width, m.height)), c = document.createElement('canvas');
        c.width = Math.round(m.width * k); c.height = Math.round(m.height * k);
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(m, 0, 0, c.width, c.height);
        c.toBlob(function (o) { send(o ? new File([o], 'photo.jpg', { type: 'image/jpeg' }) : file); }, 'image/jpeg', 0.88);
      })['catch'](function () { send(file); });
    };
    /* 다 올라가면: 폭 400px, 글 칸 높이 키우기, 파란 테두리 닫기, 사진 다음 줄에 커서 (메일에서도 글이 사진 옆에 붙지 않게 새 문단) */
    ed.events.on('image.loaded', function (q) {
      var m = q && q[0];
      if (!m || !/^http/.test(m.src) || m.style.width) return;
      m.style.width = Math.min(400, m.naturalWidth || 400) + 'px'; if (/^\/\//.test(m.getAttribute('src'))) m.setAttribute('src', 'https:' + m.getAttribute('src')); m.style.maxWidth = '100%'; m.style.display = 'block';
      if (f.className.indexOf('cs-tall') < 0) f.className += ' cs-tall';
      setTimeout(function () {
        ed.image.exitEdit(true); ed.popups.hideAll();
        var k = m, body = m.ownerDocument.body, t = m.ownerDocument.createElement('p');
        while (k.parentNode && k.parentNode !== body) k = k.parentNode;
        t.innerHTML = '<br>'; body.insertBefore(t, k.nextSibling);
        ed.selection.setAtStart(t); ed.selection.restore(); ed.undo.saveStep();
      }, 300);
    });
    var st = document.createElement('style');
    st.textContent = '#boardWriteForm.cs-tall .fr-wrapper,#boardWriteForm.cs-tall .fr-wrapper iframe{height:460px!important;max-height:460px!important}';
    document.head.appendChild(st);
    box.parentNode.insertBefore(b, box);
    f.parentNode.insertBefore(i, f);   /* 폼 밖에 두어 글 등록 때 같이 보내지지 않게 */
    return true;
  }

  /* 손님용 「사진 넣기」 (12-29 사장님 「직관적으로 게시물 안에 보였으면」): 고른 사진이 글 칸 안, 글 위에 크게 보인다. 올린 글에서도 사진이 글 위에 나온다.
     보내기는 카페24 첨부 칸(숨김, 3장까지)이 그대로 한다 */
  function photoRows(f) {
    var ins = [].slice.call(f.querySelectorAll('tr.file input[type="file"]'), 0, 3);
    if (!ins.length) return null;
    var pics = document.createElement('div'), bar = document.createElement('div'), b = document.createElement('button'), h = document.createElement('span'), urls = [];
    pics.id = 'csPics'; bar.id = 'csBar'; b.type = 'button'; h.className = 'cs-hint';
    bar.appendChild(b); bar.appendChild(h);
    var st = document.createElement('style');
    st.textContent = '#csPics{border:1px solid #d5d5d5;border-bottom:0;padding:14px 14px 1px;background:#fff}#csPics:empty{display:none}'
      + '#boardWriteForm #csPics:not(:empty)+.fr-box{border-top:0!important}#boardWriteForm .fr-box.cs-in{border-bottom:0!important}#boardWriteForm .cs-in .second-toolbar{display:none!important}'
      + '#csPics .cs-one{position:relative;display:table;max-width:100%;margin:0 0 10px}#csPics .cs-pic{display:block;max-width:100%;max-height:340px;width:auto;height:auto}'
      + '#csPics .cs-name{display:block;padding:12px 48px 12px 12px;background:#f5f5f5;font-size:13px;color:#444;word-break:break-all}'
      + '#csPics .cs-x{position:absolute;top:6px;right:6px;width:30px;height:30px;padding:0;border:0;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:16px;line-height:30px;text-align:center;cursor:pointer}'
      + '#csBar{border:1px solid #d5d5d5;border-top:0;padding:4px 14px 14px;background:#fff}#csBar button{padding:9px 16px;border:1px solid #222;background:#fff;color:#222;font-size:14px;line-height:1.4;cursor:pointer}#csBar .cs-hint{margin-left:8px}';
    document.head.appendChild(st);
    function empty() { return ins.filter(function (i) { return !(i.files && i.files.length); })[0]; }
    function draw(last) {
      urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; pics.textContent = '';
      ins.forEach(function (i) {
        var one = i.files && i.files[0]; if (!one) return;
        var d = document.createElement('div'), m = document.createElement('img'), x = document.createElement('button');
        d.className = 'cs-one'; m.className = 'cs-pic'; m.alt = '고른 사진'; x.type = 'button'; x.className = 'cs-x'; x.textContent = '✕'; x.setAttribute('aria-label', '사진 빼기');
        x.onclick = function () { i.value = ''; draw(); };
        m.onerror = function () { var t = document.createElement('span'); t.className = 'cs-name'; t.textContent = one.name; if (m.parentNode) d.replaceChild(t, m); };   /* 브라우저가 못 그리는 사진(HEIC 등)은 이름으로 */
        m.onload = function () { if (i === last && d.getBoundingClientRect().top < 0) d.scrollIntoView({ block: 'center' }); };
        var u = URL.createObjectURL(one); urls.push(u); m.src = u;
        d.appendChild(m); d.appendChild(x); pics.appendChild(d);
      });
      var left = ins.length - urls.length;
      b.textContent = urls.length ? '사진 더 넣기' : '사진 넣기'; b.style.display = left ? '' : 'none';
      h.textContent = left ? ins.length + '장까지' : '사진은 ' + ins.length + '장까지 넣을 수 있습니다';
    }
    ins.forEach(function (i) { i.accept = 'image/*'; i.addEventListener('change', function () { draw(i); }); });
    b.onclick = function () { var i = empty(); if (i) i.click(); };
    draw();
    return {
      place: function () {      /* 편집기가 늦게 떠서, 뜬 뒤에 글 칸 위아래로 붙인다 (편집기가 안 뜨면 글 칸에) */
        var a = f.querySelector('.fr-box') || document.getElementById('content');
        if (!a || !a.parentNode || (a.previousElementSibling === pics && a.nextElementSibling === bar)) return;
        if (a.className.indexOf('cs-in') < 0) a.className += ' cs-in';
        a.parentNode.insertBefore(pics, a); a.parentNode.insertBefore(bar, a.nextSibling);
      },
      off: function () { pics.style.display = bar.style.display = 'none'; var a = f.querySelector('.cs-in'); if (a) a.className = a.className.replace(' cs-in', ''); }
    };
  }

  /* 편집기 안쪽 높이 맞추기: 카페24 편집기가 늦게 자기 높이(440px)를 다시 넣어 빈칸에도 스크롤 막대가 생겨서, 안쪽에 스타일 한 줄을 넣고 10초쯤 지켜본다 */
  function lowBody(d, h) {
    if (d.getElementById('csLow')) return;
    var t = d.createElement('style');
    t.id = 'csLow';
    t.textContent = 'html{overflow-y:auto!important;height:auto!important;min-height:0!important}body{height:auto!important;min-height:' + h + 'px!important}';
    (d.head || d.documentElement).appendChild(t);
  }

  /* 상품문의 글쓰기 단순하게 (12-29 사장님): 새 글 쓰기(write.html)·상품문의(6)에서만. 숨기기와 이름표만 바꾸고 보내는 칸은 그대로 둔다 */
  function makeBoardWrite() {
    var f = document.getElementById('boardWriteForm');
    if (!f || !/\/write\.html$/.test(location.pathname)) return;
    var bn = (location.search.match(/[?&]board_no=(\d+)/) || [])[1] || (f.querySelector('[name="board_no"]') || {}).value;
    if (String(bn) !== '6') return;
    var s = document.createElement('style');
    s.textContent = '#boardWriteForm tr.ucc,#boardWriteForm tr.file:not(.cs-file),#boardWriteForm .fr-toolbar,#boardWriteForm .fr-second-toolbar,#boardWriteForm .fr-counter{display:none!important}'
      + '#boardWriteForm .fr-box{border:1px solid #d5d5d5!important;border-radius:0!important}'
      + '#boardWriteForm .fr-wrapper{border:0!important;border-radius:0!important}'
      + '#boardWriteForm .fr-wrapper,#boardWriteForm .fr-wrapper iframe{height:170px!important;min-height:0!important;max-height:170px!important}'
      + '#boardWriteForm #privacy_agreement{width:auto!important;max-width:560px!important;box-sizing:border-box;height:48px!important;min-height:0!important;overflow:auto;font-size:11px;color:#999}'
      + '#boardWriteForm .cs-hint{margin-left:4px;color:#888;font-weight:400;font-size:12px}'
      + '#boardWriteForm .cs-go{background:#222!important;color:#fff!important;font-weight:700}';
    document.head.appendChild(s);
    function row(id) { var e = document.getElementById(id); return e && f.contains(e) ? e.closest('tr') : null; }
    function label(id, t, hint) {
      var r = row(id), h = r && r.querySelector('th'); if (!h) return;
      h.textContent = t;
      if (hint) { var p = document.createElement('span'); p.className = 'cs-hint'; p.textContent = hint; h.appendChild(p); }
    }
    label('writer', '이름'); label('email1', '이메일', '답변 알림 받기'); label('content', '문의 내용');
    /* 이메일 뒤쪽은 처음부터 「직접입력」 (12-29 사장님). 고르기 이벤트를 부르면 커서가 그 칸으로 튀어서, 값과 잠금만 바꾼다 */
    function mailFree() {
      var q = document.getElementById('email3'), e2 = document.getElementById('email2');
      if (!q || !e2 || e2.value || (q.value && q.value !== 'etc') || !q.querySelector('option[value="etc"]')) return;
      q.value = 'etc'; e2.readOnly = false;
    }
    mailFree(); setTimeout(mailFree, 1200);
    var pw = row('password'), info = pw && pw.querySelector('.txtInfo');
    if (info) info.style.display = 'none';
    label('password', '비밀번호', '답변 볼 때 필요합니다');
    var ag = f.querySelector('tr.agree th'); if (ag) ag.textContent = '개인정보 동의';
    /* 12-30 사장님 「이대로 하고」: 견본 동의 글 바꾸기, 「마케팅에 활용」 줄 빼기, 이메일을 반만 적으면 알려 주기 */
    var pa = document.getElementById('privacy_agreement');
    if (pa) {
      pa['value' in pa ? 'value' : 'textContent'] = '문의에 답하기 위해 이름과 이메일을 받습니다. 답변이 끝나 필요 없어지면 지웁니다. 동의하지 않으시면 문의를 남기실 수 없습니다.';
      pa.style.setProperty('height', 'auto', 'important');
      pa.style.setProperty('height', Math.max(48, pa.scrollHeight + 4) + 'px', 'important');
    }
    [].forEach.call(document.querySelectorAll('li,p'), function (e) {
      if (!e.children.length && /마케팅에 활용될 수 있습니다/.test(e.textContent)) e.style.display = 'none';
    });
    f.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('.ec-base-button a');
      if (!a || a.textContent.trim() !== '등록') return;
      var e1 = document.getElementById('email1'), e2 = document.getElementById('email2'); if (!e1 || !e2) return;
      var x = e1.value.trim(), y = e2.value.trim(), at = x.indexOf('@');
      if (at > 0 && (!y || y === x.slice(at + 1))) { y = x.slice(at + 1).trim(); x = x.slice(0, at); e1.value = x; e2.value = y; }   /* 앞 칸에 주소를 통째로 적은 경우 나눠 넣기 */
      if ((!x && !y) || (x && x.indexOf('@') < 0 && /^[^\s@]+\.[^\s@.]+$/.test(y))) return;
      e.preventDefault(); e.stopPropagation();
      alert('이메일을 끝까지 적어 주세요.\n예) abc @ naver.com');
      (x && x.indexOf('@') < 0 ? e2 : e1).focus();
    }, true);
    var sec = document.getElementById('secure1'), pub = document.getElementById('secure0');
    if (sec && pub) {
      if (pub.checked) sec.checked = true;
      var lab = f.querySelector('label[for="secure1"]'), sth = sec.closest('tr') && sec.closest('tr').querySelector('th');
      if (lab && lab.parentNode === pub.parentNode && sec.parentNode === pub.parentNode) { pub.parentNode.insertBefore(sec, pub); pub.parentNode.insertBefore(lab, pub); pub.parentNode.insertBefore(document.createTextNode(' '), pub); }
      if (sth) { sth.style.display = 'none'; pub.parentNode.style.paddingTop = '14px'; }
    }
    var ph = CS_SET.boardPhotoOn ? photoRows(f) : null, adm = false;
    /* 문의 내용 칸이 낮아져서, 길게 쓰면 칸 안에서 위아래로 밀어 볼 수 있게 (편집기가 늦게 떠서 잠깐 기다림) */
    var n = 0, tm = setInterval(function () {
      var i = f.querySelector('.fr-wrapper iframe'), d = null;
      try { d = i && i.contentDocument; } catch (e) {}
      if (d && d.body && d.body.className.indexOf('fr-') >= 0) { lowBody(d, 126); if (CS_SET.boardPhotoOn && !adm && photoButton(f)) { adm = true; if (ph) ph.off(); } if (ph && !adm) ph.place(); if (++n > 40) clearInterval(tm); }
      else if (++n > 60) { clearInterval(tm); if (ph) ph.place(); }
    }, 250);
    var box = f.querySelector('.list_warp'), pn = f.querySelector('[name="product_no"]');
    if (box && !(pn && Number(pn.value) > 0) && !/[?&]product_no=[1-9]/.test(location.search)) box.style.display = 'none';
    [].forEach.call(f.querySelectorAll('.ec-base-button a'), function (a) {
      var t = a.textContent.trim();
      if (t === '목록') a.style.display = 'none';
      if (t === '등록') a.className += ' cs-go';
    });
  }

  /* 상품문의 목록 「글쓰기」 버튼을 맨 위로 (12-29 사장님 「버튼만 위로 올리자」). 버튼 자리만 옮긴다 */
  function makeBoardWriteTop() {
    if (/\/(read|write|modify|reply)\.html$/.test(location.pathname)) return;
    var b = document.querySelector('.xans-board-buttonlist-6'), l = document.querySelector('.xans-board-list-6');
    if (!b || !l || !b.querySelector('a.write')) return;
    b.style.setProperty('margin', '0 0 16px', 'important');
    b.style.setProperty('padding', '0', 'important');
    l.parentNode.insertBefore(b, l);
  }

  /* 답글 화면의 영어 「[ Original Message ]」를 우리말로 (12-29 사장님). 원래 칸(textarea)과 편집기 화면 두 곳의 글자만 바꾼다 */
  function makeReplyWord() {
    if (!/\/reply\.html$/.test(location.pathname)) return;
    var EN = /\[\s*Original Message\s*\]/, KO = '[ 문의하신 내용 ]';
    var ta = document.getElementById('content'), n = 0;
    if (!ta) return;
    function fix() {
      if (EN.test(ta.value)) ta.value = ta.value.replace(EN, KO);
      var i = document.getElementById('content_IFRAME'), d = null;
      try { d = i && i.contentDocument; } catch (e) {}
      if (!d || !d.body) return false;
      var w = d.createTreeWalker(d.body, 4, null, false), t;
      while ((t = w.nextNode())) { if (EN.test(t.nodeValue)) { t.nodeValue = t.nodeValue.replace(EN, KO); return true; } }
      return d.body.textContent.indexOf(KO) >= 0;
    }
    if (fix()) return;
    var tm = setInterval(function () { if (fix() || ++n > 60) clearInterval(tm); }, 250);
  }

  /* 상품문의 답글 화면 단순하게 (12-29 사장님): 답글 쓰기(reply.html)·상품문의(6)에서만. 숨기기만 하고 보내는 칸은 그대로 둔다. 비밀번호는 빈칸이어도 등록됨(글 40601) */
  function makeReplyWrite() {
    var f = document.getElementById('boardWriteForm');
    if (!f || !/\/reply\.html$/.test(location.pathname)) return;
    var bn = (location.search.match(/[?&]board_no=(\d+)/) || [])[1] || (f.querySelector('[name="board_no"]') || {}).value;
    if (String(bn) !== '6') return;
    var s = document.createElement('style');
    s.textContent = '#boardWriteForm tr.ucc,#boardWriteForm tr.file:not(.cs-file),#boardWriteForm .fr-toolbar,#boardWriteForm .fr-second-toolbar,#boardWriteForm .fr-counter{display:none!important}'
      + '#boardWriteForm .fr-box{border:1px solid #d5d5d5!important;border-radius:0!important}'
      + '#boardWriteForm .fr-wrapper{border:0!important;border-radius:0!important}'
      + '#boardWriteForm .fr-wrapper,#boardWriteForm .fr-wrapper iframe{height:220px!important;min-height:0!important;max-height:220px!important}';
    document.head.appendChild(s);
    var pw = document.getElementById('password'), pr = pw && pw.closest('tr');
    if (pr && !/isFill/.test(pw.getAttribute('fw-filter') || '')) pr.style.display = 'none';
    [].forEach.call(f.querySelectorAll('.ec-base-button a'), function (a) { if (a.textContent.trim() === '목록') a.style.display = 'none'; });
    /* 길게 쓰면 칸 안에서 밀어 볼 수 있게 */
    var n = 0, tm = setInterval(function () {
      var i = f.querySelector('.fr-wrapper iframe'), d = null;
      try { d = i && i.contentDocument; } catch (e) {}
      if (d && d.body && d.body.className.indexOf('fr-') >= 0) { lowBody(d, 176); if (CS_SET.boardPhotoOn) photoButton(f); if (++n > 40) clearInterval(tm); }
      else if (++n > 60) clearInterval(tm);
    }, 250);
  }

  function start() {
    addCss();
    if (CS_SET.inquiryOn) makeInquiry();
    else { try { localStorage.removeItem('ct_btn_v1'); } catch (e) {} var eb = document.querySelector('#csOne[data-early]'); if (eb) eb.parentNode.removeChild(eb); }
    if (CS_SET.todayMenuOn) makeTodayMenu();
    if (CS_SET.keywordOn) makeKeywords();
    if (CS_SET.searchBarOn) makeSearchBar();
    else [].forEach.call(document.querySelectorAll('.csSB[data-early],li.csPc,.csPcHide'), function (d) { if (d.classList.contains('csPcHide')) d.classList.remove('csPcHide'); else d.parentNode.removeChild(d); });
    if (CS_SET.appBottomHideOn) makeAppBottomHide();
    if (CS_SET.pathFixOn) makePathFix();
    if (CS_SET.adultGuideOn) makeAdultGuide();
    if (CS_SET.statusOn) makeStatus();
    if (CS_SET.boardWriteTopOn) makeBoardWriteTop();
    if (CS_SET.replyWordOn) makeReplyWord();
    if (CS_SET.boardWriteOn) makeBoardWrite();
    if (CS_SET.replyWriteOn) makeReplyWrite();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
