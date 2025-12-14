# Digikraal Livestock Intelligence Platform

A production-ready SaaS platform for livestock management featuring live tracking, virtual fencing, and theft prevention. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)
- Git

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd "Digikraal Virtaul Fence and Tracking - Project V1.1"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and update the following:
   - `NEXTAUTH_SECRET`: Generate a random secret (you can use `openssl rand -base64 32`)
   - `NEXTAUTH_URL`: Your application URL (default: `http://localhost:3000`)

4. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
digikraal-platform/
├── app/                          # Next.js 14 App Router
│   ├── (marketing)/              # Marketing pages (public)
│   │   ├── page.tsx             # Homepage
│   │   ├── products/            # Product pages
│   │   ├── about/               # About page
│   │   └── contact/             # Contact page
│   ├── (app)/                   # Protected app routes
│   │   ├── dashboard/           # Main dashboard
│   │   ├── livestock/           # Livestock management
│   │   ├── fencing/             # Virtual fencing
│   │   ├── alerts/              # Alerts & notifications
│   │   └── analytics/           # Analytics & insights
│   ├── api/                     # API routes
│   │   ├── auth/                # Authentication endpoints
│   │   └── data/                # Data endpoints (mock/live)
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── marketing/               # Marketing components
│   ├── dashboard/               # Dashboard components
│   └── hardware/                # Hardware visualization components
├── lib/
│   ├── auth.ts                  # Authentication utilities
│   ├── db.ts                    # Database client (optional)
│   └── utils.ts                 # Utility functions
├── public/
│   ├── images/                  # Product images, renders
│   └── icons/                   # Icons
└── types/                       # TypeScript types
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Authentication**: NextAuth.js
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Maps**: Leaflet / React Leaflet

## 📦 Key Dependencies

- `next@14` - React framework
- `next-auth@4` - Authentication
- `recharts` - Data visualization
- `framer-motion` - Animations
- `lucide-react` - Icons
- `leaflet` & `react-leaflet` - Maps
- `tailwindcss` - Styling
- `class-variance-authority` - Component variants
- `clsx` & `tailwind-merge` - Class name utilities

## 🎨 Design System

The project uses shadcn/ui components with a custom theme. Design tokens are defined in `app/globals.css` using CSS variables.

### Color Palette

- **Primary**: Green (agricultural theme)
- **Secondary**: Slate
- **Accent**: Customizable
- Supports dark mode

## 🔐 Authentication

Authentication is set up using NextAuth.js. Configuration will be in:
- `app/api/auth/[...nextauth]/route.ts`
- `lib/auth.ts`

## 📝 Development Workflow

1. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** and test locally

3. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: your feature description"
   ```

4. **Push and create a pull request**

## 🚢 Deployment

The project is configured for deployment on Vercel:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## 📚 Next Steps

This is Phase 1: Project Setup & Foundation. The following phases will include:

- Phase 2: Design System & UI Components
- Phase 3: Marketing Site Pages
- Phase 4: Authentication System
- Phase 5: App Dashboard
- Phase 6: Mock Data & Demo Mode
- Phase 7: Hardware Visualization
- Phase 8: Responsive Design & Polish
- Phase 9: Deployment Configuration

## 🤝 Contributing

This project follows a multi-agent development strategy. Each agent focuses on specific phases:

- **Agent 1**: Foundation & Infrastructure (✅ Complete)
- **Agent 2**: Design System & Marketing Components
- **Agent 3**: Marketing Site Pages
- **Agent 4**: Authentication & Security
- **Agent 5**: Dashboard & App Features
- **Agent 6**: Data Layer & Mock Data
- **Agent 7**: Hardware Visualization
- **Agent 8**: Polish & Optimization

## 📄 License

[Add your license here]

## 🆘 Support

For issues and questions, please [create an issue](link-to-issues) or contact the development team.

---

**Status**: Phase 1 Complete ✅ | Ready for Phase 2


