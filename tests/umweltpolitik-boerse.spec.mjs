// CO2-Börse Thüringen (umweltpolitik/boerse.js): allein gegen Computer-Werke und live im Lernraum
// (Lehrkraft eröffnet, Werke werden verteilt, Gebote, Börse schließen, Ergebnis auf allen Geräten, Auswertung),
// dazu die Börse selbst als reine Rechnung (Einheitspreis, Bilanz, Bestwert).
import { test, expect, device } from './helpers.mjs';

const UW = '/umweltpolitik/';

test('Allein: Werk wählen, drei Jahre bieten, Preis und Diagramm, Auswertung', async ({ page }) => {
  await page.goto(`${UW}#emissionshandel`);
  await expect(page.locator('#modal-title')).toHaveText('CO2-Börse Thüringen');
  await expect(page.locator('[data-eh-wahl]')).toHaveCount(6);
  await page.locator('[data-eh-wahl="1"]').click();
  await expect(page.locator('.eh-karte')).toContainText('Kalkwerk Saaleplatte');
  await expect(page.locator('.eh-jahr')).toHaveText('2028');
  // 8 kt einsparen: 4 Zertifikate übrig zum Verkaufen
  await page.locator('#eh-v').fill('8');
  await expect(page.locator('[data-eh-lage]')).toContainText('4 kt Zertifikate übrig');
  await expect(page.locator('[data-eh-pl]')).toHaveText('Verkaufen ab:');
  await page.locator('#eh-v').fill('2');
  await expect(page.locator('[data-eh-lage]')).toContainText('Dir fehlen 2 kt');
  await page.locator('#eh-v').fill('8');
  await page.locator('#eh-p').fill('45');
  await page.locator('[data-eh-form] [type=submit]').click();
  await expect(page.locator('.eh-ticker')).toContainText('Börsenpreis 2028');
  await expect(page.locator('.eh-preis')).toHaveText(/^\d+\s€$/);
  await expect(page.locator('[data-eh-chart] svg')).toHaveAttribute('aria-label', /Börse 2028/);
  await expect(page.locator('.eh-rechnung')).toContainText('Zertifikate verkauft');
  await expect(page.locator('.eh-ersparnis')).toContainText('gegenüber der festen Vorschrift');
  for (const jahr of ['2029', '2030']) {
    await page.locator('[data-eh-weiter]').click();
    await expect(page.locator('.eh-jahr')).toHaveText(jahr);
    await page.locator('[data-eh-form] [type=submit]').click();
    await expect(page.locator('.eh-ticker')).toContainText(`Börsenpreis ${jahr}`);
  }
  await page.locator('[data-eh-weiter]').click();
  await expect(page.locator('[data-eh] .headline-s')).toHaveText('Gespart wird dort, wo es am billigsten ist.');
  await expect(page.locator('.eh-pw')).toHaveCount(3);
  // Spielstand bleibt nach dem Neuladen
  await page.reload();
  await expect(page.locator('.eh-pw')).toHaveCount(3);
  await page.locator('[data-eh-neu]').click();
  await expect(page.locator('[data-eh-wahl]')).toHaveCount(6);
});

test('Börse: Einheitspreis, Bilanz und Bestwert', async ({ page }) => {
  await page.goto(UW);
  const r = await page.evaluate(async () => {
    const B = await import('/umweltpolitik/boerse.js');
    // Je zwei Werke jeder Sorte, alle vernünftig: billige sparen 8 kt und verkaufen, teure kaufen
    const t = []; B.WERKE.forEach((w, i) => { for (const n of [0, 1]) t.push({ id: `${w.id}${n}`, w: i, v: w.k < 70 ? 8 : 0, p: w.k, mensch: true }); });
    const d = B.auswerten(t, 1, 'test');
    const kalk = B.bilanz(1, 8, 1, d.p, d.f.kalk0);
    return { p: d.p, m: d.m, k: d.k, au: d.au, op: d.op, fe: d.fe, kalk, ohne: B.markt([{ id: 'a', w: 0, v: 8, p: 90 }, { id: 'b', w: 5, v: 0, p: 50 }], 1, 'x').preis };
  });
  expect(r.m).toBe(24);
  expect(r.p).toBe(70);
  expect(r.fe).toBe(0);
  expect(r.au).toBe(3440);
  expect(r.op).toBe(2080);
  expect(r.k).toBe(2080);
  expect(r.kalk).toMatchObject({ sparen: 320, handel: -280, kosten: 40, auflage: 160 });
  expect(r.ohne).toBeNull();
});

