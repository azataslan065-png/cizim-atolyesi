// Gerçek Firebase ile uçtan uca: depodaki test/index.html yayındaki adresle açılır; iki yeni test hesabı yedekler, geri getirir, galeri paylaşır.
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch(), ad = () => 'Cizimci ' + Math.random().toString(36).slice(2, 7), pw = 'p' + Math.random().toString(36).slice(2, 10), T = 'https://azataslan065-png.github.io/cizim-atolyesi/test/';
  const ac = async () => { const c = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    await c.route(T + '*', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync('test/index.html', 'utf8').replace(/<script src="[^"]*test-kapisi.js[^>]*><\/script>/, '') }));
    const p = await c.newPage(); p.on('pageerror', e => console.log('SAYFA HATASI', e.message)); p.on('console', m => { if (m.type() !== 'log') console.log('KONSOL', m.text().slice(0, 200)); }); await p.goto(T); return p; };
  const gir = async (p, a, yeni) => { await p.waitForSelector('#bgAd', { timeout: 40000 }); await p.fill('#bgAd', a); await p.click('#bgDevam'); await p.waitForSelector(yeni ? '#bgSifre2' : '#bgSifre'); await p.fill('#bgSifre', pw); if (yeni) await p.fill('#bgSifre2', pw); await p.click('#bgGiris'); await p.waitForFunction(() => Baglanti.oyuncu, null, { timeout: 40000 }); await p.waitForTimeout(1500); await p.evaluate(() => document.querySelector('#modal').classList.remove('show')); };
  const menu = async (p, t) => { await p.evaluate(() => document.querySelector('#bMenu').click()); await p.locator('.msek .chip', { hasText: 'Dosya' }).click(); await p.locator('.menu button', { hasText: t }).click(); await p.waitForTimeout(500); };
  const ciz = async p => { await p.mouse.move(120, 300); await p.mouse.down(); for (let i = 0; i < 25; i++) await p.mouse.move(120 + i * 8, 300 + Math.sin(i / 3) * 50); await p.mouse.up(); await p.waitForTimeout(400); };
  const A = ad(), B = ad();
  let p = await ac(); await gir(p, A, true); await ciz(p);
  await menu(p, 'Hesaba yedekle'); await p.waitForSelector('#ydH:enabled', { timeout: 30000 }); await p.click('#ydH'); await p.waitForFunction(() => /Hepsi/.test(document.querySelector('#ydH').textContent), null, { timeout: 60000 }); console.log('YEDEK TAMAM');
  const h = await p.evaluate(() => __CA.flatten(true).toDataURL().length); await p.screenshot({ path: 'c1.png' });
  await p.evaluate(() => document.querySelector('#modal').classList.remove('show'));
  let q = await ac(); await gir(q, A, false); await q.waitForSelector('#oneri.show', { timeout: 20000 }); console.log('ÖNERİ', await q.innerText('#oneri'));
  await q.click('#oneri .chip.on'); await q.waitForSelector('[data-al]', { timeout: 30000 }); await q.click('[data-al]'); await q.waitForTimeout(5000); console.log('GERİ GELDİ, AYNI:', h === await q.evaluate(() => __CA.flatten(true).toDataURL().length));
  await menu(p, 'Günün konusu'); await p.click('#kkK'); await p.fill('#gkA', 'Sınama galerisi'); await p.locator('.btn', { hasText: 'Kur' }).click(); await p.locator('.btn', { hasText: 'Açık çizimi' }).waitFor({ timeout: 30000 }); await p.locator('.btn', { hasText: 'Açık çizimi' }).click(); await p.waitForSelector('#gaL [data-u]', { timeout: 30000 });
  const kod = await p.evaluate(() => __CA.S.galeri[0].kod);
  let r = await ac(); await gir(r, B, true); await ciz(r); await menu(r, 'Günün konusu'); await r.click('#kkG'); await r.fill('#gkK', kod); await r.locator('.btn', { hasText: 'Katıl' }).click(); await r.waitForSelector('#gaL [data-u]', { timeout: 30000 }); await r.locator('.btn', { hasText: 'Açık çizimi' }).click(); await r.waitForFunction(() => document.querySelectorAll('#gaL [data-u]').length === 2, null, { timeout: 30000 });
  await r.locator('.bgn:not(.on)').first().click(); await r.waitForTimeout(2500); await r.screenshot({ path: 'c2.png' }); console.log('GALERİ', await r.innerText('#gaL'), '| bildirim:', await r.textContent('#toast'));
  await b.close();
})().catch(e => { console.log('HATA', e.message); process.exit(1); });
