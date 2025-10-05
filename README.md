# TradingView Popup Hider

A Chrome extension that automatically removes unwanted popups and dialogs on TradingView.

## Features

- Automatically detects and removes the "ad blocker detected" modal
- Monitors for dynamically loaded popups
- Lightweight and runs only on TradingView

## Installation

### For Development/Testing:

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right corner)
3. Click "Load unpacked"
4. Select the folder containing this extension
5. The extension should now be active on TradingView

### Creating Icons (Optional):

Since icons are referenced in the manifest, you can either:
- Create your own `icon16.png`, `icon48.png`, and `icon128.png` files
- Or remove the `icons` section from `manifest.json` if you don't need them

## How It Works

The extension uses a content script that:
1. Runs on all TradingView pages
2. Searches for and removes specific popup elements
3. Uses a MutationObserver to detect and remove popups that appear after page load
4. Restores normal page scrolling if disabled by popups

## Files

- `manifest.json` - Extension configuration
- `content.js` - Main script that removes unwanted elements
- `README.md` - This file

## Notes

- The extension only runs on `https://www.tradingview.com/*`
- No special permissions required
- Console logs are available for debugging (check browser console with F12)

## Troubleshooting

If the extension doesn't work:
1. Make sure it's enabled in `chrome://extensions/`
2. Reload the TradingView page
3. Check the browser console (F12) for any error messages
4. Try reloading the extension
