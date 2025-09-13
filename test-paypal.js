// Simple test script to check if PayPal page loads
const http = require('http');

const testURL = 'http://localhost:3001/pay';

http.get(testURL, (res) => {
  console.log(`✅ Status: ${res.statusCode}`);
  console.log(`✅ Headers:`, res.headers);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log(`✅ Page loaded successfully`);
    console.log(`✅ Content length: ${data.length} characters`);
    
    // Check for key elements
    const checks = [
      { name: 'Special Fertilizers - PayPal Checkout', exists: data.includes('Special Fertilizers - PayPal Checkout') },
      { name: 'PayPal Container B2UJWY3AG86PU', exists: data.includes('paypal-container-B2UJWY3AG86PU') },
      { name: 'PayPal SDK Script Loading', exists: data.includes('paypal.com/sdk/js') || data.includes('Loading PayPal') },
      { name: 'Currency USD Parameter', exists: data.includes('currency=USD') || data.includes('USD') },
    ];
    
    console.log('\n--- Content Checks ---');
    checks.forEach(check => {
      console.log(`${check.exists ? '✅' : '❌'} ${check.name}`);
    });
  });
}).on('error', (err) => {
  console.error(`❌ Error: ${err.message}`);
});