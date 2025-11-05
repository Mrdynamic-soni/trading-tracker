# Trading Tracker

A simple React application to track trading strategies and analyze performance.

## Features

- **Password Protection**: Secure access with environment-based authentication
- **Strategy Management**: Create and manage trading strategies with descriptions
- **Trade Tracking**: Record trades with win/loss outcomes linked to strategies
- **Analytics Dashboard**: View performance metrics with filtering options
  - Strategy-wise filtering
  - Time-based filtering (day, week, month, custom range)
  - Win/loss ratios and statistics

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Set your password in `VITE_APP_PASSWORD`

3. Start the development server:
   ```bash
   npm run dev
   ```

## Default Password

The default password is set to `trading123` in the `.env` file. Change this for production use.

## Data Storage

All data is stored locally in the browser's localStorage. Data persists between sessions but is tied to the specific browser/device.