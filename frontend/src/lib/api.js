// const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// async function request(path, options = {}) {
//   const res = await fetch(`${BASE}${path}`, {
//     headers: { "Content-Type": "application/json", ...(options.headers || {}) },
//     ...options,
//   });
//   if (!res.ok) {
//     const text = await res.text();
//     throw new Error(text || `HTTP ${res.status}`);
//   }
//   try {
//     return await res.json();
//   } catch {
//     return null;
//   }
// }

// export const Api = {
 
//   async getFaqs() {
//     try {
//       return await request("/api/faqs");
//     } catch {
//       return []; // fallback handled in FAQPage
//     }
//   },

//   // ✅ Full fallback FAQs
//   getFallbackFaqs() {
//     return {
      // Delivery: [
      //   { q: "Where is my order?", a: "Track your order in the Orders page. If delayed more than 48 hours, contact support." },
      //   { q: "Why is my delivery delayed?", a: "Weather, courier issues, or high order volume may cause delays. We will notify you." },
      //   { q: "How long does delivery usually take?", a: "Standard delivery takes 3–5 business days depending on your location." },
      //   { q: "Can I choose express delivery?", a: "Yes, we offer express delivery at checkout for an extra fee." },
      //   { q: "Do you deliver internationally?", a: "Yes, international delivery is available. Shipping costs depend on your country." },
      //   { q: "What happens if I miss my delivery?", a: "The courier will attempt delivery again or leave your package at the nearest pickup point." },
      //   { q: "Can I change my delivery address after placing an order?", a: "Yes, if your order hasn’t shipped yet. Contact support within 12 hours." },
      //   { q: "Do you offer free delivery?", a: "Yes, free delivery is available on orders above $50." },
      //   { q: "Can I track my order in real-time?", a: "Yes, once your order ships, you’ll receive a tracking link via email or SMS." },
      //   { q: "Do you deliver to P.O. boxes?", a: "Currently, we do not deliver to P.O. boxes." }
      // ],

      // Payment: [
      //   { q: "Which payments do you accept?", a: "We accept Visa, MasterCard, and Cash on Delivery." },
      //   { q: "Is Cash on Delivery available everywhere?", a: "COD is available only in selected regions." },
      //   { q: "Do you store my card details?", a: "No, we use secure gateways and never store card details." },
      //   { q: "Can I pay in installments?", a: "Yes, installment options are available through selected banks." },
      //   { q: "What currency will I be charged in?", a: "Payments are processed in your local currency." },
      //   { q: "Do you provide invoices?", a: "Yes, invoices are emailed to you after payment." },
      //   { q: "Why was my payment declined?", a: "Could be insufficient funds, expired cards, or bank restrictions." },
      //   { q: "Is my payment secure?", a: "Yes, all payments are encrypted and PCI-compliant." },
      //   { q: "Can I get a refund if I cancel?", a: "Yes, refunds are issued within 7–10 business days." },
      //   { q: "Do you charge extra fees?", a: "No, but your bank may apply transaction fees." }
      // ],

      // "How to use web app": [
      //   { q: "How do I create an account?", a: "Click 'Sign Up,' fill in your details, and verify via email." },
      //   { q: "Can I browse products without logging in?", a: "Yes, but you need to log in to place orders or save favorites." },
      //   { q: "How do I reset my password?", a: "Click 'Forgot Password' on the login page and follow the steps." },
      //   { q: "Can I update my profile information?", a: "Yes, go to your account settings to update name, email, or address." },
      //   { q: "How do I view my order history?", a: "Log in and go to 'Orders' in your profile." },
      //   { q: "Can I use the app on mobile?", a: "Yes, the app is optimized for mobile browsers and we also have a mobile app." },
      //   { q: "How do I contact support?", a: "Use the 'Support' tab to submit complaints or live chat with us." },
      //   { q: "Can I add items to a wishlist?", a: "Yes, click the heart icon to save items for later." },
      //   { q: "How do I search for products?", a: "Use the search bar at the top of the app to find T-shirts by size, color, or keyword." },
      //   { q: "Is my data safe on the app?", a: "Yes, we use encryption and secure authentication methods to protect your data." }
      // ],

      // "How to order a tshirt": [
      //   { q: "How do I place an order?", a: "Browse products, choose size & color, and click 'Add to Cart'. Then checkout." },
      //   { q: "Can I order multiple items at once?", a: "Yes, add all items to your cart before checkout." },
      //   { q: "Do I need an account to order?", a: "Yes, an account is required to track your order and delivery." },
      //   { q: "Can I cancel my order after placing it?", a: "Yes, if it hasn’t shipped yet. Go to 'Orders' and cancel." },
      //   { q: "Can I reorder a past purchase?", a: "Yes, view your order history and click 'Reorder'." },
      //   { q: "Do you have size guides?", a: "Yes, each product page includes a size chart." },
      //   { q: "What if the T-shirt I want is out of stock?", a: "You can sign up for restock notifications on the product page." },
      //   { q: "Can I apply a promo code?", a: "Yes, enter the promo code at checkout to apply discounts." },
      //   { q: "How do I check shipping fees before ordering?", a: "Shipping costs are shown at checkout before payment." },
      //   { q: "Can I order without internet banking?", a: "Yes, you can use Cash on Delivery in supported areas." }
      // ],

      // "How to customize the tshirt": [
      //   { q: "Can I customize my T-shirt?", a: "Yes! Go to the Customize page, upload your design, and preview before checkout." },
      //   { q: "What file formats do you support?", a: "We support JPG, PNG, and SVG." },
      //   { q: "Can I add text to my design?", a: "Yes, use the built-in text editor to add custom text." },
      //   { q: "Is there a design preview?", a: "Yes, you can preview your custom T-shirt before ordering." },
      //   { q: "Can I customize both front and back?", a: "Yes, the customization tool allows editing on both sides." },
      //   { q: "What’s the maximum image size?", a: "We recommend images under 10MB for best results." },
      //   { q: "Can I use multiple colors in my design?", a: "Yes, our printer supports full-color designs." },
      //   { q: "Do you charge extra for customization?", a: "Yes, customization fees depend on the complexity of the design." },
      //   { q: "How long does customized delivery take?", a: "Customized orders take 5–7 business days before shipping." },
      //   { q: "Can I edit my design after placing an order?", a: "You can edit only if production hasn’t started. Contact support immediately." }
      // ],
