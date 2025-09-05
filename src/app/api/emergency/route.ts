import { NextRequest, NextResponse } from 'next/server';

/**
 * Emergency Alert API endpoint
 * In production, this would integrate with SMS services like Twilio
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, contacts, location } = body;

    // Validate required fields
    if (!message || !contacts || !Array.isArray(contacts) || contacts.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields: message, contacts' },
        { status: 400 }
      );
    }

    // In production, integrate with SMS service
    // Example with Twilio:
    /*
    const twilio = require('twilio');
    const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    
    const promises = contacts.map(contact => 
      client.messages.create({
        body: message,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: contact.phone
      })
    );
    
    await Promise.all(promises);
    */

    // For demo purposes, log the alert
    console.log('Emergency Alert:', {
      message,
      contacts: contacts.map((c: any) => ({ name: c.name, phone: c.phone })),
      location,
      timestamp: new Date().toISOString()
    });

    // Simulate successful SMS sending
    return NextResponse.json({
      success: true,
      message: 'Emergency alerts sent successfully',
      sentTo: contacts.length,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Emergency alert error:', error);
    return NextResponse.json(
      { error: 'Failed to send emergency alerts' },
      { status: 500 }
    );
  }
}

/**
 * Get emergency alert status
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const alertId = searchParams.get('id');

  if (!alertId) {
    return NextResponse.json(
      { error: 'Alert ID required' },
      { status: 400 }
    );
  }

  // In production, check alert status from database
  return NextResponse.json({
    id: alertId,
    status: 'delivered',
    timestamp: new Date().toISOString(),
    recipients: []
  });
}

