<<<<<<< HEAD
# 🌊 Smart Water Monitoring & Leak Detection System

A modern web application for monitoring water usage, detecting leaks using AI analytics, and notifying users and authorities to reduce water wastage and improve water management.

## 🎯 Project Goal

Help monitor water usage, detect leaks using AI analytics, and notify users and authorities to reduce water wastage and improve water management for smart cities.

## 👥 User Roles

### Citizens (Users)
- Monitor personal water consumption
- Receive leak alerts
- View water supply schedules
- Access water-saving tips

### Water Authorities (Admins)
- Monitor overall water distribution
- View system-wide statistics
- Detect abnormal usage patterns
- Identify leak locations
- Manage system alerts

## ✨ Features

### 📊 User Dashboard
- **Real-time water usage display** with live updates every 3 seconds
- **Historical consumption charts** showing daily patterns
- **Leak detection alerts** with severity indicators
- **Water supply schedule notifications** (sent 1 day before)
- **Water-saving tips** to reduce wastage

### 🏢 Admin Dashboard
- **System overview** with key metrics (users, distribution, alerts)
- **Live flow rate monitoring** with real-time graphs
- **Zone-based monitoring** (Downtown, Residential, Industrial, Suburbs)
- **Abnormal usage pattern detection**
- **System efficiency tracking**

### 📈 Analytics Page
- **Historical data visualization** (7-day and 30-day views)
- **Usage statistics** (average, peak, savings, efficiency score)
- **Interactive charts** with hover details
- **Water-saving tips** and recommendations

### 🚨 Leak Detection Panel
- **AI-powered anomaly detection** simulation
- **Real-time leak alerts** with location and severity
- **"Simulate Leak" button** for demo purposes
- **Automatic notifications** to dashboard, SMS, and email
- **Pattern recognition** and predictive analysis

### 📩 Notifications System
- **Multi-channel alerts**: Dashboard, SMS, Email
- **Notification types**:
  - ⚠️ Leak alerts
  - 📊 Abnormal usage warnings
  - 📅 Water supply schedules
  - 🔧 Maintenance updates
- **Read/Unread tracking**
- **Filter by status**

## 🤖 AI Analytics Module

The system includes simulated AI capabilities:
- **Abnormal pattern detection** - Identifies unusual water flow
- **Leak prediction** - Flags potential leakage locations
- **Auto-alerts** - Instant notifications to users and authorities
- **Real-time monitoring** - 24/7 system surveillance

## 🏗️ System Architecture

### Frontend
- **Framework**: React.js with Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Authentication**: Firebase Auth

### Backend
- **Framework**: Express.js (Node.js)
- **API**: RESTful architecture
- **Notifications**: Simulated SMS (Twilio) & Email (SendGrid)

### Database
- **Firebase**: User authentication
- **Simulated Data**: Water usage datasets for demo

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd smart-water-analytics
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

4. **Configure Environment Variables**

Backend (.env):
```env
PORT=5000
FRONTEND_URL=http://localhost:5174
NODE_ENV=development
```

Frontend (.env):
```env
VITE_API_URL=http://localhost:5000
```

5. **Start the Backend Server**
```bash
cd backend
npm start
```

6. **Start the Frontend Development Server**
```bash
cd frontend
npm run dev
```

7. **Access the Application**
- Frontend: http://localhost:5174
- Backend API: http://localhost:5000

## 📱 Pages Overview

1. **Home Dashboard** - System overview with live data
2. **Water Usage Analytics** - Historical charts and insights
3. **Leak Detection Panel** - AI-powered leak monitoring
4. **Admin Monitoring Dashboard** - Municipal control center
5. **Notifications Page** - All system alerts and updates
6. **Settings** - User preferences

## 🎨 UI Design

- **Theme**: Blue water-themed modern interface
- **Style**: Smart city platform aesthetic
- **Components**: Dashboard cards, line charts, alerts panel, status indicators
- **Responsive**: Mobile-friendly design

## 🔔 Notification Examples

```
⚠️ Leak detected in Pipeline Zone B
📊 Abnormal water usage detected in Household ID 204
📅 Water supply scheduled tomorrow 6:00 AM
🔧 Maintenance completed in Zone C
```

## 💡 Demo Mode

The application includes live simulation features:
- Water usage data updates every 3 seconds
- "Simulate Leak" button triggers realistic leak scenarios
- Real-time flow rate visualization
- Automatic alert generation

## 🏆 Hackathon Ready

This prototype is designed to impress judges with:
- Professional smart city interface
- Real-time data simulation
- AI-powered analytics
- Multi-channel notification system
- Government/municipal authority focus
- Comprehensive monitoring capabilities

## 🛠️ Technology Stack

- React.js 19
- Vite 7
- Tailwind CSS 4
- Express.js 5
- Firebase Admin SDK
- Lucide React Icons
- React Router DOM 7

## 📄 License

This project is created for hackathon demonstration purposes.

## 👨‍💻 Development

Built with modern web technologies for optimal performance and user experience.

---

**Smart Water Analytics** - Making water management intelligent and efficient 💧
=======
# Water-System
        Water wastage and poor management lead to uneven distribution and water scarcity in many regions of India, making efficient water monitoring and optimization essential.

        
>>>>>>> 05d89058c67ade2d1cc9ccc557f8cbff480f7732