//     };
//   },

  
//   async submitComplaint(payload) {
//     return await request("/api/tickets", {
//       method: "POST",
//       body: JSON.stringify(payload),
//     });
//   },

//   async getUserComplaints(userId) {
//     return await request(`/api/tickets/user/${userId}`);
//   },

//   async getAllComplaints() {
//     return await request("/api/tickets/all");
//   },

//   async updateComplaint(id, payload) {
//     return await request(`/api/tickets/${id}`, {
//       method: "PUT",
//       body: JSON.stringify(payload),
//     });
//   },

//   async deleteComplaint(id) {
//     return await request(`/api/tickets/${id}`, {
//       method: "DELETE",
//     });
//   },

//   async updateTicket(id, payload) {
//   return await request(`/api/tickets/${id}`, {
//     method: "PUT",
//     body: JSON.stringify(payload),
//   });
// },


//   /* =========================
//      Reviews
//   ========================= */
//   async getReviews() {
//     return await request("/api/reviews");
//   },

//   async submitReview(payload) {
//     return await request("/api/reviews", {
//       method: "POST",
//       body: JSON.stringify(payload),
//     });
//   },

//   async updateReview(id, payload) {
//     return await request(`/api/reviews/${id}`, {
//       method: "PUT",
//       body: JSON.stringify(payload),
//     });
//   },

//   async deleteReview(id) {
//     return await request(`/api/reviews/${id}`, {
//       method: "DELETE",
//     });
//   },
// };

// //2


const BASE =
  process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  try {
    return await res.json();
  } catch {
    return null;
  }
}

