// Lernwerkstatt Konjunktur: Startseite und Navigation, alle Werkstätten, Zuordnen der Phasen, Test zu den drei Wegen,
// Hefteinträge, Lernraum mit Antwort an die Wand (Lehrerpanel nur bei der Lehrkraft) und das Klassen-Quiz mit allen geschlossenen Aufgaben.
import { test, expect, device } from './helpers.mjs';

const KJ = '/konjunktur/';
const TITEL = { zyklus: 'Konjunkturzyklus und Indikatoren', wege: 'Drei Wege der Konjunkturpolitik', wissenscheck: 'Wissenscheck' };

async function beitreten(browser, code, nick) {
  const s = await device(browser, { viewport: { width: 390, height: 844 } });
  await s.goto(`${KJ}#raum=${code}`);
  await expect(s.locator('#lr-code')).toHaveValue(code);
  await s.locator('#lr-nick').fill(nick);
  await s.locator('#lr-jgo').click();
  await expect(s.locator('#lr-dialog')).toContainText(`Du bist im Lernraum ${code} als ${nick}`);
  await s.locator('#modal-close').click();
  return s;
}

test('Startseite: Leitfrage, Zahl, Bereiche in der Navigation, Eintrag auf der WR-Lab-Startseite', async ({ page }) => {
  await page.goto(KJ);
  await expect(page).toHaveTitle('Lernwerkstatt Konjunktur');
  await expect(page.locator('.banner h2')).toContainText('Wie geht es der Wirtschaft');
  await expect(page.locator('.banner .credit')).toContainText('Jacob Meissner');
  await expect(page.locator('.kj-zahl')).toContainText('90,6');
  await expect(page.locator('.dest-cards .dest')).toHaveCount(3);
  for (const [bereich, karte] of [['diagnose', 'zyklus'], ['therapie', 'wege'], ['wissen', 'wissenscheck']]) {
    await page.locator(`#rail-items [data-dest="${bereich}"]`).click();
    await expect(page.locator(`#view [data-tool="${karte}"]`)).toBeVisible();
  }
  await page.locator('#rail-items [data-dest="start"]').click();
  await page.locator('[data-kj-tool="wissenscheck"]').click();
  await expect(page.locator('#modal-title')).toHaveText('Wissenscheck');
  await page.goto('/');
  await expect(page.locator('a[href="konjunktur/"]').first()).toBeVisible();
});

test('Alle Werkstätten öffnen sich über ihre Adresse', async ({ page }) => {
  for (const [id, titel] of Object.entries(TITEL)) {
    await page.goto('about:blank');
    await page.goto(`${KJ}#${id}`);
    await expect(page.locator('#modal-title'), id).toHaveText(titel);
  }
  await expect(page.locator('[data-wc="wissenscheck"] .wc-a')).toHaveCount(20);
});

test('Phasen zuordnen, Hefteintrag ausfüllen und Test zu den drei Wegen prüfen', async ({ page }) => {
  await page.goto(`${KJ}#zyklus`);
  const zu = page.locator('[data-zuordnen="kj-phasen"]');
  await expect(zu.locator('.zu-karte')).toHaveCount(6);
  const lt = page.locator('[data-luecken="kj-zyklus-lt"]');
  const woerter = ['Schwankungen', 'Wachstumstrend', 'Boom', 'Tiefpunkt', 'Arbeitslosigkeit', 'Frühindikatoren', 'Präsenzindikatoren', 'Spätindikatoren'];
  await expect(lt.locator('.lt-luecke')).toHaveCount(woerter.length);
  for (const [i, w] of woerter.entries()) await lt.locator('.lt-luecke').nth(i).fill(w);
  await lt.locator('[data-pruefen]').click();
  await expect(lt.locator('[data-ergebnis]')).toContainText('8 von 8');

  await page.goto('about:blank');
  await page.goto(`${KJ}#wege`);
  await expect(page.locator('[data-luecken="kj-wege-lt"] .lt-luecke')).toHaveCount(8);
  const t = page.locator('[data-test="kj-wege-test"]');
  for (const [i, r] of [0, 1, 2, 0, 1].entries()) await t.locator(`input[name="t-kj-wege-test-${i}"][value="${r}"]`).check();
  await t.locator('[data-pruefen]').click();
  await expect(t.locator('[data-ergebnis]')).toHaveText('5 von 5 richtig');
  await expect(t.locator('.test-erkl').first()).toBeVisible();
});

test('Lernraum: Antwort an die Wand, Lehrerpanel nur bei der Lehrkraft, Klassen-Quiz mit allen geschlossenen Aufgaben', async ({ page: lk, browser }) => {
  test.setTimeout(120_000);
  await lk.goto(KJ);
  await lk.locator('#btn-raum').click();
  await lk.locator('#lr-open').click();
  await expect(lk.locator('.lr-code')).toHaveText(/^[A-Z2-9]{6}$/);
  const code = (await lk.locator('.lr-code').textContent()).trim();
  await lk.locator('#modal-close').click();

  const s = await beitreten(browser, code, 'Kim');
  await s.goto(`${KJ}#zyklus`);
  const feld = s.locator('[data-schreib="kj-zyklus-wand"]');
  await feld.locator('textarea').fill('Das ifo-Geschäftsklima ist ein Frühindikator, die Arbeitslosenquote ein Spätindikator.');
  await feld.locator('[data-schreib-senden]').click();
  await expect(feld.locator('[data-schreib-status]')).toContainText('Deine Antwort hängt an der Wand');
  await expect(s.locator('.lehrerpanel')).toHaveCount(0);

  await lk.goto(`${KJ}#zyklus`);
  const panel = lk.locator('#modal-body > .lehrerpanel');
  await panel.locator('summary').click();
  await expect(panel).toContainText('Eiscafé Apolda = Aufschwung');
  const wand = lk.locator('[data-schreib="kj-zyklus-wand"] [data-wand]');
  await expect(wand.locator('[data-wand-n]')).toHaveText('1');

  // Klassen-Quiz: „Alle“ spielt die 15 geschlossenen Aufgaben
  await lk.goto(`${KJ}#wissenscheck`);
  const kasten = lk.locator('[data-quiz]');
  await expect(kasten).toContainText('Klassen-Quiz');
  await expect(kasten.locator('[data-qz-anzahl] option[value="0"]')).toHaveText('Alle (15)');
  expect(s.errors).toEqual([]);
  await s.context().close();
});
