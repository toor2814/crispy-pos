# CRISPY POS

A browser-based Point of Sale system designed for fast food restaurants. No installation or build process required — open the HTML file in any browser and it works.

## Features

- Menu management via CSV file (edit with any spreadsheet application)
- Order cart with category-based menu browsing
- Thermal receipt printing — customer bill and kitchen slip
- Offline-first architecture using localStorage
- Optional Google Sheets sync via Apps Script webhook
- Shift management with daily order numbering
- Configurable shop settings (name, address, phone, tax rate)

## How to Use

1. Open `index.html` in a web browser
2. The default menu loads automatically
3. Edit `menu.csv` to customise your menu items
4. For Google Sheets integration, deploy `google_apps_script.js` as a web app and paste the URL in Settings

## Tech

Vanilla HTML, CSS, JavaScript — no frameworks. Google Sheets API via Apps Script.