export const Api = {
  async getFaqs() {
    try {
      return await request("/api/faqs");
    } catch {
      return [];
    }
  },

  getFallbackFaqs() {
    return {
      Delivery: [
        { q: "Where is my order?", a: "Track your order in the Orders page. If delayed more than 48 hours, contact support." },
        { q: "Why is my delivery delayed?", a: "Weather, courier issues, or high order volume may cause delays. We will notify you." },
        { q: "How long does delivery usually take?", a: "Standard delivery takes 3–5 business days depending on your location." },
        { q: "Can I choose express delivery?", a: "Yes, we offer express delivery at checkout for an extra fee." },
        { q: "Do you deliver internationally?", a: "Yes, international delivery is available. Shipping costs depend on your country." },
        { q: "What happens if I miss my delivery?", a: "The courier will attempt delivery again or leave your package at the nearest pickup point." },
        { q: "Can I change my delivery address after placing an order?", a: "Yes, if your order hasn’t shipped yet. Contact support within 12 hours." },
        { q: "Do you offer free delivery?", a: "Yes, free delivery is available on orders above $50." },
        { q: "Can I track my order in real-time?", a: "Yes, once your order ships, you’ll receive a tracking link via email or SMS." },
        { q: "Do you deliver to P.O. boxes?", a: "Currently, we do not deliver to P.O. boxes." }
      ],

      Payment: [
        { q: "Which payments do you accept?", a: "We accept Visa, MasterCard, and Cash on Delivery." },
        { q: "Is Cash on Delivery available everywhere?", a: "COD is available only in selected regions." },
        { q: "Do you store my card details?", a: "No, we use secure gateways and never store card details." },
        { q: "Can I pay in installments?", a: "Yes, installment options are available through selected banks." },
        { q: "What currency will I be charged in?", a: "Payments are processed in your local currency." },
        { q: "Do you provide invoices?", a: "Yes, invoices are emailed to you after payment." },
        { q: "Why was my payment declined?", a: "Could be insufficient funds, expired cards, or bank restrictions." },
        { q: "Is my payment secure?", a: "Yes, all payments are encrypted and PCI-compliant." },
        { q: "Can I get a refund if I cancel?", a: "Yes, refunds are issued within 7–10 business days." },
        { q: "Do you charge extra fees?", a: "No, but your bank may apply transaction fees." }
      ],

      "How to use web app": [
        { q: "How do I create an account?", a: "Click 'Sign Up,' fill in your details, and verify via email." },
        { q: "Can I browse products without logging in?", a: "Yes, but you need to log in to place orders or save favorites." },
        { q: "How do I reset my password?", a: "Click 'Forgot Password' on the login page and follow the steps." },
        { q: "Can I update my profile information?", a: "Yes, go to your account settings to update name, email, or address." },
        { q: "How do I view my order history?", a: "Log in and go to 'Orders' in your profile." },
        { q: "Can I use the app on mobile?", a: "Yes, the app is optimized for mobile browsers and we also have a mobile app." },
        { q: "How do I contact support?", a: "Use the 'Support' tab to submit complaints or live chat with us." },
        { q: "Can I add items to a wishlist?", a: "Yes, click the heart icon to save items for later." },
        { q: "How do I search for products?", a: "Use the search bar at the top of the app to find T-shirts by size, color, or keyword." },
        { q: "Is my data safe on the app?", a: "Yes, we use encryption and secure authentication methods to protect your data." }
      ],

      "How to order a tshirt": [
        { q: "How do I place an order?", a: "Browse products, choose size & color, and click 'Add to Cart'. Then checkout." },
        { q: "Can I order multiple items at once?", a: "Yes, add all items to your cart before checkout." },
        { q: "Do I need an account to order?", a: "Yes, an account is required to track your order and delivery." },
        { q: "Can I cancel my order after placing it?", a: "Yes, if it hasn’t shipped yet. Go to 'Orders' and cancel." },
        { q: "Can I reorder a past purchase?", a: "Yes, view your order history and click 'Reorder'." },
        { q: "Do you have size guides?", a: "Yes, each product page includes a size chart." },
        { q: "What if the T-shirt I want is out of stock?", a: "You can sign up for restock notifications on the product page." },
        { q: "Can I apply a promo code?", a: "Yes, enter the promo code at checkout to apply discounts." },
        { q: "How do I check shipping fees before ordering?", a: "Shipping costs are shown at checkout before payment." },
        { q: "Can I order without internet banking?", a: "Yes, you can use Cash on Delivery in supported areas." }
      ],

      "How to customize the tshirt": [
        { q: "Can I customize my T-shirt?", a: "Yes! Go to the Customize page, upload your design, and preview before checkout." },
        { q: "What file formats do you support?", a: "We support JPG, PNG, and SVG." },
        { q: "Can I add text to my design?", a: "Yes, use the built-in text editor to add custom text." },
        { q: "Is there a design preview?", a: "Yes, you can preview your custom T-shirt before ordering." },
        { q: "Can I customize both front and back?", a: "Yes, the customization tool allows editing on both sides." },
        { q: "What’s the maximum image size?", a: "We recommend images under 10MB for best results." },
        { q: "Can I use multiple colors in my design?", a: "Yes, our printer supports full-color designs." },
        { q: "Do you charge extra for customization?", a: "Yes, customization fees depend on the complexity of the design." },
        { q: "How long does customized delivery take?", a: "Customized orders take 5–7 business days before shipping." },
        { q: "Can I edit my design after placing an order?", a: "You can edit only if production hasn’t started. Contact support immediately." }
      ],
    };
  },

  // ===== Complaints =====
  async submitComplaint(payload) {
    return await request("/api/tickets", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  async getUserComplaints(userId) {
    return await request(`/api/tickets/user/${userId}`);
  },
  async getAllComplaints() {
    return await request("/api/tickets/all");
  },
  async updateComplaint(id, payload) {
    return await request(`/api/tickets/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },
  async deleteComplaint(id) {
    return await request(`/api/tickets/${id}`, {
      method: "DELETE",
    });
  },

  // ===== Reviews =====
  async submitReview(payload) {
    return await request("/api/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  async getReviews() {
    return await request("/api/reviews");
  },
  async updateReview(id, payload) {
    return await request(`/api/reviews/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },
  async deleteReview(id) {
    return await request(`/api/reviews/${id}`, {
      method: "DELETE",
    });
  },

};
