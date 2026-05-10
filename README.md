# Quotes Listing Application

A sleek quotes browsing interface that fetches and displays inspiring quotes from the FreeAPI Quotes service.

## Overview

This application provides a beautiful, dark-themed gallery to browse quotes from great minds throughout history. Users can navigate through pages of quotes and view author attributions and associated tags.

## API Reference

**Endpoint:** `https://api.freeapi.app/api/v1/public/quotes`


## Features

- **Paginated Quotes Gallery** - Browse through 300 quotes across 30 pages
- **Author Attribution** - Each quote displays its author
- **Tag Display** - Categorization tags shown on each quote card
- **Responsive Design** - Adapts to mobile, tablet, and desktop screens
- **Loading States** - Smooth loading spinner during data fetch
- **Error Handling** - Retry mechanism for failed requests
- **Hover Effects** - Interactive card animations

## Tech Stack

- React 18 (Vite)
- Tailwind CSS
- Vanilla CSS for custom styling

## Project Structure

```
Quotes-Listing/
├── src/
│   ├── App.jsx      # Main component with API fetching & rendering
│   ├── App.css      # Custom styles (Tailwind + custom CSS)
│   └── main.jsx     # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Design Decisions

- **Dark Theme** - Elegant dark gradient background (#1a1a2e to #16213e) with Dracula-inspired accent colors
- **Typography** - Georgia serif font for quotes (classic reading feel), system fonts for UI elements
- **Card Layout** - Semi-transparent cards with subtle borders and hover lift effects
- **Color Palette:**
  - Background: Deep navy gradient
  - Accent: Pink (#ff79c6) for author names
  - Tags: Purple tones (#bd93f9)
  - Text: Off-white (#f8f8f2)