test('Lernraum: Lehrkraft eröffnet die Börse, Schüler bieten, Ergebnis auf allen Geräten, Auswertung', async ({ page: lk, browser }) => {
  test.setTimeout(120_000);
  await lk.goto(UW);
  await lk.locator('#btn-raum').click();
  await lk.locator('#lr-open').click();
  await expect(lk.locator('.lr-code')).toHaveText(/^[A-Z2-9]{6}$/);
  const code = (await lk.locator('.lr-code').textContent()).trim();
  await lk.locator('#modal-close').click();
  const schueler = [];
  for (const nick of ['Kalle', 'Mo']) {
    const s = await device(browser, { viewport: { width: 390, height: 800 } });
    await s.goto(`${UW}#raum=${code}`);
    await s.locator('#lr-nick').fill(nick);
    await s.locator('#lr-jgo').click();
    await expect(s.locator('#lr-dialog')).toContainText(`Du bist im Lernraum ${code} als ${nick}`);
    await s.goto(`${UW}#emissionshandel`);
    await expect(s.locator('.eh-warte')).toContainText('Gleich öffnet die CO2-Börse');
    schueler.push(s);
  }
  await lk.goto(`${UW}#emissionshandel`);
  await expect(lk.locator('.eh-intro')).toContainText('2 im Lernraum');
  await lk.locator('[data-eh-lk="start"]').click();
  await expect(lk.locator('.eh-zaehler')).toContainText('von 2 Werken');
  // Billig und teuer im Wechsel: Die ersten beiden bekommen Kalkwerk und Glaswerk (wer welches, hängt vom Beitritt ab)
  for (const s of schueler) await expect(s.locator('.eh-karte')).toContainText(/Kalkwerk Saaleplatte|Glaswerk Jena-Göschwitz/);
  if ((await schueler[0].locator('.eh-karte').textContent()).includes('Glaswerk')) schueler.reverse();
  await expect(schueler[1].locator('.eh-karte')).toContainText('Glaswerk Jena-Göschwitz');
  await schueler[0].locator('#eh-v').fill('8');
  await schueler[0].locator('#eh-p').fill('45');
  await schueler[0].locator('[data-eh-form] [type=submit]').click();
  await expect(schueler[0].locator('.eh-kopf')).toContainText('Gebot abgegeben');
  await schueler[1].locator('#eh-v').fill('0');
  await schueler[1].locator('#eh-p').fill('100');
  await schueler[1].locator('[data-eh-form] [type=submit]').click();
  await expect(lk.locator('.eh-zaehler .eh-preis')).toHaveText('2');
  await lk.locator('[data-eh-lk="schliessen"]').click();
  await expect(lk.locator('.eh-ticker')).toContainText('Börsenpreis 2028');
  await expect(lk.locator('[data-eh]')).toContainText('alle 12 Werke');
  for (const s of schueler) {
    await expect(s.locator('.eh-ticker')).toContainText('Börsenpreis 2028');
    await expect(s.locator('.eh-mein')).toContainText('Deine Kosten');
  }
  await expect(schueler[0].locator('.eh-rechnung')).toContainText('verkauft');
  await expect(schueler[1].locator('.eh-rechnung')).toContainText('gekauft');
  // Keine Spitznamen in der Börse
  await expect(lk.locator('[data-eh]')).not.toContainText('Kalle');
  // Nächstes Jahr: Formular wieder offen, dann direkt zur Auswertung
  await lk.locator('[data-eh-lk="weiter"]').click();
  await expect(schueler[1].locator('.eh-jahr')).toHaveText('2029');
  await expect(schueler[1].locator('[data-eh-form]')).toBeVisible();
  await lk.locator('[data-eh-lk="schliessen"]').click();
  await expect(schueler[1].locator('.fb.amb')).toContainText('kein Gebot abgegeben');
  await lk.locator('[data-eh-lk="ende"]').click();
  for (const s of [lk, ...schueler]) await expect(s.locator('[data-eh] .headline-s')).toHaveText('Gespart wird dort, wo es am billigsten ist.');
  await expect(schueler[0].locator('.eh-ersparnis')).toContainText('Dein Werk');
  for (const s of schueler) expect(s.errors).toEqual([]);
});
