# Labour Payment & Attendance Tracker

A comprehensive web application for managing labour workforce, tracking attendance, and handling payment records efficiently.

## Features

### 1. Labour Management
- Add new labour with complete details (name, mobile, work type, daily wage, joining date, description)
- Mark labourers as temporary or permanent
- Edit and update labour information
- Delete labour records
- Search and filter labourers by name or work type
- Filter view by labour type (All/Permanent/Temporary)

### 2. Attendance Tracking
- Daily attendance marking system
- Three attendance statuses: Present, Absent, Half Day
- Date-based attendance records
- Visual status indicators

### 3. Payment Management
- Automatic wage calculation based on attendance
- Track total earned, paid, and pending amounts
- Payment history for each labourer
- Pay Now functionality with date tracking

### 4. Summary Dashboard
- Overview of total labourers
- Total earned, paid, and pending amounts
- Visual payment distribution chart using Chart.js
- Real-time statistics

### 5. About Page
- Application information
- Feature highlights
- How it works guide

## Technology Stack

- **Frontend**: React 18 (without JSX build step)
- **Styling**: TailwindCSS with custom theme
- **Icons**: Lucide Icons
- **Charts**: Chart.js
- **Storage**: LocalStorage for data persistence

## Pages

- `index.html` - Homepage with hero section and features
- `add-labour.html` - Labour registration and management
- `attendance.html` - Daily attendance tracking
- `payment.html` - Payment records and management
- `summary.html` - Dashboard with statistics and charts
- `about.html` - About the application

## Data Storage

All data is stored locally in the browser using localStorage:
- **labourers**: Worker details and information
- **attendance**: Date-based attendance records
- **payments**: Payment history per labourer

## Color Theme

- Primary: `#2d6a4f` (Forest Green)
- Secondary: `#52b788` (Light Green)
- Accent: `#8b4513` (Brown)
- Background: `#f1faee` (Light Cream)
- Text: `#1b4332` (Dark Green)

## Developer

Developed by **Vedant Rajput**