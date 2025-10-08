interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress?: string;
  equipmentName: string;
  quantity: number;
  startDate: string;
  endDate: string;
  pickupTime: string;
  rentalDuration: number;
  totalPrice: number;
  status: "pending" | "active" | "completed" | "cancelled";
  orderDate: string;
  ktpPhotoUrl?: string;
  equipmentDetails: Array<{
    alatCampingId: number;
    name: string;
    quantity: number;
    price: number;
    total: number;
  }>;
}

export const printOrderDetails = (selectedOrder: Order) => {
  const printWindow = window.open('', '_blank', 'width=800,height=600');
  if (!printWindow) return;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Diproses';
      case 'active': return 'Sedang Disewa';
      case 'completed': return 'Dikembalikan';
      case 'cancelled': return 'Dibatalkan';
      default: return status;
    }
  };

  const printContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Order Details - ${selectedOrder.id}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 20px;
          color: #333;
          line-height: 1.6;
        }
        .header {
          text-align: center;
          border-bottom: 2px solid #333;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .header h1 {
          margin: 0;
          color: #2563eb;
        }
        .section {
          margin-bottom: 25px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
        }
        .section h2 {
          margin: 0 0 15px 0;
          color: #374151;
          font-size: 18px;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 8px;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        .field {
          margin-bottom: 10px;
        }
        .field-label {
          font-weight: bold;
          color: #6b7280;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .field-value {
          margin-top: 4px;
          font-size: 14px;
        }
        .equipment-item {
          border: 1px solid #d1d5db;
          border-radius: 6px;
          padding: 15px;
          margin-bottom: 10px;
          background: #f9fafb;
        }
        .equipment-header {
          font-weight: bold;
          margin-bottom: 10px;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 5px;
        }
        .equipment-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
          align-items: center;
        }
        .total-price {
          font-size: 18px;
          font-weight: bold;
          color: #1f2937;
          text-align: right;
        }
        .status {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 500;
          text-transform: uppercase;
        }
        .status-pending { background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; }
        .status-active { background: #dbeafe; color: #1e40af; border: 1px solid #3b82f6; }
        .status-completed { background: #d1fae5; color: #065f46; border: 1px solid #10b981; }
        .status-cancelled { background: #fee2e2; color: #991b1b; border: 1px solid #ef4444; }
        @media print {
          body { margin: 0; }
          .section { break-inside: avoid; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Rental Order Details</h1>
        <p>Order ID: ${selectedOrder.id}</p>
        <p>Order Date: ${formatDate(selectedOrder.orderDate)}</p>
      </div>

      <div class="section">
        <h2>Customer Information</h2>
        <div class="grid">
          <div class="field">
            <div class="field-label">Name</div>
            <div class="field-value">${selectedOrder.customerName}</div>
          </div>
          <div class="field">
            <div class="field-label">Email</div>
            <div class="field-value">${selectedOrder.customerEmail}</div>
          </div>
          <div class="field">
            <div class="field-label">Phone</div>
            <div class="field-value">${selectedOrder.customerPhone}</div>
          </div>
          ${selectedOrder.customerAddress ? `
          <div class="field">
            <div class="field-label">Address</div>
            <div class="field-value">${selectedOrder.customerAddress}</div>
          </div>
          ` : ''}
        </div>
      </div>

      <div class="section">
        <h2>Rental Information</h2>
        <div class="grid">
          <div class="field">
            <div class="field-label">Rental Period</div>
            <div class="field-value">${formatDate(selectedOrder.startDate)} - ${formatDate(selectedOrder.endDate)}</div>
          </div>
          <div class="field">
            <div class="field-label">Pickup Time</div>
            <div class="field-value">${formatTime(selectedOrder.pickupTime)}</div>
          </div>
          <div class="field">
            <div class="field-label">Duration</div>
            <div class="field-value">${selectedOrder.rentalDuration} days</div>
          </div>
          <div class="field">
            <div class="field-label">Status</div>
            <div class="field-value">
              <span class="status status-${selectedOrder.status}">${getStatusText(selectedOrder.status)}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="section">
        <h2>Equipment Details</h2>
        <div class="field">
          <div class="field-label">Summary</div>
          <div class="field-value">${selectedOrder.equipmentName} (Total Quantity: ${selectedOrder.quantity})</div>
        </div>
        ${selectedOrder.equipmentDetails.map(item => `
          <div class="equipment-item">
            <div class="equipment-header">${item.name}</div>
            <div class="equipment-grid">
              <div>
                <div class="field-label">Price per day</div>
                <div class="field-value">${formatCurrency(item.price)}</div>
              </div>
              <div>
                <div class="field-label">Quantity</div>
                <div class="field-value">${item.quantity}</div>
              </div>
              <div class="total-price">
                Total: ${formatCurrency(item.total)}
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="section">
        <h2>Payment Information</h2>
        <div class="field">
          <div class="field-label">Total Price</div>
          <div class="field-value total-price">${formatCurrency(selectedOrder.totalPrice)}</div>
        </div>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(printContent);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
};
