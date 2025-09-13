# PayPal TypeScript SDK Implementation

This project now uses the official PayPal TypeScript Server SDK (@paypal/paypal-server-sdk) for secure server-side payment processing.

## Setup Instructions

### 1. Install Dependencies

The PayPal SDK is already included in package.json:
```json
{
  "dependencies": {
    "@paypal/paypal-server-sdk": "^1.1.0"
  }
}
```

### 2. Environment Configuration

Create a `.env.local` file with your PayPal credentials:

```bash
# PayPal Configuration
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_SECRET=your_paypal_client_secret

# Application URLs
NEXT_PUBLIC_BASE_URL=http://localhost:3001

# Environment (development/production)
NODE_ENV=development
```

**Important:** 
- For sandbox testing, use sandbox credentials
- For production, use live credentials and set `NODE_ENV=production`

### 3. Get PayPal Credentials

#### Sandbox (Testing):
1. Go to [PayPal Developer Dashboard](https://developer.paypal.com/)
2. Create a new app or use existing sandbox app
3. Get Client ID and Client Secret from app details

#### Production:
1. Create a live app in PayPal Developer Dashboard
2. Complete business verification
3. Get live Client ID and Client Secret

## Implementation Details

### File Structure

```
lib/
  └── paypal.ts          # PayPal SDK configuration and client setup

app/api/paypal/
  ├── create-order/
  │   └── route.ts       # Order creation endpoint
  └── capture/
      └── route.ts       # Payment capture endpoint

app/pay/
  └── page.tsx           # PayPal checkout UI component
```

### Key Features

1. **Server-Side Security**: All PayPal API calls happen server-side
2. **TypeScript SDK**: Uses official PayPal TypeScript SDK for type safety
3. **Environment Support**: Automatically switches between sandbox/production
4. **Database Integration**: Stores payment records in Supabase
5. **Error Handling**: Comprehensive error handling and logging

### API Endpoints

#### Create Order
- **URL**: `POST /api/paypal/create-order`
- **Body**: 
```json
{
  "amount": "10.00",
  "currency": "USD",
  "description": "Special Fertilizers",
  "reference_id": "REF123"
}
```

#### Capture Payment
- **URL**: `POST /api/paypal/capture`
- **Body**:
```json
{
  "order_id": "paypal_order_id"
}
```

### Frontend Integration

The PayPal checkout page (`/pay`) integrates with the server endpoints:

1. **Create Order**: Calls `/api/paypal/create-order` when PayPal button is clicked
2. **Process Payment**: Uses PayPal JS SDK for user authentication
3. **Capture Payment**: Calls `/api/paypal/capture` after user approval
4. **Database Storage**: Automatically stores payment details in Supabase

## Testing

### 1. Start Development Server
```bash
npm run dev
```

### 2. Test PayPal Page
Visit: http://localhost:3001/pay

### 3. Test API Endpoints
```bash
# Test order creation
curl -X POST http://localhost:3001/api/paypal/create-order \
  -H "Content-Type: application/json" \
  -d '{"amount": "10.00", "currency": "USD"}'

# Test with valid PayPal credentials
```

## Production Deployment

### 1. Environment Variables
Set these in your production environment:
- `PAYPAL_CLIENT_ID` (live credentials)
- `PAYPAL_SECRET` (live credentials)
- `NODE_ENV=production`
- `NEXT_PUBLIC_BASE_URL` (your domain)

### 2. Security Considerations
- Never expose PayPal credentials in client-side code
- Use HTTPS in production
- Validate all webhook payments server-side
- Implement proper error logging and monitoring

## Troubleshooting

### Common Issues

1. **Authentication Failed**
   - Verify `PAYPAL_CLIENT_ID` and `PAYPAL_SECRET` are correct
   - Ensure credentials match the environment (sandbox vs production)

2. **Order Creation Failed**
   - Check request format matches PayPal API requirements
   - Verify amount is valid positive number
   - Ensure currency code is supported

3. **Frontend Button Not Loading**
   - Check PayPal JS SDK loads correctly
   - Verify client ID in frontend matches backend

### Debug Mode

Enable detailed logging by adding to your `.env.local`:
```bash
DEBUG=paypal:*
```

## SDK Documentation

For more details on the PayPal TypeScript SDK:
- [Official Documentation](https://developer.paypal.com/serversdk/typescript/)
- [GitHub Repository](https://github.com/paypal/PayPal-TypeScript-Server-SDK)
- [API Reference](https://developer.paypal.com/docs/api/)

## Migration Notes

This implementation replaces the previous hosted button approach with:
- ✅ Server-side order creation and capture
- ✅ Enhanced security and control
- ✅ Better error handling and logging
- ✅ Type safety with TypeScript
- ✅ Database integration for payment tracking