# Product Management System

A responsive React application for managing products with list/grid views, real-time search, and administrative features.

## Features

- **Dual View Modes**: Toggle between a detailed Table view and a visual Card (Grid) view.
- **Real-time Search**: instantly filter products by name with a 500ms debounce for performance.
- **Product Management**:
  - **Add Product**: Create new products with validation (Name, Price, Category, Stock).
  - **Edit Product**: Update existing product details.
  - **In-Memory Storage**: Data persists for the session (mock data used initially).
- **Pagination**: Client-side pagination handling large lists of products.
- **Premium UI**: Modern, clean interface designed with Vanilla CSS variables and responsive layouts.

## Tech Stack

- **Frontend**: React (v19)
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (CSS Variables)
- **Icons**: Lucide React

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── Pagination.jsx
│   ├── ProductCard.jsx
│   ├── ProductForm.jsx
│   ├── ProductTable.jsx
│   └── SearchBar.jsx
├── utils/          # Helper functions and mock data
│   └── mockData.js
├── App.jsx         # Main application logic
└── index.css       # Global styles and variables
```
