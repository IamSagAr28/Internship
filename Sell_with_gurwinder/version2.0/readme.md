# Website Specification & Layout Directory: Sell With Gurvinder

This document contains a complete architectural layout specification and image assets guide for the **Sell With Gurvinder** real estate website. All reference details have been decoupled from the previous backend technology stack (Laravel/PHP) to allow for clean rebuilding on any modern stack (e.g., React, Next.js, Vue, or static HTML).

---

## 1. Directory of Image Assets to Copy

To maintain the branding and page sections in your new project, you should extract and copy the following files from the source directories:

### Core Branding & Profile Assets
*   **Location**: `public/assets/images/`
    *   **`logo.png`**: The main corporate brand logo (circular housing emblem with "Sell With Gurvinder" branding).
    *   **`gurvinder.jpg`**: Gurvinder Singh's portrait (used for the Linktree-style bio-link landing page).
    *   **`Person-5.jpeg`**: Professional portrait of Gurvinder Singh used in the main section of the **About Us** page.

### Layout Page Hero Backgrounds
*   **Location**: `public/assets/lovable/`
    *   **`hero-estate.jpg`**: The homepage main full-screen hero banner image (premium estate background).
    *   **`buy.jpg`**: Background image illustrating the "Buy" service block.
    *   **`sell.jpg`**: Background image illustrating the "Sell" service block.
    *   **`rent.jpg`**: Background image illustrating the "Rent" service block.
    *   **`invest.jpg`**: Background image illustrating the "Invest" service block.
    *   **`editorial.jpg`**: Landscape banner image for the editorial statement block on the homepage.
    *   **`prop1.jpg`**, **`prop2.jpg`**, **`prop3.jpg`**: Mock property showcase layouts for fallback cards.
*   **Location**: `public/assets/images/`
    *   **`image_2.jpg`**: Background banner used for the Property Search and Single Property detail pages.
    *   **`swg7.jpg`**: Background banner used for **Contact Us** page.
    *   **`swg6.jpg`**: Background banner used for **Commercial** and **Residential** properties listings.
    *   **`swg3.jpg`**: Background banner used for the public **Blog** page.

### SEO County Pages - Header Banners
*   **Location**: `public/assets/images/`
    *   **`johnson.webp`**: Banner background for Johnson County, Putnam County, and Hancock County landing pages.
    *   **`marion.webp`**: Banner background for Marion County and Hamilton County landing pages.
    *   **`howard.png`**: Banner background for Howard County landing page.
    *   **`swg7.jpg`**: Banner background for Boone County and Hendricks County landing pages.
    *   **`swg6.jpg`**: Banner background for Morgan County landing page.

### Client Testimonials (Avatar Images)
*   **Location**: `public/assets/images/`
    *   **`person-1.jpg`**, **`person-2.jpg`**, **`person-3.jpg`**: Detailed high-resolution customer portraits for client testimonial sliders.
    *   **`female-1.jpg`**, **`female-2.jpg`**: Additional customer profile photos.
    *   **`person_1.jpg`**, **`person_2.jpg`**, **`person_3.jpg`**: Alternative fallback testimonial square avatars.

---

## 2. Complete Layout Specifications

### Core Header (Global Navigation)
*   **Top Bar (Info banner)**:
    *   Left: Direct call links (`Phone: 317-832-6775, 317-209-7775`) and direct email (`Info@sellwithgurvinder.com`).
    *   Right: Static language switcher selector placeholder list: *Haitian Creole | Hindi | Myanmar (Burmese) | Punjabi (Gurmukhi) | Spanish*.
*   **Navigation Bar**:
    *   Left: Housing circular brand logo coupled with textual brand titles (*"Sell With Gurvinder - Indiana Real Estate"*).
    *   Center: Horizontal link items: *Home*, *Buy*, *Sell*, *Properties*, *About*, *Contact*.
    *   Right: Primary action button: *"Get Started →"* routing to the contact form.

