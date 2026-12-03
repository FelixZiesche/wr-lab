// Lernwerkstatt Umweltpolitik: Startseite und Navigation, alle Werkstätten, Fingerprobe, Hemmnis-Test, Hefteintrag,
// Lernraum mit Antwort an die Wand (Lehrerpanel nur bei der Lehrkraft) und das Klassen-Quiz mit allen geschlossenen Aufgaben.
import { test, expect, device } from './helpers.mjs';

const UW = '/umweltpolitik/';
const TITEL = { instrumente: 'Die Werkzeuge der Umweltpolitik', hemmnisse: 'Hemmnisse und Klimageld', wissenscheck: 'Wissenscheck' };

async function beitreten(browser, code, nick) {
  const s = await device(browser, { viewport: { width: 390, height: 844 } });
  await s.goto(`${UW}#raum=${code}`);
  await expect(s.locator('#lr-code')).toHaveValue(code);
  await s.locator('#lr-nick').fill(nick);
  await s.locator('#lr-jgo').click();
  await expect(s.locator('#lr-dialog')).toContainText(`Du bist im Lernraum ${code} als ${nick}`);
  await s.locator('#modal-close').click();
  return s;
}

test('Startseite: Leitfrage, Zahl, Bereiche in der Navigation, Eintrag auf der WR-Lab-Startseite', async ({ page }) => {
  await page.goto(UW);
  await expect(page).toHaveTitle('Lernwerkstatt Umweltpolitik');
  await expect(page.locator('.banner h2')).toContainText('Wie bringt der Staat CO2 einen Preis');
  await expect(page.locator('.banner .credit')).toContainText('engin akyurt');
  await expect(page.locator('.uw-zahl')).toContainText('590 €');
  await expect(page.locator('.dest-cards .dest')).toHaveCount(3);
  for (const [bereich, karte] of [['werkzeuge', 'instrumente'], ['hemmnis', 'hemmnisse'], ['wissen', 'wissenscheck']]) {
    await page.locator(`#rail-items [data-dest="${bereich}"]`).click();
    await expect(page.locator(`#view [data-tool="${karte}"]`)).toBeVisible();
  }
  await page.locator('#rail-items [data-dest="start"]').click();
  await page.locator('[data-uw-tool="wissenscheck"]').click();
  await expect(page.locator('#modal-title')).toHaveText('Wissenscheck');
  await page.goto('/');
  await expect(page.locator('a[href="umweltpolitik/"]').first()).toBeVisible();
});

test('Alle Werkstätten öffnen sich über ihre Adresse', async ({ page }) => {
  for (const [id, titel] of Object.entries(TITEL)) {
    await page.goto('about:blank');
    await page.goto(`${UW}#${id}`);
    await expect(page.locator('#modal-title'), id).toHaveText(titel);
  }
  await expect(page.locator('[data-wc="wissenscheck"] .wc-a')).toHaveCount(17);
});

test('Fingerprobe zuordnen und Hemmnis-Test prüfen', async ({ page }) => {
  await page.goto(`${UW}#instrumente`);
  const zu = page.locator('[data-zuordnen="uw-fingerprobe"]');
  await expect(zu.locator('.zu-karte')).toHaveCount(5);
  await expect(page.locator('[data-luecken="uw-instrumente-lt"]')).toBeVisible();

  await page.goto('about:blank');
  await page.goto(`${UW}#hemmnisse`);
  const t = page.locator('[data-test="uw-hemmnis-test"]');
  for (const [i, r] of [0, 1, 2, 0].entries()) await t.locator(`input[name="t-uw-hemmnis-test-${i}"][value="${r}"]`).check();
  await t.locator('[data-pruefen]').click();
  await expect(t.locator('[data-ergebnis]')).toHaveText('4 von 4 richtig');
  await expect(t.locator('.test-erkl').first()).toBeVisible();
});

test('Lernraum: Antwort an die Wand, Lehrerpanel nur bei der Lehrkraft, Klassen-Quiz mit allen geschlossenen Aufgaben', async ({ page: lk, browser }) => {
  test.setTimeout(120_000);
  await lk.goto(UW);
  await lk.locator('#btn-raum').click();
  await lk.locator('#lr-open').click();
  await expect(lk.locator('.lr-code')).toHaveText(/^[A-Z2-9]{6}$/);
  const code = (await lk.locator('.lr-code').textContent()).trim();
  await lk.locator('#modal-close').click();

  const s = await beitreten(browser, code, 'Kim');
  await s.goto(`${UW}#hemmnisse`);
  const feld = s.locator('[data-schreib="uw-hemmnisse-wand"]');
  await feld.locator('textarea').fill('Ein Zuschuss für eine Wärmepumpe, dann zahlen die Köhlers kaum noch CO2-Preis.');
  await feld.locator('[data-schreib-senden]').click();
  await expect(feld.locator('[data-schreib-status]')).toContainText('Deine Antwort hängt an der Wand');
  await expect(s.locator('.lehrerpanel')).toHaveCount(0);

  await lk.goto(`${UW}#hemmnisse`);
  const panel = lk.locator('#modal-body > .lehrerpanel');
  await panel.locator('summary').click();
  await expect(panel).toContainText('Rufbus');
  const wand = lk.locator('[data-schreib="uw-hemmnisse-wand"] [data-wand]');
  await expect(wand.locator('[data-wand-n]')).toHaveText('1');

  // Klassen-Quiz: „Alle“ spielt die 13 geschlossenen Aufgaben
  await lk.goto(`${UW}#wissenscheck`);
  const kasten = lk.locator('[data-quiz]');
  await expect(kasten).toContainText('Klassen-Quiz');
  await expect(kasten.locator('[data-qz-anzahl] option[value="0"]')).toHaveText('Alle (13)');
  expect(s.errors).toEqual([]);
  await s.context().close();
});
