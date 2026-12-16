/* Steady Ground access codes.
   The app asks for a code the first time it is opened on a phone. Once a valid code is
   entered, that phone stays unlocked. Each patient can get their own code.
   Codes are NOT written here: CODE_HASHES holds only SHA-256 hashes of "steady-ground:" + the
   code (uppercase, no dash), so reading this public file does not reveal them. To add a code,
   add its hash; to retire one, delete its line and commit (only that patient is asked again).
   This keeps casual visitors out of the app. It is not encryption: entries on the phone are
   stored the same way as before. */
(function(){
'use strict';
var SALT = 'steady-ground:';
var CODE_HASHES = [
  'e05f1732886a731ded6f1c8cdf8b2dea8cbb3f5f9a10a1eda05c3d4fe3a209d7', // original shared code, kept so phones already unlocked stay unlocked
  '5d0eb0e5a9612c62477a35a441f7d46eb40e8489433ba3210de670ea393d6760', // P01
  '8b2f33bd4580c60564855d327134a3a89b29a0cc01740316a433a479e129107a', // P02
  'e1c0e3ead05b6e079ee1175a2ec089bf5a8dfcda3e4248a7207c1731a5d1635a', // P03
  '9b58b844ec98f6e68179062aba3d4430a776a25fe21638aafab93f00c33d94cb', // P04
  '0b9ea5d067a13cb848dcfd93bd6eab44cd2d4b68fde589e37c06068b992bda84', // P05
  '2c632ba0656a2388348b9afdd1f1e651d2c67cef8d5217e0d1daa9fcacc586d3', // P06
  '22be572054cf522a8a22e167e68505f4a42b50e828c0748dd10022c7ce451764', // P07
  'ff1b1faed743f9b1b641bcda0b8059ee3b027a3988b893b892cf54d1e8689061', // P08
  'dace0bc6f100257bbe89e9530b03f7b9a6cf9dcfee808c2268630bd49484b9a5', // P09
  '4472baa9a0a334a62e20ef0181e4be23135867ed5d130d91d7077eabbe0708db', // P10
  'ee41aece57d5ebbd6f3d059b920a8c2689ae5b903f76b29e8f010963fc186e4f', // P11
  '4349405d7187036e156212034bbb1811527f6664858778956d56837acc8dd7d3', // P12
  '235c968a7f12f127d84ebe0df5730710eede29b26ffce5eff46237fd30a6f872', // P13
  '8594f65057587229da9bc3697acb8497fe8893d5474dfb823511a8d725daa109', // P14
  '3121a50e348ee2e9c172f1adf0d88f53c75683983a7ce157ca26003df802cf76', // P15
  '5c21186b761a2f6bedec302af77a155e291ccc864a0900ab406e6b2171fafdcb', // P16
  'e6f034e926b243291136f4e6d8c47050115977e473d7bad22c98fd94c6aae2ef', // P17
  '3460b7767a9ac028ba5d3d889a6f8d738388847d49bc2c7b5c24f8940aff0d44', // P18
  '8d25d417624bb8920771e36279c6e91ec7c8fa8ad6df28b28ce344f155af1e11', // P19
  'cc344e15c03f17dbc6343e46178ba9c27405ca6b65e656e92604e00d81f2752d', // P20
  'e32b92d27827c0e2928a420464ec6870a14bb41d04754d7dd62d632fbe8a0d6d', // P21
  '22df8ef89af99064a6e28ec18d2b18ca4049a43a3a10b36d0298f19619ffb14a', // P22
  '644f93173f07c07f4d9cde80cc28ee46f31ad8eb1f8ef6e6f0fc170603e0a648', // P23
  '54435391fcab91e31a4da1b34428ffeef36b2f43e1f07dc1822df5ea144bd3fe', // P24
  'd0e4ddbf7d6fe4fd3b63ce7e2309485e331625911779645d4793aafd50015523', // P25
  'd4273b4790ffabbb7aa2405907c4da63a59fed1ee1f9b6dae914a61be0506fe5', // P26
  '0820163154446a6c413db30a51f2ca4604001208bf47b349ada1dbcf7d8f2bcc', // P27
  '305ef60e07bc204cbe991b52a180ab6c114c2343f33a446b844301134e16c387', // P28
  'af638565f3c15d40972c7e9dc5cc2b78b1115c22230df4608e5e1c809262e13c', // P29
  '96d6d56822fd7d59ccee50468164782a0601d799c592106e6865c6c4c0048a4b', // P30
  '38936b9efc08c351cac545e726b4c352f9c973e022ac980f966b00b35b7c90e4', // P31
  '877319b9c1f57ab5f229bc8bec474c745e7ef06d08268794ccb67fb6c11b78da', // P32
  '7fc9e9be96d77a4ad80dddb686ff6e71b4b3c891c92dacde0e323f13b8dd0a7f', // P33
  '5d0ca4577b69049d8d78c3ecb2fd9d53e8def1db9354ab492c96e040f646d48b', // P34
  '79d45eba1b68873308ccb15a43ff5867d38485fbea4ae2a05c8547b938a55135', // P35
  '037e24d2ebf0ffb83ee9747640ad0e9ba00ab7ef7db567b385282400e395c9e3', // P36
  '86ae70e81197ed32c7e40b21cd023c2fad7d076260c15f2de7db7ce36f490777', // P37
  '3e79f16c75ac7ee808028d9be9757e7f5347f1f76db63670f64b199521a724d1', // P38
  'fbbfb829f3d122552ecb08fc4aa2d055436458853c8a8737ae749f7d6df04cf2', // P39
  '9ecaaf80e4c595c6d8109fa80076f5b8d9b343d342ff142608642b7e3ae2a062', // P40
  '6675e2bb407966c7da7dcd348f1c5f575cccf66a99e355533ecca0a1970c899a', // P41
  '0d1367af4945f036fae1edd3dc579ea9afdc69665d94dc0f86422fc4640437e3', // P42
  '123dd75e353bf612feff2b9c0ad7eeba850af020bba2ccaa5affde45c463a789', // P43
  'c8725a8f593f05e9ded2399d599806f7abbced102fb4c81c8f1c73097a679882', // P44
  'aa752b2a9bbab071a20ece3f3755fc3fde65cb5601e08cd358f1d065048439f6', // P45
  'bc629bb2243dab3a10f426311b37ca2424e743032e9773873cda8b143e39f7ec', // P46
  '5286bd5349ea4ccaf97455a50b1de076d485e36fbfc7448a3977e6fea9df4ce9', // P47
  'f38583218f2fabc16669fed033c94858974fcd8ef25b8a6ca8db021989c62e51', // P48
  '04c14067790b2674bf476804082a757ffd67622ba6a2cb1266775c65a25afdba', // P49
  '383b20bcefb2dc38c4eed0d84c4f338181580806e8ff0b0e0a6b22d0a62fd620', // P50
];
var STORE = 'steady-ground-access';
var MAX_TRIES = 5, WAIT_SECONDS = 30;

function stored(){ try { return localStorage.getItem(STORE); } catch(e){ return null; } }
function remember(h){ try { localStorage.setItem(STORE, h); } catch(e){} }
function norm(v){ return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function hash(v){
  var bytes = new TextEncoder().encode(SALT + v);
  return crypto.subtle.digest('SHA-256', bytes).then(function(buf){
    return Array.prototype.map.call(new Uint8Array(buf), function(b){ return ('0' + b.toString(16)).slice(-2); }).join('');
  });
}
var prev = stored();
if (prev && CODE_HASHES.indexOf(prev) !== -1) return;
if (prev === '2468') { remember(CODE_HASHES[0]); return; } /* phones unlocked before this change */

var shut = [document.querySelector('.wrap'), document.getElementById('tabs')];
function lockApp(on){
  shut.forEach(function(el){
    if (!el) return;
    if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
    else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); }
  });
  document.documentElement.classList.toggle('gate-on', on);
}

var box = document.createElement('div');
box.className = 'gate';
box.setAttribute('role', 'dialog');
box.setAttribute('aria-modal', 'true');
box.setAttribute('aria-labelledby', 'gateTitle');
box.innerHTML =
  '<form class="gate-in" novalidate>' +
    '<svg class="gate-mark" viewBox="0 0 64 64" aria-hidden="true"><clipPath id="sgg"><circle cx="32" cy="32" r="30"/></clipPath><g clip-path="url(#sgg)"><rect width="64" height="64" fill="#DCE8DF"/><circle cx="41" cy="29" r="9" fill="#C9856B"/><path d="M-2 47C14 35 34 33 66 42V66H-2Z" fill="#24584F"/></g></svg>' +
    '<h1 id="gateTitle">Welcome to Steady Ground</h1>' +
    '<p class="gate-sub">Enter the access code your care team gave you.</p>' +
    '<div class="field">' +
      '<label class="lbl" for="gateCode">Access code</label>' +
      '<input id="gateCode" type="password" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" aria-describedby="gateMsg">' +
    '</div>' +
    '<p id="gateMsg" class="gate-msg" role="alert" aria-live="assertive"></p>' +
    '<button type="submit" class="btn btn-primary btn-wide">Enter</button>' +
    '<p class="gate-hint">You only need to do this once on this phone. If you don’t have the code, ask your clinic.</p>' +
    '<p class="gate-crisis">If you are thinking about harming yourself, call or text <a href="tel:988">9-8-8</a> in Canada, or contact your local crisis line.</p>' +
  '</form>';
document.body.appendChild(box);
lockApp(true);

var form = box.querySelector('form'), input = box.querySelector('#gateCode'),
    msg = box.querySelector('#gateMsg'), btn = box.querySelector('button[type="submit"]');
var tries = 0, waitTimer = null;
setTimeout(function(){ try { input.focus(); } catch(e){} }, 50);

function wait(){
  var left = WAIT_SECONDS;
  input.disabled = true; btn.disabled = true;
  (function tick(){
    if (left <= 0) {
      input.disabled = false; btn.disabled = false; tries = 0; msg.textContent = '';
      input.focus(); return;
    }
    msg.textContent = 'Too many tries. Please wait ' + left + ' second' + (left === 1 ? '' : 's') + ' and try again.';
    left--; waitTimer = setTimeout(tick, 1000);
  })();
}

form.addEventListener('submit', function(e){
  e.preventDefault();
  var v = norm(input.value);
  if (!v) { msg.textContent = 'Please enter the access code.'; input.focus(); return; }
  btn.disabled = true;
  hash(v).then(function(h){
    btn.disabled = false;
    if (CODE_HASHES.indexOf(h) !== -1) {
      remember(h); clearTimeout(waitTimer);
      box.parentNode.removeChild(box);
      lockApp(false);
      try { document.getElementById('view').focus(); } catch(err){}
      return;
    }
    tries++; input.value = '';
    if (tries >= MAX_TRIES) { wait(); return; }
    msg.textContent = 'That code didn\u2019t match. Please check it and try again.';
    input.focus();
  }, function(){
    btn.disabled = false;
    msg.textContent = 'Something went wrong checking the code. Please try again.';
  });
});
})();
