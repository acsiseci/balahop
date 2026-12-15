/* ---------- telefona ekle (PWA) ---------- */
const ua = navigator.userAgent;
const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isAndroid = /Android/i.test(ua);
const inApp = /Instagram|FBAN|FBAV|FB_IAB|WhatsApp|Line\/|Twitter|TikTok|musical_ly|Snapchat|LinkedInApp|Pinterest/i.test(ua);
const iosBrowser = /CriOS/.test(ua) ? 'Chrome' : /EdgiOS/.test(ua) ? 'Edge' : /FxiOS/.test(ua) ? 'Firefox' : /OPiOS|OPT\//.test(ua) ? 'Opera' : 'Safari';
const standalone = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
let installEvt = null;

if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

const shareIc = '<svg width="26" height="26" viewBox="0 0 24 24" aria-label="Paylaş simgesi"><path d="M12 3v12M7 8l5-5 5 5" stroke="#007aff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11H6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2" stroke="#007aff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
const plusIc = '<svg width="26" height="26" viewBox="0 0 24 24" aria-label="Ekle simgesi"><rect x="3" y="3" width="18" height="18" rx="4" stroke="#2b1a4f" stroke-width="2" fill="none"/><path d="M12 8v8M8 12h8" stroke="#2b1a4f" stroke-width="2" stroke-linecap="round"/></svg>';
const dotsIc = '<svg width="26" height="26" viewBox="0 0 24 24" aria-label="Menü simgesi"><circle cx="12" cy="5" r="2" fill="#2b1a4f"/><circle cx="12" cy="12" r="2" fill="#2b1a4f"/><circle cx="12" cy="19" r="2" fill="#2b1a4f"/></svg>';

function installBody() {
  if (installEvt) return `<p>Balahop telefonunda ya da tabletinde bir uygulama gibi açılsın. Simgesi ana ekrana gelir, internet olmadan da oynanır.</p><button class="ibig" id="idoit">Şimdi yükle</button>`;
  if (inApp) return `<p>Şu an bir uygulamanın içindeki tarayıcıdasın (Instagram, WhatsApp gibi). Buradan ana ekrana eklenemiyor.</p><ol class="isteps">
    <li><span class="ic">${dotsIc}</span><span>Sağ üstteki <b>⋯</b> menüsüne dokun ve <b>Tarayıcıda aç</b>'ı seç${isIOS ? ' (Safari veya Chrome)' : ''}.</span></li>
    <li><span class="ic">${plusIc}</span><span>Açılan sayfada <b>Telefona ekle</b> düğmesine tekrar bas.</span></li></ol>
    <button class="ibig" id="icopy">Bağlantıyı kopyala</button>`;
  if (isIOS && iosBrowser === 'Safari') return `<p>iPhone veya iPad'de ana ekrana eklemek için:</p><ol class="isteps">
    <li><span class="ic">${shareIc}</span><span>Safari'nin altındaki (iPad'de üstteki) <b>Paylaş</b> düğmesine dokun.</span></li>
    <li><span class="ic">${plusIc}</span><span>Listeyi aşağı kaydırıp <b>Ana Ekrana Ekle</b>'ye dokun.</span></li>
    <li><span class="ic"><img src="/icons/icon-192.png" width="30" height="30" alt=""></span><span>Sağ üstteki <b>Ekle</b>'ye dokun. Balahop simgesi ana ekrana gelir.</span></li></ol>
    <p class="inote">Listede yoksa en alttaki <b>Eylemleri Düzenle</b>'den ekleyebilirsin.</p>`;
  if (isIOS) return `<p>iPhone'da ${iosBrowser} ile ana ekrana eklemek için:</p><ol class="isteps">
    <li><span class="ic">${shareIc}</span><span>${iosBrowser === 'Chrome' ? 'Adres çubuğunun <b>sağındaki Paylaş</b> simgesine dokun.' : iosBrowser === 'Firefox' ? 'Alttaki <b>≡ menüye</b> dokun, sonra <b>Paylaş</b>\'ı seç.' : 'Menüden ya da adres çubuğundan <b>Paylaş</b>\'a dokun.'}</span></li>
    <li><span class="ic">${plusIc}</span><span>Açılan listeyi aşağı kaydırıp <b>Ana Ekrana Ekle</b>'ye dokun.</span></li>
    <li><span class="ic"><img src="/icons/icon-192.png" width="30" height="30" alt=""></span><span>Sağ üstteki <b>Ekle</b>'ye dokun. Balahop simgesi ana ekrana gelir.</span></li></ol>
    <p class="inote">"Ana Ekrana Ekle" görünmüyorsa listenin en altındaki <b>Eylemleri Düzenle</b>'ye dokunup ekle. Bu özellik iOS 16.4 ve sonrasında çalışır; olmazsa sayfayı Safari'de açıp aynı adımları izle.</p>`;
  if (isAndroid) return `<p>Android'de ana ekrana eklemek için:</p><ol class="isteps">
    <li><span class="ic">${dotsIc}</span><span>Tarayıcının sağ üstündeki <b>menü</b> düğmesine dokun.</span></li>
    <li><span class="ic">${plusIc}</span><span><b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>'yi seç.</span></li>
    <li><span class="ic"><img src="/icons/icon-192.png" width="30" height="30" alt=""></span><span><b>Ekle</b>'ye dokun. Balahop simgesi ana ekrana gelir.</span></li></ol>`;
  return `<p>Telefonda ya da tablette balahop.com'u aç ve bu düğmeye tekrar bas; ana ekrana ekleme adımlarını gösteririz.</p><p>Bilgisayarda Chrome veya Edge kullanıyorsan adres çubuğunun sağındaki <b>yükle</b> simgesine tıklayabilirsin.</p>`;
}

function openInstall() {
  hideBanner();
  $('#ibody').innerHTML = installBody();
  $('#instm').classList.remove('hide');
  const cp = $('#icopy');
  if (cp) cp.onclick = async () => {
    try { await navigator.clipboard.writeText(location.origin + '/'); cp.textContent = 'Kopyalandı! Tarayıcıya yapıştır'; }
    catch (e) { cp.textContent = location.host; }
  };
  const b = $('#idoit');
  if (b) b.onclick = async () => {
    if (!installEvt) return;
    installEvt.prompt();
    try { await installEvt.userChoice; } catch (e) {}
    installEvt = null;
    $('#instm').classList.add('hide');
  };
}
function hideBanner() { $('#ibar').classList.add('hide'); }

addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
addEventListener('appinstalled', () => {
  installEvt = null;
  $('#inst').classList.add('hide'); hideBanner(); $('#instm').classList.add('hide');
  say('Balahop ana ekrana eklendi!');
});

if (standalone()) {
  $('#inst').classList.add('hide');
} else {
  let seen = false;
  try { seen = localStorage.getItem('balahop-ekle-kapat') === '1'; } catch (e) {}
  if (!seen && (isIOS || isAndroid || inApp)) setTimeout(() => {
    if (document.body.classList.contains('home')) $('#ibar').classList.remove('hide');
  }, 4000);
}
$('#inst').onclick = openInstall;
$('#ibarok').onclick = openInstall;
$('#ibarx').onclick = () => { hideBanner(); try { localStorage.setItem('balahop-ekle-kapat', '1'); } catch (e) {} };
$('#iclose').onclick = () => $('#instm').classList.add('hide');
$('#instm').onclick = e => { if (e.target.id === 'instm') $('#instm').classList.add('hide'); };
