# WanderAI

WanderAI is a smart travel planning application that leverages AI to help users create personalized trips effortlessly. With features such as destination suggestions, itinerary planning, and trip management, WanderAI is the ultimate tool for explorers.

## Live link- https://wander-ai-v1.vercel.app/

## Features

- **AI-Powered Trip Planning**: Get smart suggestions for destinations, hotels, and places to visit.
- **Customizable Itineraries**: Plan your trips step by step with intuitive tools.
- **Trip Management**: View and manage your planned trips easily.
- **Protected Routes**: Ensure secure access with user-based route protection.
- **Responsive UI**: A seamless experience on any device, thanks to ShadCN UI.

## Tech Stack

- **Frontend**: ReactJS
- **UI Library**: Tailwind CSS, ShadCN
- **Animation**: Framer Motion
- **Authentication**: Google OAuth
- **APIs**: Gemini AI, Google Places API (place photos), Photon (destination search, OpenStreetMap data, no API key)
- **Server**: Vercel Functions in `api/`, which hold the Google Maps and Gemini keys
- **Utilities**: Firebase for backend services
- **Deployment**: Vercel

## Running locally

1. Copy `.env.example` to `.env.local` and fill in the values.
2. Run `npm install`, then `npm run dev`.

The dev server also serves the functions in `api/`.

## API keys

Variables prefixed `VITE_` are built into the website and readable by anyone.
Keep the Google Maps key, the Gemini key and the session secret without that prefix, and add them to the Vercel project settings.

Restrict the Maps key to the Places API (New) and set a daily quota cap in Google Cloud.
Do not add a website restriction to it, because the server sends no referrer.

## Screenshots

### Landing

![Landing page](images/landing.png)

### Create Trip

![Create trip form](images/create-trip.png)

### My Adventures

![My Adventures trip list](images/my-adventures.png)

### Trip Details

![Trip details view](images/trip-details.png)
