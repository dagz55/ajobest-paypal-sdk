import { NextRequest, NextResponse } from 'next/server';
import { ordersController, PayPalOrderRequest } from '@/lib/paypal';

export async function POST(request: NextRequest) {
  try {
    const body: PayPalOrderRequest = await request.json();
    const { amount, currency = 'USD', description = 'Special Fertilizers', reference_id } = body;

    if (!amount || parseFloat(amount) <= 0) {
      return NextResponse.json(
        { success: false, error: 'Valid amount is required' },
        { status: 400 }
      );
    }

    // Create order request using PayPal TypeScript SDK
    const orderRequest = {
      intent: 'CAPTURE',
      purchaseUnits: [
        {
          amount: {
            currencyCode: currency,
            value: amount,
          },
          description: description,
          referenceId: reference_id || `FERTILIZER-${Date.now()}`,
        },
      ],
      applicationContext: {
        brandName: 'AJOBEST Fertilizers',
        landingPage: 'NO_PREFERENCE',
        userAction: 'PAY_NOW',
        returnUrl: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'}/pay/success`,
        cancelUrl: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'}/pay/cancel`,
      },
    };

    // Create the order using PayPal SDK
    const response = await ordersController.createOrder({
      body: orderRequest,
    });
    
    if (!response.result || !response.result.id) {
      throw new Error('Failed to create PayPal order');
    }

    console.log('PayPal order created:', {
      orderId: response.result.id,
      status: response.result.status,
      amount: amount,
      currency: currency,
    });

    return NextResponse.json({
      success: true,
      order: {
        id: response.result.id,
        status: response.result.status,
        links: response.result.links || [],
      },
    });

  } catch (error) {
    console.error('PayPal order creation error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { 
        success: false, 
        error: `Failed to create order: ${errorMessage}` 
      },
      { status: 500 }
    );
  }
}