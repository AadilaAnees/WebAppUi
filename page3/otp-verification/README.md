# OTP Verification Pages

This project contains two HTML pages that replicate the Figma designs for an OTP verification flow:

1. **otp-verification.html** - The initial OTP input page
2. **otp-success.html** - The success confirmation page with modal

## Files Structure

```
otp-verification-project/
├── otp-verification.html    # Main OTP verification page
├── otp-success.html         # Success page with verification modal
├── styles.css               # Shared CSS styles for both pages
├── script.js                # JavaScript functionality
└── README.md                # This file
```

## Features

### OTP Verification Page (otp-verification.html)
- **Back button** with arrow icon
- **Title**: "Verify Your Account"
- **Description** with phone number
- **6 OTP input fields** pre-filled with values (9, 2, 1, 4, 1, 0)
- **Countdown timer** starting at 00:21
- **Verify Now button** that redirects to success page

### Success Page (otp-success.html)
- Same layout as verification page but with overlay
- **Bottom sheet modal** with:
  - Success illustration with phone mockup and checkmark
  - "Account Verified! 🎉" title
  - Congratulations message
  - "Login Now" button

## Design Specifications

The pages are built to match the exact Figma designs with:

- **Container**: 430px × 932px (mobile viewport)
- **Fonts**: Poppins (main text) and General Sans (OTP inputs)
- **Colors**:
  - Primary: #4A68FF (blue buttons)
  - Text: #0F1121 (dark)
  - Secondary text: #67697A (gray)
  - Background: #FFFFFF (white)
  - Input background: #F3F3FA (light gray)
  - Success green: #27B73E

## How to Use

1. **Open the first page**: Open `otp-verification.html` in your browser
2. **View the OTP form**: The form shows pre-filled OTP values as per the design
3. **Click "Verify Now"**: This will redirect to the success page
4. **Success modal**: The success page automatically shows the verification success modal

## JavaScript Features

- **Timer countdown**: Starts at 21 seconds and counts down
- **OTP input handling**: Supports keyboard navigation and paste functionality
- **Page navigation**: Connects the verification flow between pages
- **Responsive design**: Adapts to different screen sizes
- **Loading states**: Shows verification progress
- **Modal animations**: Smooth slide-up animation for success modal

## Customization

You can easily customize:

- **Phone number**: Edit in the description text
- **OTP values**: Change the pre-filled values in the input fields
- **Timer duration**: Modify `timeLeft` variable in script.js
- **Colors**: Update CSS custom properties
- **Navigation**: Modify the redirect URLs in JavaScript functions

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design
- CSS Grid and Flexbox support required

## Development Notes

- The OTP inputs are set to `readonly` to match the Figma design showing pre-filled values
- Remove `readonly` attribute if you want interactive OTP input
- The success modal uses CSS positioning and animations for smooth presentation
- Timer functionality includes pause/resume on page visibility changes

## Integration

To integrate with a real backend:

1. Remove `readonly` from OTP inputs
2. Replace the mock verification in `verifyOTP()` with actual API calls
3. Add proper error handling for failed verifications
4. Implement real navigation in `goBack()` and `loginNow()` functions
5. Add form validation and security measures

Enjoy your pixel-perfect OTP verification flow! 🎉
