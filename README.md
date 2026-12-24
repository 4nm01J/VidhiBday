# Happy Birthday Vidhi Tagde 💗 — My Territory

> Ek chhoti si website, ek bade din ke liye.
> **Vidhi Tagde** ke birthday (23 September) par, uske liye — pyaar ke saath, code me likha hua.
> Made by **Anmol Jaisinghani** 👑

---

## 🎂 Yeh kya hai?

Yeh ek interactive birthday surprise page hai jo maine apni girlfriend **Vidhi Tagde** (jise main pyaar se **"my pookie"** aur **"my territory"** kehta hu) ke liye banaya hai.

Simple "Happy Birthday" message kyun bhejna, jab poori website hi bana sakte ho? 😌

## ✨ Features

- 💌 **Surprise gate** — "Tap to Open" bolte hi birthday song bajta hai (browser sound-autoplay block karta hai, isliye ek tap se music guaranteed start hota hai)
- 💻 **Code typing animation** — original "coder's way" wala style: birthday wish code ki form me line-by-line type hoti hai, blinking cursor ke saath
- 💗 **Sparkle heart** — hazaron chhote sparks se bana hua pulsing heart (canvas animation)
- ⏳ **Countdown** — agle 23 September tak live countdown; 23 September ko "It's TODAY!" mode
- 🎂 **Blow the candles** — CSS cake ki candles bujha ke wish lock karo, confetti burst milega
- 🎈 **Poppable balloons** — har balloon ke andar ek chhupa hua secret message
- 🎟️ **Territory coupons** — "One Tight Hug", "A Cute Date", "Any One Wish" — valid forever, kabhi bhi redeem karo
- 🌧️ **Hearts rain** aur "Unlimited Love" button — press karo, confetti milega
- 📱 **Mobile optimized** — phone, tablet, laptop sab pe sahi dikhta hai; touch-friendly buttons

## 🚀 Kaise chalaye?

Koi build step nahi hai — seedha static site hai.

```bash
# folder me jao
cd VidhiBday

# simple server chalao
python3 -m http.server 8765
```

Phir browser me kholo: **http://localhost:8765**

Ya apne editor (VS Code) ka **Live Server** extension use karke `index.html` kholo, ya file ko seedha browser me drag kar do.

> 🎵 Note: Song autoplay browser block karta hai, isliye page khulte hi ek gate screen aata hai — "Tap to Open Your Surprise" tap karte hi music play hoga. Bottom-right ♪ button se kabhi bhi pause/play kar sakte ho.

## 🛠️ Customize karna hai?

| Cheez | Kahan badle |
|---|---|
| Naam / date / messages | `index.html` |
| Code typing wali lines | `js/pookie.js` → `LINES` array |
| Countdown date | `js/pookie.js` → `nextBirthday()` (month `8` = September) |
| Birthday song | `song.mp3` ko apni pasand ki file se replace kar do |
| Hero image | `img/cute-birthday.png` naam se apni photo daal do (na ho to `smile.gif` dikhega) |
| Colors / theme | `css/style1.css` |

## 📁 Project structure

```
VidhiBday/
├── index.html        # page structure (gate, hero, code, cake, balloons, coupons)
├── css/
│   └── style1.css    # pura pookie theme — deep plum + pink, mobile media queries
├── js/
│   └── pookie.js     # music, typewriter, heart canvas, confetti, countdown, balloon pop
├── song.mp3          # birthday song (gate tap pe bajta hai)
├── smile.gif         # hero fallback image
└── README.md
```

## 🧰 Tech stack

- **HTML5** — structure
- **CSS3** — theme, animations, responsive layout (koi framework nahi)
- **Vanilla JavaScript** — canvas hearts/confetti, typewriter, countdown, interactions
- **Google Fonts** — Great Vibes (script), Poppins, JetBrains Mono

## 💌 Credits

Made with endless love, only for **Vidhi Tagde** ♡
*My pookie, my favourite person, my whole territory.*

by **Anmol Jaisinghani** · 23 September, always 💗
