# NOVA — Modern Fashion E-Commerce App

NOVA is a modern mobile fashion e-commerce application built with **React Native and Expo**. It provides a clean, minimal shopping experience where users can discover fashion products, explore collections, search for products, manage their wishlist, and place orders.

The application focuses on a premium user interface, smooth navigation, reusable components, and a scalable feature-based architecture.

## App Preview

The following image contains the NOVA application UI designs.

![NOVA App UI](./assets/images/nova_app_design.svg)

## Features

### Shopping Experience
- Browse available fashion products.
- Explore products through dedicated categories.
- Discover trending and featured products.
- Search products by name and description.
- View detailed product information.
- Select available product sizes.

### Wishlist & Cart
- Add products to your wishlist.
- Manage selected products.
- Select product sizes and quantities.

### User Profile
- User authentication and session management.
- View personal profile information.
- Update delivery and contact details.
- Manage saved addresses.
- Securely log out.

### Checkout & Orders
- Manage delivery information.
- Choose payment methods:
  - Credit/Debit Card
  - UPI
  - Cash on Delivery (COD)
- Place orders.
- View order information and status.

### Performance & Architecture
- Server-side product pagination.
- Debounced product search.
- React Query for server-state management and caching.
- Reusable UI components.
- Feature-based project architecture.

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and build platform |
| TypeScript | Type safety |
| Expo Router | File-based navigation |
| NativeWind | Tailwind CSS styling |
| Supabase | Backend, database and authentication |
| PostgreSQL | Relational database |
| TanStack Query | Data fetching and caching |
| React Native Vector Icons | Iconography |

## Project Structure

The project follows a feature-based architecture to keep components, hooks, services, types, and business logic organized.

```text
src/
├── app/
│   └── (tabs)/
│
├── features/
│   ├── auth/
│   ├── categories/
│   ├── checkout/
│   ├── home/
│   ├── orders/
│   ├── products/
│   ├── profile/
│   └── wishlist/
│
├── lib/
│
└── providers/

assets/
└── images/
    └── nova_app_design.svg
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS)
- npm
- Expo development environment
- Android Studio or Xcode (optional)

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Project

```bash
cd nova
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and configure your Supabase credentials.

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_KEY=your_supabase_anon_or_publishable_key
```

Never commit private service-role keys or other secrets to version control.

### 5. Start the Development Server

```bash
npx expo start
```

You can run the application using:

- Android Emulator
- iOS Simulator
- Expo Development Build

## Development

Start building by editing files inside the `src/app` directory.

NOVA uses Expo Router for file-based navigation and a feature-based architecture for organizing application functionality.

For development builds and platform-specific configuration, refer to the [Expo documentation](https://docs.expo.dev/).

## Future Improvements

Potential improvements for future releases include:

- Payment gateway integration.
- Push notifications.
- Advanced product filtering and sorting.
- Order tracking.
- Product reviews and ratings.
- Personalized product recommendations.
- Improved search with additional filters.

## License

This project is currently developed as a personal software project. Licensing and distribution terms can be added when the project is ready for public release.

---

**Built with React Native, Expo, TypeScript, and Supabase.**

*NOVA — Discover your style.*