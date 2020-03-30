export default function isPaymentRequired({
  authenticated,
  company,
  subscription,
  paymentMethods,
  sources,
}) {
  if (
    !authenticated ||
    !company ||
    !subscription ||
    !paymentMethods ||
    !sources
  ) {
    return false;
  }

  // if user has recently added a source (maybe a payment method) but
  // payment has not gone through yet
  if (sources.some(src => src.paymentPending)) {
    return false;
  }

  if (subscription.status === 'trialing') {
    return false;
  }

  if (paymentMethods.length || sources.length) {
    return subscription.status !== 'active';
  }

  return true;
}
