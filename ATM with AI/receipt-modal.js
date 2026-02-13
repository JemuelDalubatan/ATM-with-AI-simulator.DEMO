// Receipt Modal Functions

// Show receipt modal (replaces downloadReceipt function)
function showReceiptModal() {
    const transactions = accounts[currentAccount].transactions.slice(0, 20);
    const account = accounts[currentAccount];
    
    // Generate receipt content
    let receiptHTML = `
        <div class="receipt-bank-header">
            <h1>🏦 SecureBank ATM</h1>
            <p>Virtual ATM Web Portal</p>
            <p>Digital Banking Simulation</p>
        </div>
        
        <div class="receipt-info">
            <div class="receipt-info-row">
                <span><strong>Account:</strong></span>
                <span>${currentAccount}</span>
            </div>
            <div class="receipt-info-row">
                <span><strong>Name:</strong></span>
                <span>${account.name}</span>
            </div>
            <div class="receipt-info-row">
                <span><strong>Date:</strong></span>
                <span>${new Date().toLocaleString()}</span>
            </div>
            <div class="receipt-info-row border-top border-bottom">
                <span><strong>Current Balance:</strong></span>
                <span><strong>$${account.balance.toFixed(2)}</strong></span>
            </div>
        </div>
        
        <div class="receipt-transactions">
            <h3 style="text-align: center; margin-bottom: 20px;">Recent Transactions</h3>
    `;
    
    if (transactions.length === 0) {
        receiptHTML += `
            <div style="text-align: center; padding: 20px; color: #666;">
                No transactions found
            </div>
        `;
    } else {
        transactions.forEach(t => {
            const date = new Date(t.date);
            const isPositive = t.amount > 0;
            const extraInfo = t.toAccount ? ` to ${t.toAccount}` : (t.fromAccount ? ` from ${t.fromAccount}` : '');
            
            // AI Badge
            let aiBadge = '';
            if (t.anomalyScore !== undefined) {
                if (t.anomalyScore < 30) {
                    aiBadge = '<span style="color: #27ae60; font-size: 0.8rem;">✓ AI Verified</span>';
                } else if (t.anomalyScore < 60) {
                    aiBadge = '<span style="color: #f39c12; font-size: 0.8rem;">⚠ Monitored</span>';
                } else {
                    aiBadge = '<span style="color: #e74c3c; font-size: 0.8rem;">🚨 Flagged</span>';
                }
            }
            
            receiptHTML += `
                <div class="receipt-transaction-item">
                    <div class="receipt-transaction-header">
                        <span class="receipt-transaction-type">${t.type}${extraInfo}</span>
                        <span class="receipt-transaction-amount ${isPositive ? 'positive' : 'negative'}">
                            ${isPositive ? '+' : ''}$${Math.abs(t.amount).toFixed(2)}
                        </span>
                    </div>
                    <div class="receipt-transaction-details">
                        <span>${date.toLocaleString()}</span>
                        <span>Balance: $${t.balance.toFixed(2)}</span>
                    </div>
                    ${aiBadge ? `<div style="margin-top: 5px;">${aiBadge}</div>` : ''}
                </div>
            `;
        });
    }
    
    receiptHTML += `
        </div>
        
        <div class="receipt-info" style="margin-top: 30px;">
            <div class="receipt-info-row border-top">
                <span><strong>Receipt ID:</strong></span>
                <span>RCP-${Date.now()}</span>
            </div>
            <div class="receipt-info-row">
                <span><strong>Generated:</strong></span>
                <span>${new Date().toLocaleString()}</span>
            </div>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #333; font-size: 0.9rem; color: #666;">
            <p><strong>Thank you for using SecureBank Virtual ATM</strong></p>
            <p>AI-Powered Digital Banking • Secure • Reliable</p>
        </div>
    `;
    
    // Show the modal
    document.getElementById('receiptContent').innerHTML = receiptHTML;
    document.getElementById('receiptModalOverlay').classList.add('active');
}

// Override the original downloadReceipt function
function downloadReceipt() {
    showReceiptModal();
}

// Close receipt modal
function closeReceiptModal() {
    document.getElementById('receiptModalOverlay').classList.remove('active');
}

// Print receipt
function printReceipt() {
    window.print();
}

// Download receipt as file
function downloadReceiptFile() {
    const transactions = accounts[currentAccount].transactions.slice(0, 20);
    const account = accounts[currentAccount];
    
    let receipt = `SecureBank ATM Receipt\n`;
    receipt += `=================================\n`;
    receipt += `Account: ${currentAccount}\n`;
    receipt += `Name: ${account.name}\n`;
    receipt += `Date: ${new Date().toLocaleString()}\n`;
    receipt += `Current Balance: $${account.balance.toFixed(2)}\n`;
    receipt += `=================================\n\n`;
    receipt += `Recent Transactions:\n\n`;
    
    transactions.forEach(t => {
        const date = new Date(t.date);
        receipt += `${date.toLocaleString()}\n`;
        receipt += `${t.type}: ${t.amount > 0 ? '+' : ''}$${t.amount.toFixed(2)}\n`;
        receipt += `Balance: $${t.balance.toFixed(2)}\n`;
        receipt += `---------------------------------\n`;
    });
    
    receipt += `\nReceipt ID: RCP-${Date.now()}\n`;
    receipt += `Generated: ${new Date().toLocaleString()}\n\n`;
    receipt += `Thank you for using SecureBank Virtual ATM\n`;
    receipt += `AI-Powered Digital Banking • Secure • Reliable\n`;
    
    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SecureBank_Receipt_${currentAccount}_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Receipt downloaded successfully!', 'success');
    closeReceiptModal();
}