### Core Footer (Global Footer)
*   **Main Section (5 Columns)**:
    *   **Col 1**: Small branding logo, tagline (*"Your Trusted Partner in Indiana Real Estate"*), and a link to the About Us page.
    *   **Col 2 (Services Links)**: *Buy, Sell, Rent, Invest*.
    *   **Col 3 (SEO County Targets)**: Nine county links: *Johnson County, Marion County, Howard County, Morgan County, Hendricks County, Putnam County, Hamilton County, Hancock County, Boone County*.
    *   **Col 4 (Tag Cloud)**: Text labels: *apartment, home, vacation, rental, rent, house, place*.
    *   **Col 5 (Engagement & Socials)**:
        *   Newsletter sign-up inline email input with direct arrow button.
        *   Follow Us social buttons: Circular text badges for FB, IG, and TT linking to Gurvinder's official profiles.
*   **Sub-Footer**:
    *   Left: Copyright text highlighting *Li-Mat Soft Solution Pvt. Ltd.*
    *   Right: Privacy policy terms and compliance links.

---

## 3. Public Pages Layout Directory

### A. Homepage
1.  **Hero Wrap**: Background banner `hero-estate.jpg`. Title text: *"Real Estate in Indiana — Your Trusted Partner"*. Bold introduction paragraph with two call-to-actions ("Get Started" and "View Properties").
2.  **Practice / Four Pillars Block**:
    *   Header: Title: *"Four pillars of Indiana real estate"*. Paragraph on customized local county client service.
    *   Four alternate row grids mapping to **Buy**, **Sell**, **Rent**, and **Invest**. Each row contains:
        *   A 7-column width image box (mapping to the respective service page backgrounds).
        *   A 5-column description box detailing services, custom text, and a read-more arrow link.
3.  **Featured Properties Block**: Shows 3 latest property listing items. Clicking these lists triggers an interactive detail query.
4.  **Editorial Team Statement**: Side-by-side block with `editorial.jpg` image on the left, and a block on the right containing a quote from Gurvinder Singh (*"Your perfect property is waiting..."*).
5.  **What We Offer (8-Grid Cards)**: Displaying key client services in an 8-card grid.
6.  **Why Choose Us Accordion**: Left side contains an active larger number slider detailing the currently clicked point. Right side lists the 9 choose-us points. Clicking a point updates the left panel summary text, choose-us number, and title.
7.  **Testimonials Carousel**: Auto-sliding client reviews showing reviews, clients' name, and role.
8.  **FAQs**: Simple accordion questions list (7 FAQ points) highlighting quick answers about land, houses, rentals, and purchasing terms in Indiana.

### B. About Us Page
1.  **Header Hero**: Banner image `swg1.jpg`. Title block: *"About Us"*.
2.  **Introduction Block (Two Columns)**:
    *   Left: Profile image of Gurvinder (`Person-5.jpeg`), sub-headline *"Sell With Gurvinder"*, and bio description text indicating state-wide licensing.
    *   Right: Title *"What we offer"* highlighting four primary categories (Buying, Selling, Renting, Investing).
3.  **Services Cards**: Grid displaying Buy, Sell, Rent, and Invest details with link-buttons routing to respective contact forms.
4.  **Why Choose Me**: Text summary detailing the benefits of working with an independent dedicated broker over big corporate agencies, paired with a right-aligned image (`swg6.jpg`).
5.  **Commitment Summary List**: Lists final checklist items: *tailored strategy, market insights, bank partnerships, stress-free closings*.

### C. Contact Us Page
1.  **Header Hero**: Banner image `swg7.jpg`. Title block: *"Contact Us"*.
2.  **Maps Block (Two Columns)**:
    *   Left: Full-width Google Map iframe embedding Greenwood office location (`929 Shenandoah Way`).
    *   Right: Highlight box *"Lets get started"* with a CTA button routing to property searches.
3.  **Contact Wrapper (Two Columns)**:
    *   Left: **Get in Touch Form**. Fields: Name, Email, Contact phone number, Subject header, Message body, and Submit button.
    *   Right: **Contact Info Sidebar** (`Let's get in touch`). Includes icons and direct text anchors for physical address, office phones, Outlook email inbox, and web domain.

