'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

declare global {
  interface Window {
    paypal: any
  }
}

export default function PayWithPaypal() {
  const paypalRef = useRef<HTMLDivElement>(null)
  const paypalButtonRef = useRef<any>(null)
  const isMountedRef = useRef(true)
  const isRenderingRef = useRef(false)
  const [item, setItem] = useState('Sample Product')
  const [amount, setAmount] = useState('10.00')
  const [currency, setCurrency] = useState('USD')
  const [reference, setReference] = useState('REF123')
  const [status, setStatus] = useState('')
  const [isLoaded, setIsLoaded] = useState(false)
  const [isRendering, setIsRendering] = useState(false)

  // Clean up existing PayPal button
  const cleanupPayPalButton = useCallback(() => {
    if (!isMountedRef.current) return
    
    if (paypalButtonRef.current) {
      try {
        paypalButtonRef.current.close()
      } catch (e) {
        // Silently handle PayPal button close errors
      }
      paypalButtonRef.current = null
    }
    
    // Only clear the container if it's safe to do so
    if (paypalRef.current && document.body.contains(paypalRef.current)) {
      try {
        paypalRef.current.innerHTML = ''
      } catch (e) {
        // Silently handle cleanup errors - the component may be unmounting
      }
    }
    
    // Reset rendering state
    isRenderingRef.current = false
  }, [])

  // Load PayPal SDK with real client-id from hosted button
  useEffect(() => {
    // Check if script already exists
    const existingScript = document.querySelector('script[src*="paypal.com/sdk/js"]')
    if (existingScript) {
      setIsLoaded(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://www.paypal.com/sdk/js?client-id=BAAzfKcJdPH3qTzBhyCOAu&currency=USD&intent=capture'
    script.async = true
    script.id = 'paypal-sdk'
    
    script.onload = () => {
      console.log('PayPal SDK loaded successfully')
      setIsLoaded(true)
    }
    
    script.onerror = (error) => {
      console.error('Failed to load PayPal SDK:', error)
      setStatus('Failed to load PayPal SDK. Please check your internet connection.')
    }
    
    document.head.appendChild(script)

    return () => {
      isMountedRef.current = false
      cleanupPayPalButton()
      const scriptToRemove = document.getElementById('paypal-sdk')
      if (scriptToRemove && document.head.contains(scriptToRemove)) {
        document.head.removeChild(scriptToRemove)
      }
    }
  }, [cleanupPayPalButton])

  // Render PayPal Buttons using Server SDK
  useEffect(() => {
    if (!isLoaded || !window.paypal || !paypalRef.current || isRenderingRef.current) {
      return
    }

    isRenderingRef.current = true
    setIsRendering(true)
    
    // Clean up any existing button first
    cleanupPayPalButton()
    
    try {
      // Using PayPal Buttons with server SDK
      const paypalButton = window.paypal.Buttons({
        createOrder: async () => {
          try {
            const response = await fetch('/api/paypal/create-order', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                amount: amount,
                currency: currency,
                description: `${item} - Special Fertilizers`,
                reference_id: reference,
              }),
            });

            const data = await response.json();
            
            if (!data.success) {
              throw new Error(data.error || 'Failed to create order');
            }

            setStatus('Order created successfully');
            return data.order.id;
          } catch (error) {
            console.error('Create order error:', error);
            setStatus('Failed to create order');
            throw error;
          }
        },
        
        onApprove: async (data: any) => {
          try {
            setStatus('Processing payment...');
            
            const response = await fetch('/api/paypal/capture', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                order_id: data.orderID,
              }),
            });

            const result = await response.json();
            
            if (result.success) {
              setStatus(`Payment successful! Payment ID: ${result.details.paymentId}`);
            } else {
              setStatus('Payment failed: ' + result.details);
            }
          } catch (error) {
            console.error('Capture error:', error);
            setStatus('Payment capture failed');
          }
        },
        
        onError: (err: any) => {
          console.error('PayPal button error:', err);
          setStatus('PayPal error occurred');
        },
        
        onCancel: (data: any) => {
          console.log('Payment cancelled:', data);
          setStatus('Payment was cancelled');
        }
      })

      paypalButton.render("#paypal-container-B2UJWY3AG86PU").then(() => {
        if (isMountedRef.current) {
          paypalButtonRef.current = paypalButton
          isRenderingRef.current = false
          setIsRendering(false)
          setStatus('PayPal button ready for Special Fertilizers')
        }
      }).catch((error: any) => {
        if (isMountedRef.current) {
          console.error('PayPal button render error:', error)
          setStatus('Failed to render PayPal button')
          isRenderingRef.current = false
          setIsRendering(false)
        }
      })
    } catch (error) {
      if (isMountedRef.current) {
        console.error('PayPal button creation error:', error)
        setStatus('Failed to create PayPal button')
        isRenderingRef.current = false
        setIsRendering(false)
      }
    }

    return () => {
      cleanupPayPalButton()
    }
  }, [isLoaded, amount, currency, item, reference, cleanupPayPalButton])

  // Main component cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Special Fertilizers - PayPal Checkout
        </h1>
        
        <div className="space-y-4 mb-6">
          <div>
            <label htmlFor="item" className="block text-sm font-medium text-gray-700 mb-1">
              Item Name
            </label>
            <input
              type="text"
              id="item"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
              Amount
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="currency" className="block text-sm font-medium text-gray-700 mb-1">
              Currency
            </label>
            <select
              id="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="CAD">CAD</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="reference" className="block text-sm font-medium text-gray-700 mb-1">
              Reference ID
            </label>
            <input
              type="text"
              id="reference"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="mb-4">
          <div className="bg-gray-100 p-3 rounded-md">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Item:</span> {item}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Amount:</span> {currency} {amount}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Reference:</span> {reference}
            </p>
          </div>
        </div>

        <div ref={paypalRef} id="paypal-container-B2UJWY3AG86PU" className="mb-4 min-h-[50px]">
          {!isLoaded && (
            <div className="flex items-center justify-center p-4 bg-gray-100 rounded-md">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-sm text-gray-600">Loading PayPal...</span>
            </div>
          )}
          {isLoaded && isRendering && (
            <div className="flex items-center justify-center p-4 bg-blue-50 rounded-md">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-sm text-blue-600">Rendering PayPal button...</span>
            </div>
          )}
        </div>

        {status && (
          <div className={`p-3 rounded-md text-sm ${
            status.includes('approved') 
              ? 'bg-green-100 text-green-800' 
              : status.includes('canceled') || status.includes('error') || status.includes('failed')
              ? 'bg-red-100 text-red-800'
              : 'bg-blue-100 text-blue-800'
          }`}>
            {status}
          </div>
        )}
      </div>
    </div>
  )
}