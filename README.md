# EventSphere 🌐

**EventSphere** is a full-stack event management platform designed to make discovering, hosting, and managing events seamless. Users can explore upcoming events, register for their favourite events, manage bookings, and host their own events.

## 🚀 Live Demo

**Explore EventSphere:** [EventSphere Live](https://event-sphere-frontend-gamma.vercel.app/)

## 🚧 Project Status

**Currently under active development.**

The frontend is being developed first, followed by backend implementation and integration.

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| Vite | Development environment and build tool |
| Tailwind CSS | Utility-first styling |
| shadcn/ui | Reusable UI components |
| Lucide React | Icon library |
| Redux Toolkit | Global state management |
| Embla Carousel | Interactive event carousels |
| date-fns | Date formatting and manipulation |
| Axios | HTTP requests and API integration |
| React Router | Client-side routing |

### Backend (Planned)

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| JWT | Authentication and authorization |
| REST API | Client-server communication |

## ✨ Features & Roadmap

- [x] Responsive frontend interface
- [x] Event discovery and exploration UI
- [x] Featured events carousel
- [x] Reusable UI components
- [x] Client-side routing
- [x] Event details page
- [ ] User authentication and authorization
- [ ] Create, host, and publish events
- [ ] Event registration and booking management
- [ ] User dashboard and booking history
- [ ] Backend API integration
- [ ] Payment gateway integration

## 📁 Project Structure

```text
EventSphere-Project/
│
├── public/
│   └── favicon.svg
│
├── src/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Skeleton.jsx
│   │   │
│   │   ├── events/
│   │   │   ├── EventCard.jsx
│   │   │   └── FeaturedCarousel.jsx
│   │   │
│   │   └── ui/
│   │       ├── badge.jsx
│   │       └── button.jsx
│   │
│   ├── lib/
│   │   ├── utils.js
│   │   └── axios.js
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── EventDetailsPage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── store/
│   │   ├── slices/
│   │   │   └── favoriteSlice.js
│   │   │
│   │   └── index.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── components.json
├── eslint.config.js
├── index.html
├── jsconfig.json
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## 📦 Repository Architecture

EventSphere follows a separate repository architecture to maintain modularity, scalability, and independent frontend and backend development.

| Repository | Technologies | Responsibility | Status |
|---|---|---|---|
| **EventSphere-Frontend** | React, Vite, Tailwind CSS | User interface, event discovery and client-side functionality | Under Development |
| **EventSphere-Backend** | Node.js, Express.js, MongoDB | REST APIs, authentication, event management and booking operations | Coming Soon |

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone <your-frontend-repository-url>
```

### 2. Navigate to the project directory

```bash
cd EventSphere-Project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

### 5. Build for production

```bash
npm run build
```

## 🔮 Future Development

The upcoming development phases will focus on:

- Building a scalable backend architecture.
- Implementing secure user authentication and authorization.
- Developing event creation and management APIs.
- Integrating event registration and booking functionality.
- Implementing payment gateway integration.
- Connecting the frontend with backend services.
- Improving application performance, scalability, and user experience.

---

**EventSphere — Discover. Connect. Experience.** 🌐

