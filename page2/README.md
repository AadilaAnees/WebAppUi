# Welcome to Online Pradeshiya Sabha

A responsive web application built from Figma design specifications for the Online Pradeshiya Sabha welcome screen.

## 🎨 Design Source

This implementation is based on the Figma design: [Redesign - Welcome Screen](https://www.figma.com/design/Z6Sb40c0cyxU86MWcpb98X/Redesign?node-id=288-242&t=Hvzu6qI0vJnP0oWh-4)

## 📁 Project Structure

```
├── index.html          # Main HTML structure
├── styles.css          # CSS styles matching Figma design
├── script.js           # JavaScript functionality
├── images/             # Assets from Figma design
│   ├── background-image.png    # Main background image
│   ├── notification-bell.png   # Notification bell icon
│   └── radio-button.png        # Radio button icon
└── README.md           # This documentation
```

## ✨ Features

### Visual Design
- **Exact Figma Implementation**: Pixel-perfect recreation of the Figma design
- **Responsive Layout**: Adapts to different screen sizes while maintaining design integrity
- **Custom Typography**: Uses Poppins font family as specified in design
- **Precise Colors**: All colors match the Figma design specifications:
  - Primary Blue: `#4A68FF`
  - Text Primary: `#0F1121`
  - Text Secondary: `#67697A`
  - Border Color: `#EDEDED`
  - Background: `#FFFFFF`

### Interactive Elements
- **Division Selection**: Click to select Pradeshiya Sabha division
- **Visual Feedback**: Hover states and selection indicators
- **Get Started Button**: Interactive button with loading states
- **Keyboard Navigation**: Full accessibility support with Tab/Enter/Space
- **Notifications**: Toast notifications for user feedback

### Animations & Transitions
- **Smooth Entrance**: Bottom sheet slides up on page load
- **Staggered Content**: Content elements animate in sequence
- **Button Interactions**: Hover and click animations
- **Loading States**: Visual feedback during processing

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation
1. Download all files to a local directory
2. Ensure the `images/` folder contains all required assets
3. Open `index.html` in a web browser

### File Dependencies
- `index.html` → `styles.css`, `script.js`, `images/`
- All image assets must be in the `images/` directory
- Poppins font loaded from Google Fonts

## 🎯 Usage

### Basic Interaction
1. **View Welcome Screen**: The page displays the welcome message and division selection
2. **Select Division**: Click on "Colombo" to select the Pradeshiya Sabha division
3. **Get Started**: Click the "Get Started" button to proceed

### Features
- **Division Selection**: Toggle selection by clicking on the division option
- **Visual Feedback**: Selected state is indicated by background color change
- **Validation**: System checks if division is selected before proceeding
- **Notifications**: Toast messages provide user feedback

## 🛠 Technical Details

### HTML Structure
- Semantic HTML5 elements
- Accessibility attributes (ARIA labels, tabindex)
- Proper meta tags for responsive design

### CSS Features
- **Flexbox Layout**: Modern CSS layout system
- **Custom Properties**: Maintainable color and spacing system
- **Responsive Design**: Media queries for mobile adaptation
- **Smooth Animations**: CSS transitions and keyframes
- **Hover States**: Interactive feedback for all clickable elements

### JavaScript Functionality
- **Event Handling**: Click, keyboard, and focus events
- **State Management**: Local storage for selection persistence
- **Animations**: Entrance animations and transitions
- **Accessibility**: Keyboard navigation and focus management
- **Notifications**: Dynamic toast notification system

## 📱 Responsive Design

### Desktop (430px+)
- Full design as per Figma specifications
- Centered layout with fixed dimensions
- All interactive elements properly sized

### Mobile Adaptation
- Fluid width for smaller screens
- Maintained aspect ratios for images
- Touch-friendly button sizes
- Optimized text readability

## 🎨 Design Specifications

### Colors
```css
Primary Blue: #4A68FF
Text Primary: #0F1121
Text Secondary: #67697A
Border: #EDEDED
Background: #FFFFFF
```

### Typography
```css
Font Family: 'Poppins', sans-serif
Title: 600 weight, 18px
Description: 400 weight, 12px
Division Text: 700 weight, 14px
Button Text: 600 weight, 14px
```

### Spacing & Layout
- Container: 430px × 932px
- Bottom Sheet: 431px height with 20px border radius
- Button: 335px × 52px with 15px border radius
- Padding: Consistent spacing as per Figma design

## 🔧 Customization

### Adding More Divisions
1. Duplicate the `.division-option` structure in HTML
2. Update JavaScript to handle multiple selections
3. Modify CSS for additional options layout

### Styling Changes
- Modify CSS custom properties for consistent theming
- Update color variables in `styles.css`
- Adjust spacing and typography as needed

### Functionality Extensions
- Add form validation
- Implement navigation to next screens
- Add data persistence
- Integrate with backend APIs

## 📋 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This implementation follows the exact Figma design specifications. When making changes:

1. Maintain design consistency
2. Test across different browsers
3. Ensure accessibility standards
4. Update documentation as needed

## 📄 License

This project is created for demonstration purposes based on the provided Figma design.

---

**Created with**: HTML5, CSS3, Vanilla JavaScript  
**Design Source**: [Figma Design](https://www.figma.com/design/Z6Sb40c0cyxU86MWcpb98X/Redesign?node-id=288-242&t=Hvzu6qI0vJnP0oWh-4)  
**Assets**: Downloaded directly from Figma design