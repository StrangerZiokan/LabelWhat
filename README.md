# LabelWhat - Fashion Brand Website

A modern, responsive website for LabelWhat, a fashion brand focused on customers who are bold and don't associate themselves with the labels that society puts on them.

## Overview

This project is a lightweight front-end website for the LabelWhat fashion brand. It includes:

- Home page with featured collections and brand messaging
- Product search page with filtering and sorting functionality
- Our Story page showcasing the brand's mission and values
- Contact page with a contact form
- FAQ page with categorized questions and answers

## Features

- Responsive design that works on all devices
- Interactive product filtering and sorting
- FAQ accordion with category filtering and search
- Newsletter subscription form
- Contact form with validation
- Mobile-friendly navigation

## Technologies Used

- HTML5
- CSS3 (with CSS variables, Flexbox, and Grid)
- JavaScript (vanilla, no frameworks)
- Font Awesome for icons

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Clone the repository or download the ZIP file
   ```
   git clone https://github.com/yourusername/labelwhat.git
   ```

2. Navigate to the project directory
   ```
   cd labelwhat
   ```

3. Open `index.html` in your web browser
   ```
   open index.html
   ```

## Project Structure

```
labelwhat/
├── index.html              # Home page
├── products.html           # Products page
├── story.html              # Our Story page
├── contact.html            # Contact page
├── faq.html                # FAQ page
├── styles.css              # Main stylesheet
├── script.js               # JavaScript functionality
├── images/                 # Image directory
│   └── README.md           # Image requirements and guidelines
└── README.md               # Project documentation
```

## Images

The website requires several images that should be placed in the `images/` directory. See `images/README.md` for details on the required images and their specifications.

## Customization

### Colors

The website uses CSS variables for colors, which can be easily customized in the `styles.css` file:

```css
:root {
    --primary-color: #ff3e6c;
    --secondary-color: #2d3436;
    --accent-color: #6c5ce7;
    /* other color variables */
}
```

### Fonts

The website uses Google Fonts, which can be changed by updating the font imports in the HTML files and the font variables in the CSS:

```css
:root {
    --heading-font: 'Montserrat', sans-serif;
    --body-font: 'Open Sans', sans-serif;
}
```

## Browser Support

The website is compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add e-commerce functionality with shopping cart
- Implement user accounts and wishlist features
- Add product detail pages
- Integrate with a CMS for easier content management
- Add animations and transitions for a more engaging user experience

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Font Awesome for the icons
- Google Fonts for the typography
- Unsplash/Pexels for placeholder images (if used)
