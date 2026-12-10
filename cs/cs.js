/* 코믹툰 문의 버튼 + 상품상태 요청하기 (2026-12-10)
   코믹툰 스킨 footer 에서 이 파일 한 줄만 부른다. 고칠 때는 이 파일만 고치면 된다
   (GitHub Pages 라 고친 뒤 10분쯤 안에 사이트에 반영).

   ── 사장님 설정 ──────────────────────────────── */
var CS_SET = {
  inquiryOn: true,       // 문의 버튼(PC 세 개, 휴대폰 「문의」 하나) 켜기 — false 면 끔
  statusOn: true,        // 상품상태 요청 버튼 켜기 — false 면 끔
  statusMinPrice: 50000, // 상품상태 요청을 보일 최소 판매가(원)
  todayMenuOn: true,     // 메뉴(☰) 맨 위 「도서 업데이트」 링크 켜기 — false 면 끔
  adultGuideOn: 'test'   // 성인 인증 화면 회원가입 안내 — true 켬 / false 끔 / 'test' 는 ?cstest=1 연 기기에서만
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
    + '#csStatus a:hover{background:#222;color:#fff!important}';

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

  // 성인 인증 화면(/intro/adult_im.html) 안내 — 처음 온 손님이 「비회원 휴대폰 인증」을 바로 찾게
  function makeAdultGuide() {
    if (!/\/intro\/adult/.test(location.pathname) || document.getElementById('csAdult')) return;
    // 시험 모드: 주소에 ?cstest=1 을 붙여 한 번 열면 그 기기에서만 보임 (cstest=0 이면 끔)
    try {
      var m = location.search.match(/[?&]cstest=([01])/);
      if (m) { if (m[1] === '1') localStorage.setItem('csTest', '1'); else localStorage.removeItem('csTest'); }
      if (CS_SET.adultGuideOn === 'test' && localStorage.getItem('csTest') !== '1') return;
    } catch (e) { if (CS_SET.adultGuideOn === 'test') return; }
    var phoneBtn = document.querySelector('a[onclick*="mobileAuthIntro"]');
    var exitBtn = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return /19세 미만 나가기/.test(a.textContent); })[0];
    if (!phoneBtn || !exitBtn) return;
    var card = exitBtn.closest('.alert') || exitBtn.closest('div[class]');   // 19 표시·경고 문구 상자 — 이건 첫 화면 맨 위에 그대로 둠
    var st = document.createElement('style');
    st.textContent = '#csAdult{margin:18px auto;max-width:560px;padding:20px 18px;border:2px solid #e8590c;border-radius:14px;background:#fff7f0;text-align:center;font-family:inherit;box-sizing:border-box}'
      + '#csAdult h3{margin:0 0 6px;font-size:18px;font-weight:700;color:#222}'
      + '#csAdult p{margin:0 0 14px;font-size:14px;line-height:1.55;color:#555}'
      + '#csAdult .go{display:block;width:100%;height:48px;line-height:48px;border-radius:10px;background:#e8590c;color:#fff!important;font-size:16px;font-weight:700;text-decoration:none}'
      + '#csAdult .sub{margin:12px 0 0;font-size:13px;color:#777}'
      + '#csAdult .sub a{color:#222;font-weight:600;text-decoration:underline}'
      + '#csAdult .sub .bar{margin:0 8px;color:#ccc}'
      + '#csAdult .free{margin:0 0 14px;padding:12px 10px;border-radius:10px;background:#fff;border:1px dashed #e8590c;font-size:14px;line-height:1.6;color:#444}'
      + '#csAdult .free b:first-child{font-size:16px;color:#e8590c}'
      + '#csAdult .sns{display:flex;gap:8px;margin:0 0 10px}'
      + '#csAdult .sns a{flex:1;height:48px;line-height:48px;border-radius:10px;font-size:15px;font-weight:700;text-decoration:none}'
      + '#csAdult .sns .kk{background:#FEE500;color:#191919!important}'
      + '#csAdult .sns .nv{background:#03C75A;color:#fff!important}'
      + '#csAdult .ben{list-style:none;margin:0 auto 16px;padding:0;display:inline-block;text-align:left;font-size:14px;line-height:1.9;color:#333}'
      + '#csAdult .ben li:before{content:"✓ ";color:#e8590c;font-weight:700}';
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.id = 'csAdult';
    box.innerHTML = '<h3>처음 오셨나요?</h3>'
      + '<div class="free"><b>회원가입 한 번이면 성인 인증 끝!</b><br>다음부터는 <b>로그인만 하면</b> 19금 도서도<br>인증 없이 바로 볼 수 있어요.</div>'
      + '<ul class="ben"><li>가입 적립금 <b>1,000원</b> (마케팅 수신 동의 시)</li><li>주문·배송 조회도 편하게</li></ul>'
      + '<div class="sns"><a href="#none" class="kk">카카오로 간편 가입</a><a href="#none" class="nv">네이버로 간편 가입</a></div>'
      + '<a href="/member/agreement.html" class="go">회원가입하기</a>'
      + '<div class="sub">회원이세요? <a href="#none" class="login">로그인</a><span class="bar">|</span><a href="#none" class="guest">가입 없이 휴대폰 인증</a></div>';
    var kk = document.querySelector('a.btnKakao'), nv = document.querySelector('a.btnNaver');
    if (!kk) box.querySelector('.kk').style.display = 'none';
    if (!nv) box.querySelector('.nv').style.display = 'none';
    box.querySelector('.kk').addEventListener('click', function (e) { e.preventDefault(); if (kk) kk.click(); });
    box.querySelector('.nv').addEventListener('click', function (e) { e.preventDefault(); if (nv) nv.click(); });
    // 화면에 원래 있는 회원가입 링크를 씀 (skip_intro 열쇠가 붙어 있어야 성인 인증 화면에 다시 막히지 않음)
    var joins = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return a.textContent.trim() === '회원가입'; });
    var join = joins.filter(function (a) { return /skip_intro/.test(a.getAttribute('href') || ''); })[0] || joins[0];
    if (join) box.querySelector('.go').setAttribute('href', join.getAttribute('href'));
    card.parentElement.insertBefore(box, card.nextSibling);   // 19 표시 바로 아래
    box.querySelector('.guest').addEventListener('click', function (e) { e.preventDefault(); phoneBtn.click(); });
    box.querySelector('.login').addEventListener('click', function (e) {
      e.preventDefault(); var id = document.getElementById('member_id');
      if (id) { id.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { id.focus(); }, 400); }
    });
    var id = document.getElementById('member_id'), pw = document.getElementById('member_passwd');
    if (id && !id.placeholder) id.placeholder = '아이디';
    if (pw && !pw.placeholder) pw.placeholder = '비밀번호';
    [].slice.call(document.querySelectorAll('p,div,span,li')).forEach(function (el) {
      if (el.children.length < 3 && /14세 미만 여부/.test(el.innerHTML)) el.innerHTML = el.innerHTML.replace('14세 미만 여부', '19세 이상 여부');
    });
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

  function start() {
    addCss();
    if (CS_SET.inquiryOn) makeInquiry();
    if (CS_SET.todayMenuOn) makeTodayMenu();
    if (CS_SET.adultGuideOn) makeAdultGuide();
    if (CS_SET.statusOn) makeStatus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
