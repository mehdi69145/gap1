/**
 * Invoice Print/Export Module
 * چاپ و صادرات فاکتورها
 */

import * as api from './api.js';
import * as util from './util.js';

/**
 * تولید HTML فاکتور برای چاپ
 */
export async function generateInvoiceHTML(invoiceId) {
  try {
    const invoice = await api.invoices.getById(invoiceId);
    const customer = await api.customers.getById(invoice.customerId);
    const items = await api.items.getByInvoice(invoiceId);

    const invoiceNumber = util.generateInvoiceNumber(invoiceId);
    const jalaliDate = util.formatDate(invoice.date);
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const discount = invoice.discount || 0;
    const tax = invoice.tax || 0;
    const total = invoice.total || (subtotal - discount + tax);

    const itemsRows = items.map(item => `
      <tr>
        <td class="item-name">${item.description || item.productName || '-'}</td>
        <td class="item-qty">${item.quantity}</td>
        <td class="item-price">${util.formatMoney(item.price)}</td>
        <td class="item-total">${util.formatMoney(item.quantity * item.price)}</td>
      </tr>
    `).join('');

    const html = `
<!DOCTYPE html>
<html dir="rtl" lang="fa">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>فاکتور #${invoiceNumber}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Vazir', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #f5f5f5;
      padding: 20px;
      direction: rtl;
      color: #333;
    }

    .invoice-container {
      background: white;
      max-width: 800px;
      margin: 0 auto;
      padding: 40px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      border-radius: 8px;
    }

    /* Header */
    .invoice-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 40px;
      padding-bottom: 20px;
      border-bottom: 2px solid #0f766e;
    }

    .company-info {
      flex: 1;
    }

    .company-name {
      font-size: 24px;
      font-weight: bold;
      color: #0f766e;
      margin-bottom: 10px;
    }

    .company-details {
      font-size: 12px;
      color: #666;
      line-height: 1.6;
    }

    .invoice-meta {
      text-align: left;
      flex: 1;
    }

    .meta-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 14px;
    }

    .meta-label {
      color: #0f766e;
      font-weight: bold;
    }

    .meta-value {
      color: #333;
    }

    /* Customer Info */
    .customer-section {
      margin-bottom: 30px;
      padding: 15px;
      background: #f9f9f9;
      border-right: 4px solid #0f766e;
      border-radius: 4px;
    }

    .customer-title {
      font-size: 12px;
      color: #0f766e;
      font-weight: bold;
      text-transform: uppercase;
      margin-bottom: 10px;
    }

    .customer-info {
      font-size: 14px;
      line-height: 1.8;
    }

    .customer-name {
      font-weight: bold;
      color: #333;
      font-size: 16px;
    }

    /* Items Table */
    .items-section {
      margin-bottom: 30px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
    }

    thead {
      background: #0f766e;
      color: white;
    }

    th {
      padding: 12px;
      text-align: right;
      font-size: 13px;
      font-weight: bold;
    }

    td {
      padding: 12px;
      border-bottom: 1px solid #e0e0e0;
      font-size: 13px;
    }

    tbody tr:hover {
      background: #f5f5f5;
    }

    .item-name {
      text-align: right;
      font-weight: 500;
    }

    .item-qty {
      text-align: center;
      width: 80px;
    }

    .item-price {
      text-align: left;
      width: 120px;
    }

    .item-total {
      text-align: left;
      width: 120px;
      font-weight: bold;
      color: #0f766e;
    }

    /* Summary */
    .summary-section {
      display: flex;
      justify-content: flex-start;
      gap: 40px;
      margin-bottom: 30px;
    }

    .summary-box {
      flex: 0 0 250px;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      font-size: 14px;
      border-bottom: 1px solid #e0e0e0;
    }

    .summary-label {
      color: #666;
    }

    .summary-value {
      color: #333;
      font-weight: 500;
      text-align: left;
    }

    .summary-row.total {
      border: none;
      padding: 15px 0;
      margin-top: 10px;
      border-top: 2px solid #0f766e;
      font-size: 16px;
      font-weight: bold;
      color: #0f766e;
    }

    .summary-row.total .summary-label {
      color: #0f766e;
    }

    /* Status Badge */
    .status-badge {
      display: inline-block;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
      margin-top: 10px;
    }

    .status-draft {
      background: #e0e0e0;
      color: #666;
    }

    .status-sent {
      background: #e3f2fd;
      color: #1976d2;
    }

    .status-paid {
      background: #e8f5e9;
      color: #388e3c;
    }

    .status-partial {
      background: #fff3e0;
      color: #f57c00;
    }

    /* Notes */
    .notes-section {
      margin-bottom: 30px;
      padding: 15px;
      background: #fafafa;
      border-radius: 4px;
      border-right: 4px solid #0f766e;
    }

    .notes-title {
      font-size: 12px;
      color: #0f766e;
      font-weight: bold;
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    .notes-text {
      font-size: 13px;
      color: #666;
      line-height: 1.6;
      white-space: pre-wrap;
    }

    /* Footer */
    .invoice-footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e0e0e0;
      text-align: center;
      font-size: 12px;
      color: #999;
    }

    /* Print Styles */
    @media print {
      body {
        background: white;
        padding: 0;
      }

      .invoice-container {
        box-shadow: none;
        padding: 0;
      }

      .print-button {
        display: none;
      }

      @page {
        margin: 10mm;
      }
    }

    /* Print Button */
    .print-button {
      display: block;
      margin: 20px auto;
      padding: 10px 30px;
      background: #0f766e;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 14px;
      cursor: pointer;
      font-family: 'Vazir', sans-serif;
    }

    .print-button:hover {
      background: #0d5d57;
    }
  </style>
</head>
<body>
  <div class="invoice-container">
    <!-- Header -->
    <div class="invoice-header">
      <div class="company-info">
        <div class="company-name">فاکتورساز</div>
        <div class="company-details">
          <div>شماره: 09120000000</div>
          <div>ایمیل: info@faktoorsaz.ir</div>
        </div>
      </div>
      <div class="invoice-meta">
        <div class="meta-row">
          <span class="meta-label">شماره فاکتور:</span>
          <span class="meta-value">#${invoiceNumber}</span>
        </div>
        <div class="meta-row">
          <span class="meta-label">تاریخ:</span>
          <span class="meta-value">${jalaliDate}</span>
        </div>
        <div class="meta-row">
          <span class="meta-label">وضعیت:</span>
          <span class="meta-value">
            <span class="status-badge status-${invoice.status}">
              ${getStatusText(invoice.status)}
            </span>
          </span>
        </div>
      </div>
    </div>

    <!-- Customer Info -->
    <div class="customer-section">
      <div class="customer-title">مشتری</div>
      <div class="customer-info">
        <div class="customer-name">${customer.name}</div>
        ${customer.phone ? `<div>📞 ${customer.phone}</div>` : ''}
        ${customer.email ? `<div>✉️ ${customer.email}</div>` : ''}
        ${customer.address ? `<div>📍 ${customer.address}</div>` : ''}
      </div>
    </div>

    <!-- Items Table -->
    <div class="items-section">
      <table>
        <thead>
          <tr>
            <th>شرح کالا / خدمت</th>
            <th>تعداد</th>
            <th>قیمت واحد</th>
            <th>مجموع</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRows}
        </tbody>
      </table>
    </div>

    <!-- Summary -->
    <div class="summary-section">
      <div class="summary-box">
        <div class="summary-row">
          <span class="summary-label">جمع:</span>
          <span class="summary-value">${util.formatMoney(subtotal)}</span>
        </div>
        ${discount > 0 ? `
        <div class="summary-row">
          <span class="summary-label">تخفیف:</span>
          <span class="summary-value">${util.formatMoney(discount)}</span>
        </div>
        ` : ''}
        ${tax > 0 ? `
        <div class="summary-row">
          <span class="summary-label">مالیات / عوارض:</span>
          <span class="summary-value">${util.formatMoney(tax)}</span>
        </div>
        ` : ''}
        <div class="summary-row total">
          <span class="summary-label">مبلغ نهایی:</span>
          <span class="summary-value">${util.formatMoney(total)}</span>
        </div>
      </div>
    </div>

    ${invoice.notes ? `
    <!-- Notes -->
    <div class="notes-section">
      <div class="notes-title">یادداشت</div>
      <div class="notes-text">${invoice.notes}</div>
    </div>
    ` : ''}

    <!-- Footer -->
    <div class="invoice-footer">
      <p>این فاکتور توسط سیستم فاکتورساز تولید شده است</p>
      <p>${new Date().toLocaleDateString('fa-IR')}</p>
    </div>
  </div>

  <button class="print-button" onclick="window.print()">🖨️ چاپ</button>

  <script>
    // خودکار چاپ (اختیاری)
    // window.print();
  </script>
</body>
</html>
    `;

    return html;
  } catch (error) {
    console.error('خطا در تولید فاکتور:', error);
    throw error;
  }
}

/**
 * باز کردن فاکتور در صفحه جدید برای چاپ
 */
export async function printInvoice(invoiceId) {
  try {
    const html = await generateInvoiceHTML(invoiceId);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    if (printWindow) {
      printWindow.addEventListener('load', () => {
        // printWindow.print();
      });
    }
  } catch (error) {
    console.error('خطا:', error);
  }
}

/**
 * دانلود فاکتور به صورت HTML
 */
export async function downloadInvoice(invoiceId) {
  try {
    const invoice = await api.invoices.getById(invoiceId);
    const html = await generateInvoiceHTML(invoiceId);
    const filename = `faktoorsaz-${util.generateInvoiceNumber(invoiceId)}.html`;
    
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('خطا:', error);
  }
}

/**
 * تبدیل وضعیت به متن فارسی
 */
function getStatusText(status) {
  const statusMap = {
    'draft': 'پیش‌نویس',
    'sent': 'ارسال‌شده',
    'paid': 'پرداخت‌شده',
    'partial': 'جزئی'
  };
  return statusMap[status] || status;
}
