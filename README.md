# Language Selection Page

A pixel-perfect recreation of the Figma design for a language selection interface.

## Features

- **Exact Design Match**: Recreated from Figma with precise dimensions, colors, and typography
- **Interactive Elements**: Clickable language selection with visual feedback
- **Responsive Design**: Optimized for mobile devices (430px width)
- **Accessibility**: Keyboard navigation and ARIA labels
- **Smooth Animations**: Hover effects and selection feedback

## Files Structure

```
├── index.html          # Main HTML structure
├── styles.css          # CSS styling matching Figma design
├── script.js           # JavaScript for interactivity
├── images/             # Figma assets
│   ├── background.png  # Background image
│   ├── language-icon.png # Language selection icon
│   └── radio-button.png  # Radio button icon
└── README.md           # This file
```

## Design Specifications

- **Container**: 430px × 932px
- **Font**: Poppins (400, 600, 700 weights)
- **Primary Color**: #4A68FF
- **Background**: White (#FFFFFF)
- **Text Colors**: 
  - Primary: #0F1121
  - Secondary: #67697A
  - Button text: #FFFFFF

## Usage

1. Open `index.html` in a web browser
2. Click on the "English" language option to select it
3. Click "Next" to proceed (shows loading state)
4. If no language is selected, a prompt will appear

## Interactive Features

- **Language Selection**: Click to select/deselect
- **Visual Feedback**: Hover effects and selection states
- **Button States**: Loading state when processing
- **Error Handling**: Prompts user to select language if none chosen
- **Keyboard Support**: Tab navigation and Enter/Space activation

## Browser Compatibility

- Modern browsers supporting CSS Grid and Flexbox
- Chrome, Firefox, Safari, Edge
- Mobile browsers

## Development

The page is built with vanilla HTML, CSS, and JavaScript for maximum compatibility and performance. All assets are sourced directly from the Figma design file.
