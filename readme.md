# 🍗 CRISPY POS — Setup Guide

## Files:
- `index.html` — Main POS app (browser mein kholo)
- `menu.csv` — Menu items (Excel/Notepad se edit karo)
- `google_apps_script.js` — Google Sheets backend code

---

## SETUP — 3 Steps

### Step 1: POS Chalao
1. `index.html` aur `menu.csv` ko ek hi folder mein rakho
2. `index.html` browser mein open karo (Chrome recommended)
3. Done! Immediately use kar sakte ho

### Step 2: Menu Edit Karo
`menu.csv` ko Excel ya Notepad mein open karo:
```
category, id, name, price, emoji
Burgers,  B01, Classic Zinger, 350, 🍔
```
- **category**: Tab ka naam (Burgers, Fries, etc.)
- **id**: Unique code (B01, F02, etc.)
- **name**: Item ka naam
- **price**: Rs. mein (numbers only)
- **emoji**: Optional icon

Save karo → Browser refresh karo → Menu update ho jata hai!

### Step 3: Google Sheets Sync (Optional)
1. Google Sheets kholo → Extensions → Apps Script
2. `google_apps_script.js` ka poora code paste karo
3. Deploy → New Deployment → Web App
4. Execute as: **Me** | Who has access: **Anyone**
5. Deploy → URL copy karo
6. POS mein top-right ⚙ Settings → "Google Sheets URL" mein paste karo
7. Save → Ab har order automatically Sheets mein jayega!

---

## PRINTING
- **PLACE ORDER & PRINT** dabao
- Browser ka print dialog khulega
- 2 pages print honge:
  - **Page 1**: Customer Bill (receipt)
  - **Page 2**: Kitchen Slip (staff ke liye)
- Thermal printer pe **80mm** paper set karo

---

## TIPS
- Offline bhi kaam karta hai (local storage use karta hai)
- Internet aane pe pending orders auto-sync ho jaate hain
- Sync badge pe click karke manually bhi sync kar sakte ho
- Settings mein shop name, address, phone change karo
