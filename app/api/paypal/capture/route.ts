import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { ordersController, PayPalCaptureRequest } from '@/lib/paypal';

export async function POST(request: NextRequest) {
  try {
    const body: PayPalCaptureRequest = await request.json();
    const { order_id } = body;

    if (!order_id) {
      return NextResponse.json(
        { success: false, details: 'Order ID is required' },
        { status: 400 }
      );
    }

    // Capture the PayPal order using TypeScript SDK
    const response = await ordersController.captureOrder({
      id: order_id,
      prefer: 'return=representation',
    });
    
    if (!response.result) {
      throw new Error('Failed to capture PayPal order');
    }

    const captureResponse = response.result;
    
    // Initialize Supabase client
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase credentials not configured');
    }
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Extract payment details
    const capture = captureResponse.purchase_units?.[0]?.payments?.captures?.[0];
    const paymentData = {
      id: capture?.id || captureResponse.id || '',
      order_id: order_id,
      status: capture?.status || captureResponse.status || 'UNKNOWN',
      amount: parseFloat(capture?.amount?.value || '0'),
      currency: capture?.amount?.currency_code || 'USD',
      payer_email: captureResponse.payer?.email_address || null,
    };

    // Store payment in Supabase
    const { data, error } = await supabase
      .from('payments')
      .insert([paymentData]);

    if (error) {
      console.error('Supabase insert error:', error);
      throw new Error(`Database insert failed: ${error.message}`);
    }

    console.log('Payment captured and stored:', paymentData);

    return NextResponse.json({
      success: true,
      details: {
        paymentId: paymentData.id,
        orderId: order_id,
        status: paymentData.status,
        amount: paymentData.amount,
        currency: paymentData.currency,
        payerEmail: paymentData.payer_email,
      }
    });

  } catch (error) {
    console.error('PayPal capture error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { 
        success: false, 
        details: `Payment capture failed: ${errorMessage}` 
      },
      { status: 500 }
    );
  }
}