### D. Bio-Link Page (Mobile Portal)
*   Clean, single-column vertical list layout (styled like Linktree) for mobile platforms.
*   Header: Profile picture (`gurvinder.jpg`), full name title (*"Gurvinder Singh"*), subtitle (*"Sell With Gurvinder®"*).
*   Horizontal social link badges: Facebook, Instagram, TikTok.
*   Personal Bio Card: Detailed introductory text block outlining Gurvinder's mission and licensing coverage.
*   Direct Contact Buttons Card: Quick phone call link, email launcher, and a tap-to-open map location button.
*   Social Channels Card: Detailed rows explaining each page destination for Facebook, Instagram, TikTok, and WhatsApp.
*   Website Card: Direct clean button linking back to the homepage.

---

## 4. Counties Landing Pages (Local SEO Layout)

All 9 SEO targets (Johnson, Marion, Howard, Morgan, Hendricks, Putnam, Hamilton, Hancock, Boone) share a uniform layout template structure.

### Layout Flow:
1.  **Header Hero Wrap**: Employs the specific county banner background, overlaying the large breadcrumb title (e.g. *"Land for Sale in Johnson County Indiana"*).
2.  **Introductory Paragraph**: Highlights localized real estate keywords matching that county.
3.  **Four Columns Service Modules**:
    *   **Buy**: Links to purchasing lists.
    *   **Rent**: Details rental apartments in the county.
    *   **Sell**: Explains marketing to sell homes.
    *   **Invest**: Market growth potential details for the county.
4.  **Enhanced Call-to-Action Section**: Uses styled floating shapes and grids overlaying localized summary text and a direct button reading *"Get Started Today"*.
5.  **"What We Offer" Circular Component**: Outer layout structure containing 6 cards arranged surrounding the central text node (*"What We Offer - Sell With Gurvinder"*).
6.  **Why Choose Us Grid**: 6 cards highlighting local expertise and closings.
7.  **County FAQs Accordion**: 6 customized county-level real estate questions.
8.  **County Testimonials Slider**: Carousel showing quotes from localized buyers, sellers, and tenants.

---

## 5. Administrative Control Panels (Functional UI Specs)

The admin platform requires interface screens with clean dashboards, listings, data grids, and input validation.

### A. Authentication Layout
*   **Login Interface**: Centered single-card form with email/password input fields.
*   **Register Interface**: Accounts creation form requesting Name, Email, Contact Phone, City location, Password input, and Password confirmation.

### B. Admin & Manager Dashboards
*   Visual summary layout listing system stats (number of listed properties, recent client enquiries, registered users, active blogs).

### C. Property Management Form
Input screen designed to upload real estate properties with the following interface components:
1.  **Property Title**: Text field.
2.  **Property Category Select**: Dropdown option mapping to categories (e.g. Residential, Commercial).
3.  **Size**: Text field specifying dimensions/square footage.
4.  **Location**: Text field specifying address/county.
5.  **Price**: Numeric input field.
6.  **Pictures Input**: File uploader supporting **multiple image selections**. Prints previews of selected images.
7.  **Description**: Textarea layout.
8.  **Zip Code**: Numeric zip field.
9.  **Availability Status Select**: Dropdown option (`Available`, `Sold`, `Under Contract`).

### D. CRM & Customer Listing (Data Grid)
A detailed customer list dashboard showing customer profiles with columns:
*   *Customer Name, Email, Date of Birth, Client Type, Internal Notes, Physical Address, Category, Associated Account Role, Home Phone, Cell Phone, Business Phone, Business Fax, Representative Names (First, Middle, Last), Representative Cell/Email*.
*   Features inline actions: *Add Customer*, *Delete Customer*, *View Details*, *Edit Customer Information*.

### E. Other Screens
*   **Category Management**: Text input form to register a new category string.
*   **Staff Profiles Grid**: Displays list of staff user profiles, with options to delete or add staff credentials (fields: Name, Email, Contact, City, Password).
*   **Enquiries Inbox**: Data grid listing all inbox notifications. Shows client details, email address, phone, subject line, date, and messages.
*   **Blog Creation Form**: Fields to upload Blog Title, Cover Image, Blog Body Description, Meta Title, Meta Description, Custom URL string, and blog status dropdown.
