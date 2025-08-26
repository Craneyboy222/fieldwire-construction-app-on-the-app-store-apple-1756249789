import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2020-08-27'
});

export const createCustomer = async (email) => {
  return await stripe.customers.create({ email });
};

export const createCharge = async (amount, currency, customerId) => {
  return await stripe.charges.create({
    amount,
    currency,
    customer: customerId
  });
};