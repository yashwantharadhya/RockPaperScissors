import { test, expect } from '@playwright/test';
import { RpsPage } from '../pages/Rps';

test('page loads with three choices', async ({ page }) => {
  const rps = new RpsPage(page);
  await rps.open();

  await expect(rps.rock).toBeVisible();
  await expect(rps.paper).toBeVisible();
  await expect(rps.scissors).toBeVisible();
});

test('scores start at 0 and the message asks for a move', async ({ page }) => {
  const rps = new RpsPage(page);
  await rps.open();

  await expect(rps.userScore).toHaveText('0');
  await expect(rps.computerScore).toHaveText('0');
  await expect(rps.message).toContainText('Play your move');
});

test('clicking rock shows a result message', async ({ page }) => {
  const rps = new RpsPage(page);
  await rps.open();
  await rps.rock.click();
  await expect(rps.message).not.toContainText('Play your move');
});
