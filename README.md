# 🔐 SecureAuth - Login & Signup UI

A professional authentication application with login and signup pages built with HTML5, CSS3, and vanilla JavaScript.

---

## ✨ Features

**Login Page:**

- Email and password validation
- Remember me functionality
- Password visibility toggle

**Signup Page:**

- Name, email, phone, password validation
- Password strength meter
- Terms agreement checkbox
- Newsletter subscription option

**General:**

- Real-time form validation with error messages
- Responsive design (mobile, tablet, desktop)
- Beautiful night-sky background with twinkling stars
- Dark blue form container with professional styling
- Smooth animations and transitions
- localStorage for data persistence

---

## 🛠 Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling, animations, responsive design
- **JavaScript (Vanilla)** - Form validation, DOM manipulation

---

## 📁 Project Structure

```
Auth-App/
├── index.html          # Login page
├── signup.html         # Signup page
├── css/
│   └── styles.css      # All styling
├── js/
│   └── validation.js   # Form validation logic
├── README.md           # This file
└── QUICKSTART.md       # Quick start guide
```

---

## 🚀 How to Run

1. **Open in Browser:** Double-click `index.html` (or right-click → Open with Browser)
2. **Using VS Code Live Server:**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

That's it! The app runs completely in your browser.

---

## ✅ Validation Rules

**Email:** Valid format, required
**Password:** 8+ chars, uppercase, lowercase, number, special character (@$!%\*?&)
**Name:** 2+ chars, letters/spaces/hyphens only
**Phone:** Optional, 7+ chars with digits/spaces/hyphens/+
**Confirm Password:** Must match password field
**Terms:** Required checkbox

---

## 🎯 Usage Examples

### Test Login

```
Email: john.doe@example.com
Password: Any value (no strict validation on login)
```

### Test Signup (Valid)

```
Name: John Doe
Email: john.doe@example.com
Phone: +1-555-123-4567 (optional)
Password: MySecure@Pass123
Confirm: MySecure@Pass123
Terms: ✓ Checked
```

### Test Signup (Invalid Password)

---

## 📝 Code Quality

- Well-commented code throughout
- Clean, modular architecture
- Reusable validation functions
- Professional project organization
- Semantic HTML structure

---

## 🔐 Important Notes

- **Demo Only:** User data stored in browser localStorage
- **Client-side Validation:** No server integration
- **No Data Transmission:** Passwords not sent anywhere
- **For Production:** Add server-side validation, HTTPS, backend authentication

---

## 📧 Browser Storage

After signup/login, view stored data:

1. Press F12 (Developer Tools)
2. Go to Application → LocalStorage
3. View `users` and `rememberedEmail` keys

---

**Created:** 2026 | **Version:** 1.0
