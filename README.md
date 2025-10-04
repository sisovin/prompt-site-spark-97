# AI Website Builder

## Project Overview

**AI Website Builder** is a web-based application that empowers users to generate complete HTML, CSS, and JavaScript-based websites using natural language prompts. Built with React and styled using Tailwind CSS, the app features a user-friendly interface with dark mode support, an integrated website generator, a dashboard for managing generated sites, and a preview system.

Users can describe the website they want, generate it, preview the result, copy the code, download it as an HTML file, or delete it from their dashboard.

---

## Objectives

- **Ease of Use:** Provide an intuitive interface for users to generate websites without coding expertise.
- **AI-Powered Generation:** Simulate AI-driven website creation based on user prompts (currently a mock implementation).
- **Responsive Design:** Fully responsive and accessible on all device types.
- **Dark Mode Support:** Toggle between dark and light modes, automatically following system preferences.
- **Website Management:** View, preview, download, copy, or delete generated websites.

---

## Technology Stack

- **Frontend Framework:** React (using hooks for state management)
- **Styling:** Tailwind CSS for modern, responsive UIs
- **Icons:** Lucide React for scalable icons
- **Deployment:** Single-page HTML application using CDN-hosted React and dependencies
- **Browser Compatibility:** Works in all modern browsers

### External Dependencies

- React and ReactDOM (via [cdn.jsdelivr.net](https://cdn.jsdelivr.net/))
- Lucide React for icons
- Tailwind CSS (via CDN)

---

## Key Features

### Website Generator

- Users enter a natural language prompt describing the desired website.
- Simulates AI generation (with a 2-second delay) and produces HTML/CSS code.
- Generated websites include randomized gradient backgrounds and are responsive.

### Preview Panel

- Displays a live preview of the generated site in an iframe.
- Copy HTML code to clipboard or download as an HTML file.

### Dashboard

- Lists all generated websites with thumbnails, titles, and creation dates.
- Preview, download, or delete generated websites.
- Button to start a new website generation.

### Dark Mode

- Detects system dark mode preference on load.
- Manual toggle between dark and light modes.

### Modal Preview

- Full-screen preview of selected websites.
- Options to copy or download HTML code.

---

## Project Structure

- **Main Component:** `App` (React functional component)
  - Manages state for dark mode, active tab, prompt input, generation status, and generated websites
  - Renders the header, navigation tabs, generator panel, preview panel, dashboard, and modal preview

- **State Management:** Uses React hooks (`useState`, `useEffect`)
  - Generated websites stored in an array with: `id`, `title`, `prompt`, `html`, `createdAt`, `thumbnail`

- **Key Functions:**
  - `generateWebsite`: Simulates AI generation with mock HTML/CSS code
  - `copyToClipboard`: Copies generated HTML to clipboard
  - `downloadSite`: Downloads generated HTML as `.html`
  - `deleteSite`: Removes website from dashboard

- **UI Components:**
  - Header (branding, dark mode toggle)
  - Navigation tabs (Generator, Dashboard)
  - Generator panel (prompt textarea, theme/image/template buttons)
  - Dashboard grid (thumbnails, action buttons)
  - Modal (full-screen website preview)

---

## Implementation Details

- **React Component:** Single `App` component using React hooks
- **Dark Mode:** Uses `window.matchMedia` for system preference detection and toggles Tailwind’s dark mode
- **Website Generation:** Simulates AI with a delay and randomized gradients; sites stored in-memory
- **Dashboard:** Grid of cards with thumbnails, snippets, and actions
- **Preview System:** Sandboxed iframe with `srcDoc` for safe HTML rendering
- **Icons & Styling:** Lucide icons and Tailwind CSS for responsive, theme-aware UI

---

## Sample Generated Websites

1. **Photographer Portfolio**
   - Gallery grid, header, footer
   - Purple-to-blue gradient background, responsive design

2. **Tech Startup Landing**
   - Hero section, feature cards, navigation, CTA button
   - Dark theme, gradient text and buttons

---

## Limitations

- **Mock AI Generation:** Uses static HTML template with random colors; no real AI yet
- **No Persistent Storage:** Generated sites are in-memory and lost on page refresh
- **Placeholder Features:** Theme/image/template buttons are non-functional
- **No Editing:** Generated sites cannot be edited in-app

---

## Future Enhancements

- **Real AI Integration:** Connect to backend API for true AI-driven generation
- **Persistent Storage:** Save sites to local storage or database
- **Template System:** Add predefined templates and customization options
- **Code Editor:** Built-in editor for modifying generated HTML/CSS/JS
- **Export Options:** Support exporting to formats like ZIP
- **Advanced Styling:** Let users pick themes, fonts, color schemes

---

## Deployment Instructions

To deploy the application:

1. **Clone the repository:**
   ```sh
   git clone <YOUR_GIT_URL>
   cd <YOUR_PROJECT_NAME>
   ```
2. **Install dependencies:**
   ```sh
   npm i
   ```
3. **Start the development server:**
   ```sh
   npm run dev
   ```

Or, to deploy as a single HTML file, create `index.html` and paste the provided React code for the App component.

---

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for feature requests, bug fixes, or suggestions.

---

## License

This project is licensed under the MIT License.

---

## Links

- [Lovable Project Dashboard](https://lovable.dev/projects/4bd49a72-f8b6-4d8e-b58f-4cae933d64c1)
- [Custom Domain Setup Guide](https://docs.lovable.dev/features/custom-domain#custom-domain)

---

## Contact

For questions or support, please open an issue in this repository.
