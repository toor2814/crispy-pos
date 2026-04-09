# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

CRISPY POS is a browser-based Point of Sale system for fast food restaurants. It's a single-page HTML application with no build process — open `index.html` directly in a browser.

## Architecture

**Single-file SPA** (`index.html`):
- All HTML, CSS, and JavaScript in one file
- Uses Google Fonts (Bebas Neue, Barlow)
- External dependency: SheetJS (xlsx) for Excel file loading via CDN

**Data Flow**:
1. Menu loads from `menu.csv` (user-uploaded) or built-in default menu
2. Orders stored in `localStorage` (offline-first)
3. Optional Google Sheets sync via Apps Script webhook (`google_apps_script.js`)

**Key State** (all persisted in localStorage):
- `menuData` — Menu items by category
- `shift` — Active shift with orders array
- `orderCounter` — Daily order numbering
- `pendingSync` — Orders queued for Sheets sync
- `pos_settings` — Shop config (name, address, phone, tax%, Sheets URL)

## Common Commands

```bash
# No build/test/lint — static HTML file
# Development: open index.html in browser
# Production: serve index.html + menu.csv from any static host
```

## Google Sheets Integration

The `google_apps_script.js` file deploys to Google Apps Script as a Web App:
- `doPost()` — Receives order data, appends to "Orders" sheet
- `doGet()` — Fetches menu from "Menu" sheet (optional)
- `getDailySummary()` — Manual summary function

Deploy steps: Google Sheets → Extensions → Apps Script → Deploy as Web App → "Anyone" access → Paste URL into POS Settings.

## CSV Format

```csv
category,id,name,price,emoji
Burgers,B01,Classic Zinger,350,🍔
```

## Print Output

Thermal printer optimized (80mm):
- Page 1: Customer bill with itemized receipt
- Page 2: Kitchen slip with quantities for staff
