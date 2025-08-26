import Stripe from 'stripe';

export class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe('YOUR_STRIPE_SECRET_KEY', { apiVersion: '2020-08-27' });
  }

  async createCustomer(email: string): Promise<Stripe.Customer> {
    try {
      return await this.stripe.customers.create({ email });
    } catch (error) {
      console.error('Error creating customer:', error);
      throw new Error('Failed to create customer');
    }
  }

  async createSubscription(customerId: string, priceId: string): Promise<Stripe.Subscription> {
    try {
      return await this.stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
      });
    } catch (error) {
      console.error('Error creating subscription:', error);
      throw new Error('Failed to create subscription');
    }
  }

  async handleWebhook(req: any, res: any): Promise<void> {
    const event = req.body;
    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded':
        console.log('PaymentIntent was successful!');
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }
    res.send();
  }
}
