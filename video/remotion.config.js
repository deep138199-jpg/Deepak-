import fs from 'node:fs';
import { Config } from '@remotion/cli/config';

// Cloud sessions can't download Remotion's own Chrome, so use the
// pre-installed headless shell when it exists. Elsewhere this is skipped
// and Remotion uses its default browser.
const cloudBrowser =
  '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const browser = process.env.REMOTION_BROWSER_EXECUTABLE ?? cloudBrowser;

if (fs.existsSync(browser)) {
  Config.setBrowserExecutable(browser);
}
