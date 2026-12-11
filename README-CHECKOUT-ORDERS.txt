E-SHOPPER — COMPLETE FRONT-END PACKAGE (CHECKOUT + MY ORDERS)

This folder contains the full front-end project plus the extra pages and updated navigation.
The checkout flow is connected to the original product-details/cart flow.

IMPORTANT FILES
- details.html: original product detail page; selected product/size/quantity is saved in localStorage.
- cart.html: displays the original cart and its Proceed to Checkout link now opens checkout.html.
- checkout.html: collects delivery details, shows the order summary and places a demo order.
- frontend.js: bridges the original cart storage to the front-end demo store, creates an order record,
  clears the cart after successful order placement and redirects to orders.html.
- orders.html: displays the order created at checkout, including items, total, delivery address and status.
- compare.html, offers.html, reviews.html, support.html: additional front-end features.
- extras.css and extras.js: styling and browser-only interactions for the extra feature pages.

HOW TO RUN
1. Extract this ZIP into a folder.
2. Open index.html in a browser (or use VS Code Live Server for smoother local navigation).
3. Open Shop and select a product, then open its details page.
4. Select a size and quantity and click Add to Cart.
5. In cart.html, click Proceed to Checkout.
6. Fill in the delivery information and select a payment demonstration option.
7. Click Place Order.
8. You will be redirected to orders.html. The placed product, quantity, total, delivery address and
   pending status will be displayed there. The cart will be cleared.

FRONT-END-ONLY LIMITATIONS
- Orders, profile data and demo cart state are stored in browser localStorage.
- Data is local to the browser/device and can be removed by clearing site data.
- No real payment is processed; choose Cash on Delivery or the demo payment option.
- No server, database, secure authentication or real order fulfilment is connected.
- The admin page is a UI demonstration, not a protected admin system.
