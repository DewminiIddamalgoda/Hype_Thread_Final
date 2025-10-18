import jsPDF from 'jspdf';

export const generateInvoicePDF = (order) => {
  const doc = new jsPDF();
  
  // Company Header
  doc.setFillColor(10, 15, 30); // Dark background
  doc.rect(0, 0, 210, 40, 'F');
  
  // Company Logo/Name
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('T-Shirt Hub', 20, 25);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Custom T-Shirt Branding Solutions', 20, 32);
  
  // Invoice Title
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 150, 25);
  
  // Invoice Details
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Invoice #: ${order.id}`, 150, 32);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 37);
  
  // Customer Information
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Bill To:', 20, 55);
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(order.customerName, 20, 65);
  doc.text(order.customerEmail, 20, 72);
  doc.text(order.customerPhone, 20, 79);
  
  // Shipping Address
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Ship To:', 110, 55);
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(order.shippingAddress.street, 110, 65);
  doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.state}`, 110, 72);
  doc.text(`${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`, 110, 79);
  
  // Order Information
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(`Order ID: ${order.id}`, 20, 95);
  doc.text(`Order Date: ${new Date(order.orderDate).toLocaleDateString()}`, 20, 102);
  doc.text(`Payment Method: ${order.paymentMethod.replace('_', ' ').toUpperCase()}`, 20, 109);
  doc.text(`Status: ${order.status.toUpperCase()}`, 20, 116);
  
  // Items Table Header
  const tableStartY = 130;
  doc.setFillColor(240, 240, 240);
  doc.rect(20, tableStartY, 170, 10, 'F');
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Item', 25, tableStartY + 7);
  doc.text('Size', 80, tableStartY + 7);
  doc.text('Color', 100, tableStartY + 7);
  doc.text('Qty', 125, tableStartY + 7);
  doc.text('Price', 145, tableStartY + 7);
  doc.text('Total', 170, tableStartY + 7);
  
  // Items
  let currentY = tableStartY + 15;
  doc.setFont('helvetica', 'normal');
  
  order.items.forEach((item, index) => {
    // Alternate row background
    if (index % 2 === 0) {
      doc.setFillColor(250, 250, 250);
      doc.rect(20, currentY - 5, 170, 10, 'F');
    }
    
    doc.setTextColor(0, 0, 0);
    doc.text(item.name.substring(0, 25), 25, currentY);
    doc.text(item.size, 80, currentY);
    doc.text(item.color, 100, currentY);
    doc.text(item.quantity.toString(), 125, currentY);
    doc.text(`LKR ${item.price.toLocaleString()}`, 145, currentY);
    doc.text(`LKR ${(item.price * item.quantity).toLocaleString()}`, 170, currentY);
    
    currentY += 10;
    
    // Add customization details if available
    if (item.customization) {
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text(`Customization: ${item.customization}`, 25, currentY);
      currentY += 8;
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
    }
  });
  
  // Summary Section
  const summaryStartY = currentY + 10;
  doc.setDrawColor(200, 200, 200);
  doc.line(20, summaryStartY, 190, summaryStartY);
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  
  // Subtotal
  doc.text('Subtotal:', 130, summaryStartY + 15);
  doc.text(`LKR ${order.subtotal.toLocaleString()}`, 170, summaryStartY + 15);
  
  // Tax
  doc.text('Tax (10%):', 130, summaryStartY + 25);
  doc.text(`LKR ${order.tax.toLocaleString()}`, 170, summaryStartY + 25);
  
  // Shipping
  doc.text('Shipping:', 130, summaryStartY + 35);
  doc.text(`LKR ${order.shipping.toLocaleString()}`, 170, summaryStartY + 35);
  
  // Total
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Total:', 130, summaryStartY + 50);
  doc.text(`LKR ${order.total.toLocaleString()}`, 170, summaryStartY + 50);
  
  // Footer
  const footerY = summaryStartY + 70;
  doc.setDrawColor(200, 200, 200);
  doc.line(20, footerY, 190, footerY);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text('Thank you for your business!', 20, footerY + 15);
  doc.text('For support, contact us at support@tshirthub.com or +94 11 234 5678', 20, footerY + 25);
  
  // Tracking Information
  if (order.trackingNumber) {
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(`Tracking Number: ${order.trackingNumber}`, 20, footerY + 40);
  }
  
  // Expected Delivery
  if (order.expectedDelivery) {
    doc.text(`Expected Delivery: ${new Date(order.expectedDelivery).toLocaleDateString()}`, 20, footerY + 50);
  }
  
  // Generate filename
  const filename = `Invoice_${order.id}_${new Date().toISOString().split('T')[0]}.pdf`;
  
  // Save the PDF
  doc.save(filename);
  
  return filename;
};

export const generateReceiptPDF = (order) => {
  const doc = new jsPDF();
  
  // Simple receipt format
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('PAYMENT RECEIPT', 105, 30, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Receipt #: ${order.id}`, 105, 45, { align: 'center' });
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 105, 55, { align: 'center' });
  
  // Order details
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Order Summary', 20, 80);
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Order ID: ${order.id}`, 20, 95);
  doc.text(`Customer: ${order.customerName}`, 20, 105);
  doc.text(`Email: ${order.customerEmail}`, 20, 115);
  doc.text(`Phone: ${order.customerPhone}`, 20, 125);
  
  // Payment details
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Payment Details', 20, 145);
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Payment Method: ${order.paymentMethod.replace('_', ' ').toUpperCase()}`, 20, 160);
  doc.text(`Amount Paid: LKR ${order.total.toLocaleString()}`, 20, 170);
  doc.text(`Payment Status: CONFIRMED`, 20, 180);
  
  // Items summary
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Items Ordered', 20, 200);
  
  let currentY = 215;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  order.items.forEach((item) => {
    doc.text(`${item.quantity}x ${item.name} (${item.size}, ${item.color})`, 20, currentY);
    doc.text(`LKR ${(item.price * item.quantity).toLocaleString()}`, 150, currentY);
    currentY += 10;
  });
  
  // Total
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(`Total: LKR ${order.total.toLocaleString()}`, 20, currentY + 15);
  
  // Footer
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for your purchase!', 105, currentY + 40, { align: 'center' });
  
  const filename = `Receipt_${order.id}_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(filename);
  
  return filename;
};