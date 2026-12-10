import { expect, test } from '@playwright/test';

async function readBarValues(page) {
  const bars = page.locator('[data-testid^="array-bar-"]');
  const count = await bars.count();
  const values = [];
  for (let i = 0; i < count; i += 1) {
    const attr = await bars.nth(i).getAttribute('data-bar-value');
    values.push(Number(attr));
  }
  return values;
}

test.describe('AlgoMotion v0.1.0 End-to-End Verification', () => {
  test('loads application cleanly with approved layout, honest navigation, and zero console errors', async ({
    page,
  }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.goto('/');

    await expect(page.getByRole('heading', { name: /Sorting Laboratory/i })).toBeVisible();
    await expect(
      page.getByText('Visualize, understand and learn sorting algorithms with step-by-step animations.')
    ).toBeVisible();

    // Default showcase has 16 bars matching approved UI reference
    const initialValues = await readBarValues(page);
    expect(initialValues).toHaveLength(16);

    // Coming Soon modules must be disabled and honest
    for (const disabledId of ['nav-search', 'nav-pathfinding', 'nav-datastructures', 'nav-practice']) {
      await expect(page.getByTestId(disabledId)).toBeDisabled();
    }

    // Navigate across functional Home, Learn, About, and back to Sorting Lab
    await page.getByTestId('nav-home').click();
    await expect(page.getByTestId('home-view')).toBeVisible();

    await page.getByTestId('nav-learn').click();
    await expect(page.getByTestId('learn-view')).toBeVisible();
    await expect(page.getByTestId('learn-card-bubble')).toBeVisible();
    await expect(page.getByTestId('learn-card-selection')).toBeVisible();
    await expect(page.getByTestId('learn-card-insertion')).toBeVisible();

    await page.getByTestId('nav-about').click();
    await expect(page.getByTestId('about-view')).toBeVisible();

    await page.getByTestId('nav-sorting').click();
    await expect(page.getByRole('heading', { name: /Sorting Laboratory/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('executes Bubble Sort, Selection Sort, and Insertion Sort accurately to completion', async ({
    page,
  }) => {
    await page.goto('/');

    // Load a compact custom array with negative & duplicate values so automated playback completes rapidly
    await page.getByTestId('custom-input-btn').click();
    await page.getByTestId('custom-array-input').fill('35, -10, 20, 12, 20');
    await page.getByTestId('apply-custom-array-btn').click();

    // Set maximum speed (3x) using keyboard accessibility on range input
    const speedSlider = page.getByTestId('speed-slider');
    await speedSlider.focus();
    await page.keyboard.press('End');
    await expect(page.getByTestId('speed-value')).toHaveText('3x');

    const expectedSorted = [-10, 12, 20, 20, 35];

    for (const algoId of ['bubble', 'selection', 'insertion']) {
      await page.getByTestId(`algo-tab-${algoId}`).click();
      await expect(page.getByTestId('step-progress-percent')).toHaveText('0%');

      await page.getByTestId('play-pause-btn').click();

      await expect(page.getByTestId('step-progress-percent')).toHaveText('100%', {
        timeout: 15000,
      });

      const finalValues = await readBarValues(page);
      expect(finalValues).toEqual(expectedSorted);
      await expect(page.getByTestId('play-pause-btn')).toHaveText(/Play/i);
    }
  });

  test('verifies custom input validation, random array generation, playback controls, complexity, and pseudocode highlighting', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Custom Input validation and valid submission
    await page.getByTestId('custom-input-btn').click();
    await page.getByTestId('custom-array-input').fill('15, 22.5, 40');
    await page.getByTestId('apply-custom-array-btn').click();
    await expect(page.getByTestId('custom-array-error')).toContainText('Decimal value');

    await page.getByTestId('custom-array-input').fill('40, 15, 25');
    await page.getByTestId('apply-custom-array-btn').click();
    expect(await readBarValues(page)).toEqual([40, 15, 25]);

    // 2. Step Forward, Pseudocode synchronization, Step Back, Play/Pause, Reset
    await expect(page.getByTestId('pseudocode-line-1')).toHaveAttribute('data-active', 'true');

    await page.getByTestId('step-forward-btn').click();
    await expect(page.getByTestId('comparison-count')).toHaveText('1');
    await expect(page.getByTestId('pseudocode-line-4')).toHaveAttribute('data-active', 'true');

    await page.getByTestId('step-forward-btn').click();
    await expect(page.getByTestId('swap-count')).toHaveText('1');
    await expect(page.getByTestId('pseudocode-line-5')).toHaveAttribute('data-active', 'true');
    expect(await readBarValues(page)).toEqual([15, 40, 25]);

    await page.getByTestId('step-back-btn').click();
    await expect(page.getByTestId('swap-count')).toHaveText('0');
    await expect(page.getByTestId('pseudocode-line-4')).toHaveAttribute('data-active', 'true');
    expect(await readBarValues(page)).toEqual([40, 15, 25]);

    // Play then Pause
    await page.getByTestId('play-pause-btn').click();
    await expect(page.getByTestId('play-pause-btn')).toHaveText(/Pause/i);
    await page.getByTestId('play-pause-btn').click();
    await expect(page.getByTestId('play-pause-btn')).toHaveText(/Play/i);

    // Reset restores initial array and 0 counters
    await page.getByTestId('reset-btn').click();
    await expect(page.getByTestId('comparison-count')).toHaveText('0');
    await expect(page.getByTestId('swap-count')).toHaveText('0');
    expect(await readBarValues(page)).toEqual([40, 15, 25]);

    // 3. Complexity updates per algorithm
    await expect(page.getByTestId('best-case-complexity')).toHaveText('O(n)');
    await expect(page.getByTestId('space-complexity')).toHaveText('O(1)');

    await page.getByTestId('algo-tab-selection').click();
    await expect(page.getByTestId('best-case-complexity')).toHaveText('O(n²)');
    await expect(page.getByTestId('pseudocode-heading')).toContainText('Selection Sort');

    await page.getByTestId('algo-tab-insertion').click();
    await expect(page.getByTestId('best-case-complexity')).toHaveText('O(n)');
    await expect(page.getByTestId('pseudocode-heading')).toContainText('Insertion Sort');

    // 4. Random array generation and size control via keyboard-accessible range input
    const sizeSlider = page.getByTestId('array-size-slider');
    await sizeSlider.focus();
    await page.keyboard.press('Home'); // min = 5
    for (let k = 0; k < 5; k += 1) {
      await page.keyboard.press('ArrowRight');
    }
    await page.getByTestId('new-array-btn').click();
    const randomValues = await readBarValues(page);
    expect(randomValues).toHaveLength(10);
  });

  test('verifies functional header search and display preferences', async ({ page }) => {
    await page.goto('/');

    const searchInput = page.getByTestId('algorithm-search-input');

    // Unimplemented search shows honest empty state
    await searchInput.fill('QuickSort');
    await expect(page.getByTestId('search-no-results')).toBeVisible();

    // Implemented search navigates to selected algorithm
    await searchInput.fill('Selection');
    await page.getByTestId('search-result-selection').click();
    await expect(page.getByTestId('algo-tab-selection')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('pseudocode-heading')).toContainText('Selection Sort');

    // Display preferences toggle High Contrast and Reduced Motion functionally
    await page.getByTestId('display-prefs-btn').click();
    await page.getByTestId('toggle-high-contrast').click();
    await expect(page.getByTestId('algomotion-root')).toHaveClass(/theme-high-contrast/);

    await page.getByTestId('toggle-reduced-motion').click();
    await expect(page.getByTestId('algomotion-root')).toHaveClass(/motion-reduced/);
  });

  test('maintains responsive usability with zero horizontal overflow across all 7 required viewports', async ({
    page,
  }) => {
    const viewports = [
      { width: 1920, height: 1080 },
      { width: 1600, height: 900 },
      { width: 1366, height: 768 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 320, height: 700 },
    ];

    await page.goto('/');

    for (const vp of viewports) {
      await page.setViewportSize(vp);

      // Bars and playback controls must remain visible and usable
      await expect(page.getByTestId('bar-chart-stage')).toBeVisible();
      await expect(page.getByTestId('play-pause-btn')).toBeVisible();
      await expect(page.getByTestId('pseudocode-panel')).toBeVisible();

      // Page-level horizontal overflow check
      const overflowPx = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflowPx, `Viewport ${vp.width}x${vp.height} overflowed horizontally`).toBeLessThanOrEqual(1);
    }

    // Verify mobile drawer navigation opens and navigates cleanly at 320x700
    await page.getByRole('button', { name: /Open navigation menu/i }).click();
    await page.getByTestId('nav-learn').click();
    await expect(page.getByTestId('learn-view')).toBeVisible();
  });
});
