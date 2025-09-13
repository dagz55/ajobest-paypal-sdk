import { Client, Environment, OrdersController } from '@paypal/paypal-server-sdk';

// PayPal SDK Configuration
const clientId = process.env.PAYPAL_CLIENT_ID;
const clientSecret = process.env.PAYPAL_SECRET;

if (!clientId || !clientSecret) {
  console.warn('PayPal credentials not configured. Please set PAYPAL_CLIENT_ID and PAYPAL_SECRET environment variables.');
}

// Initialize PayPal SDK
const client = new Client({
  environment: process.env.NODE_ENV === 'production' ? Environment.Production : Environment.Sandbox,
  clientCredentialsAuthCredentials: {
    oAuthClientId: clientId || 'BAAzfKcJdPH3qTzBhyCOAu',
    oAuthClientSecret: clientSecret || 'demo_secret',
  },
});

// Initialize controllers
export const ordersController = new OrdersController(client);

// PayPal configuration constants
export const PAYPAL_CONFIG = {
  CURRENCY: 'USD',
  INTENT: 'CAPTURE',
  SANDBOX_URL: 'https://api-m.sandbox.paypal.com',
  PRODUCTION_URL: 'https://api-m.paypal.com',
  CLIENT_ID: clientId,
} as const;

// Types for PayPal API responses
export interface PayPalOrderRequest {
  amount: string;
  currency?: string;
  description?: string;
  reference_id?: string;
}

export interface PayPalOrderResponse {
  id: string;
  status: string;
  links: Array<{
    href: string;
    rel: string;
    method: string;
  }>;
}

export interface PayPalCaptureRequest {
  order_id: string;
}

export interface PayPalCaptureResponse {
  id: string;
  status: string;
  amount: {
    currency_code: string;
    value: string;
  };
  payer: {
    email_address?: string;
    payer_id?: string;
  };
}