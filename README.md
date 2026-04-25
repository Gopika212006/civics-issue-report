# Civics Issue Report

A React-based mobile-first application for reporting and tracking civic issues in your locality.

## Features

- 📝 **Easy Issue Reporting** - Report various civic issues with category, priority, and location
- 🌐 **Bilingual Support** - English and Tamil language support
- 📊 **Dashboard** - View statistics and recent complaints
- 🔍 **Search & Filter** - Find complaints by status, category, or search term
- 👥 **Authority View** - Dashboard for authorities to manage complaints
- 📱 **Mobile-First Design** - Responsive and optimized for mobile devices
- 🎨 **Modern UI** - Clean interface with Tailwind CSS styling

## Tech Stack

- **React 18** - Frontend library
- **TypeScript** - Type safety
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Icons** - Beautiful icons
- **Vite** - Build tool

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── pages/              # Page components
│   ├── Index.tsx       # Home dashboard
│   ├── Report.tsx      # Report issue form
│   ├── Complaints.tsx  # List all complaints
│   ├── ComplaintDetail.tsx # Single complaint view
│   └── Authority.tsx   # Authority dashboard
├── components/         # Reusable components
│   └── ui/             # UI components
├── contexts/           # React context (Language)
├── lib/                # Utilities and data
│   ├── translations.ts # i18n strings
│   ├── complaintStore.ts # Sample data
│   └── utils.ts        # Helper functions
└── App.tsx             # Main app component
```

## Available Routes

- `/` - Home dashboard
- `/report` - Report new issue
- `/complaints` - View all complaints
- `/complaints/:id` - View complaint details
- `/authority` - Authority dashboard

## Category Types

- 🕳️ Pothole
- 💡 Street Light
- 💧 Water Supply
- 🌳 Sanitation
- ⚠️ Traffic
- 🏢 Building
- ♿ Accessibility
- • Other

## Complaint Status

- **PENDING** - Newly reported
- **IN_PROGRESS** - Being worked on
- **RESOLVED** - Issue fixed
- **DELAYED** - Requires attention

## Priority Levels

- **CRITICAL** - Urgent
- **HIGH** - Important
- **MEDIUM** - Standard
- **LOW** - Low priority

## License

MIT
