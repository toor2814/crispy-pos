// ============================================================
//  CRISPY POS — Google Apps Script Backend
//  
//  SETUP KAISE KAREIN:
//  1. Google Sheets kholo → Extensions → Apps Script
//  2. Yeh poora code paste karo
//  3. Deploy → New Deployment → Web App
//  4. Execute as: Me | Who has access: Anyone
//  5. Deploy karo aur URL copy karo
//  6. POS mein Settings → Google Sheets URL mein paste karo
// ============================================================

const SHEET_NAME = "Orders";
const MENU_SHEET = "Menu";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    if (data.action === 'addOrder') {
      return addOrder(data.row);
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: 'Unknown action' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  // Menu fetch ke liye
  if (e.parameter.action === 'getMenu') {
    return getMenu();
  }
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Crispy POS Backend Running!' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function addOrder(row) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  // Sheet nahi hai to banao
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    // Headers lagao
    sheet.appendRow([
      'Order #', 'Date', 'Time', 'Customer', 'Order Type', 'Items', 'Total (Rs.)'
    ]);
    
    // Header styling
    const headerRange = sheet.getRange(1, 1, 1, 7);
    headerRange.setBackground('#E8261A');
    headerRange.setFontColor('#FFFFFF');
    headerRange.setFontWeight('bold');
    
    // Column widths
    sheet.setColumnWidth(1, 80);
    sheet.setColumnWidth(2, 100);
    sheet.setColumnWidth(3, 80);
    sheet.setColumnWidth(4, 120);
    sheet.setColumnWidth(5, 100);
    sheet.setColumnWidth(6, 350);
    sheet.setColumnWidth(7, 100);
    
    sheet.setFrozenRows(1);
  }
  
  sheet.appendRow(row);
  
  // Last row color alternate karo
  const lastRow = sheet.getLastRow();
  if (lastRow % 2 === 0) {
    sheet.getRange(lastRow, 1, 1, 7).setBackground('#FFF9E6');
  }
  
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success', row: lastRow }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getMenu() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(MENU_SHEET);
  
  if (!sheet) {
    // Default menu return karo
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: 'Menu sheet not found' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  const data = sheet.getDataRange().getValues();
  const menu = {};
  
  data.forEach((row, i) => {
    if (i === 0) return; // Skip header
    const [cat, id, name, price, emoji] = row;
    if (!cat || !name) return;
    if (!menu[cat]) menu[cat] = [];
    menu[cat].push({ id, name, price: parseFloat(price) || 0, emoji: emoji || '🍽' });
  });
  
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success', menu }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ============================================================
//  DAILY SUMMARY — manually run ya trigger se
// ============================================================
function getDailySummary() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) return;
  
  const today = new Date().toLocaleDateString('en-PK');
  const data = sheet.getDataRange().getValues();
  
  let totalOrders = 0;
  let totalRevenue = 0;
  
  data.forEach((row, i) => {
    if (i === 0) return;
    if (row[1] === today) {
      totalOrders++;
      totalRevenue += parseFloat(row[6]) || 0;
    }
  });
  
  Logger.log(`📊 Today's Summary (${today})`);
  Logger.log(`Orders: ${totalOrders}`);
  Logger.log(`Revenue: Rs. ${totalRevenue.toLocaleString()}`);
}
