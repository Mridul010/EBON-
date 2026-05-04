# EBON - Bill Advisor ⚡

**EBON** (Edakk Bill Okke Nokkanam) is a smart, aesthetic, and fully functional Progressive Web App (PWA) designed to help KSEB (Kerala State Electricity Board) consumers understand, predict, and control their electricity bills instantly. 

The name playfully translates to *"You should check your bills sometimes"* in Malayalam, serving as a friendly reminder to keep track of your electricity usage.

## ✨ Features

- **Instant Bill Calculation:** Enter your current meter reading and instantly see your estimated bill.
- **KSEB Slab-Based Tariff:** Accurate calculations based on the latest KSEB domestic tariff rates for Kerala.
- **Bilingual Support:** Seamlessly switch between English and Malayalam (മലയാളം) for maximum accessibility.
- **Smart Insights & Predictions:** Get actionable tips to stay in lower-priced slabs and predict your future usage.
- **Usage History:** Track your past readings and bills to understand your consumption patterns over time.
- **Detailed Breakdown:** View a "Zomato/Swiggy-style" receipt breakdown of your bill, including fixed charges and energy charges.
- **Offline Capable (PWA):** Install it directly on your phone's home screen. It works offline thanks to Service Workers!

## 🚀 Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **PWA:** `manifest.json` and `sw.js` (Service Worker) for offline caching and installability.
- **Styling:** Custom CSS with modern glassmorphism, responsive design, and CSS variables for theming.
- **Icons:** Inline SVG icons for zero external dependencies and fast loading.

## 🛠️ How to Run Locally

Since this is a client-side only web app, running it locally is incredibly simple.

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd electricity
   ```

2. **Serve the files:**
   You can use any local web server. For example, using Python or Node.js:
   
   *Using Python:*
   ```bash
   python -m http.server 8000
   ```
   
   *Using Node.js (`serve` or `http-server`):*
   ```bash
   npx serve .
   ```

3. **Open in Browser:**
   Navigate to `http://localhost:8000` (or whatever port your server provides).

## 📱 Installing the PWA

1. Open the app in a modern browser (Chrome, Edge, Safari) on your desktop or mobile device.
2. Look for the "Install App" or "Add to Home Screen" prompt.
3. Click it to install EBON natively on your device.

## 💡 About the Tariff Calculation

The app uses the standard KSEB telescopic/non-telescopic slab system. Lower usage (e.g., under 100 units) guarantees the cheapest rate per unit, while higher usage pushes the calculation into more expensive slabs. EBON alerts you when you are close to crossing into a dangerous slab!

---

*Unofficial estimation tool · Not affiliated with KSEB*
