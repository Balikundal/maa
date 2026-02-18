# MAAC Lead Form - Shortcode System

## 📋 Overview

This is a dynamic form loading system that allows you to add lead capture forms anywhere on your website with a simple shortcode.

## 🚀 Quick Start

### Step 1: Add the Script

Add this line before the closing `</body>` tag on any page where you want to use the form:

```html
<script src="/Pages/load-form.js"></script>
```

### Step 2: Add the Shortcode

Place this div wherever you want the form to appear:

```html
<div class="maac-lead-form"></div>
```

That's it! The form will automatically load with full styling and functionality.

## 📁 File Structure

```
Pages/
├── form-default.html      # Master form template (edit this to update all forms)
├── load-form.js          # Form loader script (handles injection and styling)
└── form-example.html     # Live examples and documentation
```

## ✏️ How to Update the Form

To change the form across the entire website:

1. Open `Pages/form-default.html`
2. Edit the form HTML inside the `<div id="enquiry-form-template">` section
3. Save the file
4. All pages using the shortcode will automatically show the updated form!

## 💡 Usage Examples

### Example 1: Single Form

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h1>Contact Us</h1>
    
    <!-- Form appears here -->
    <div class="maac-lead-form"></div>
    
    <!-- Load the form script -->
    <script src="/Pages/load-form.js"></script>
</body>
</html>
```

### Example 2: Multiple Forms on Same Page

```html
<div class="hero-section">
    <h2>Get Started Today</h2>
    <div class="maac-lead-form"></div>
</div>

<div class="footer-section">
    <h2>Still Have Questions?</h2>
    <div class="maac-lead-form"></div>
</div>

<script src="/Pages/load-form.js"></script>
```

### Example 3: Form in a Wrapper

```html
<div class="form-container" style="max-width: 500px; margin: 0 auto;">
    <h3>Book Your Free Demo</h3>
    <div class="maac-lead-form"></div>
</div>

<script src="/Pages/load-form.js"></script>
```

## 🎨 Customization

### Custom Styling

The form comes with built-in dark theme styling. If you need to override styles:

```html
<style>
    .maac-lead-form .contact-form {
        background: your-color;
        /* Your custom styles */
    }
</style>
```

### Form Fields

Current form includes:

- Name (text input)
- Email (email input)
- Phone (tel input, 10 digits)
- Course Interest (dropdown)
- Nearest Center (dropdown)

To add/remove fields, edit `form-default.html`.

## 🔧 Technical Details

### How It Works

1. `load-form.js` scans the page for elements with class `maac-lead-form`
2. Fetches the form template from `form-default.html`
3. Injects the form HTML into each container
4. Applies CSS styling automatically
5. Sets up form submission handlers

### Form Submission

Currently configured to:

- Validate all required fields
- Show success message
- Reset form after submission
- Log data to console (for testing)

To connect to your backend API, edit the `setupFormHandlers()` function in `load-form.js`.

## ✅ Benefits

1. **Centralized Management**: Update one file, changes reflect everywhere
2. **Consistent Design**: Same look and feel across all pages
3. **Easy Implementation**: Just add one div tag
4. **No Code Duplication**: No need to copy-paste form HTML
5. **Automatic Updates**: All forms update when you modify the template
6. **Built-in Validation**: Form validation handled automatically
7. **Responsive**: Works on all screen sizes

## 📝 Pages Currently Using Forms

To add the form to existing pages, add these two lines:

1. In the HTML body where you want the form:

   ```html
   <div class="maac-lead-form"></div>
   ```

2. Before closing `</body>` tag:

   ```html
   <script src="/Pages/load-form.js"></script>
   ```

## 🐛 Troubleshooting

**Form not appearing?**

- Check if `load-form.js` is included before `</body>`
- Check browser console for errors
- Verify the path to `load-form.js` is correct

**Styling looks wrong?**

- The form includes its own CSS, but page-specific styles might override it
- Check for conflicting CSS rules

**Form submission not working?**

- Check browser console for JavaScript errors
- Verify the `submitLead()` function in the form template

## 📞 Support

For issues or questions, check:

- `form-example.html` for live examples
- Browser console for error messages
- `form-default.html` for the master template

---

**Last Updated**: February 2026
**Version**: 1.0
