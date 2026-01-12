# Qlub - Restaurant Discovery Mobile App

Qlub is a React Native mobile application that helps users discover nearby restaurants based on their current location. The app provides an intuitive interface to browse restaurants, view their details, get directions, and explore offers.

## 📱 Features

### Core Functionality
- **📍 Automatic Location Detection**: Automatically detects and displays the user's current location
- **🗺️ Interactive Google Maps**: View restaurants on an interactive map with custom markers showing ratings
- **🔍 Location Search**: Search for any location using Google Places Autocomplete
- **📋 Restaurant Listings**: Browse restaurants in a scrollable bottom sheet
- **🏷️ Restaurant Type Filtering**: Filter restaurants by type (All, Cuisines, Cafes, Restaurants, Bars & Pubs)
- **⭐ Rating-based Sorting**: Restaurants are automatically sorted by ratings (highest first)
- **📏 Distance Calculation**: Shows distance from your current location to each restaurant
- **🧭 Road-based Directions**: Get turn-by-turn directions from your location to any restaurant
- **💳 Discount Information**: View discount offers for each restaurant
- **🖼️ Image Loading**: Skeleton loading animation for smooth image loading experience

### User Interface
- **Modern Dark Theme**: Clean and modern UI design
- **Animated Skeleton Loading**: Smooth loading animations while images load
- **Bottom Sheet Navigation**: Easy-to-use bottom sheet for restaurant listings
- **Custom Map Markers**: Visual markers with restaurant ratings on the map
- **Responsive Design**: Optimized for both iOS and Android devices

## 🛠️ Technologies Used

- **React Native** (0.81.4) - Cross-platform mobile framework
- **TypeScript** - Type-safe development
- **React Navigation** - Navigation library
- **React Native Maps** - Google Maps integration
- **Google Places Autocomplete** - Location search functionality
- **React Native Geolocation** - Location services
- **React Native Raw Bottom Sheet** - Bottom sheet component
- **Lucide React Native** - Icon library

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 20.0.0
- **npm** or **yarn**
- **React Native CLI**
- **Xcode** (for iOS development) - macOS only
- **Android Studio** (for Android development)
- **Java Development Kit (JDK)** 11 or higher
- **CocoaPods** (for iOS dependencies)

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Qlub
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. iOS Setup

#### Install CocoaPods Dependencies

```bash
cd ios
pod install
cd ..
```

#### Configure Google Maps API Key

1. Open `ios/Qlub/Info.plist`
2. Add your Google Maps API key (if not already configured)

#### Run on iOS

```bash
npm run ios
# or
yarn ios
```

### 4. Android Setup

#### Configure Google Maps API Key

1. Open `android/app/src/main/AndroidManifest.xml`
2. Update the Google Maps API key in the `meta-data` tag:
   ```xml
   <meta-data
       android:name="com.google.android.geo.API_KEY"
       android:value="YOUR_GOOGLE_MAPS_API_KEY"/>
   ```

#### Run on Android

```bash
npm run android
# or
yarn android
```

### 5. Start Metro Bundler

In a separate terminal window:

```bash
npm start
# or
yarn start
```

## 🔑 API Keys Configuration

### Google Maps API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
   - Places API
   - Directions API (for road-based directions)
4. Create credentials (API Key)
5. Restrict the API key to your app's bundle ID/package name
6. Add the API key to:
   - **Android**: `android/app/src/main/AndroidManifest.xml`
   - **iOS**: `ios/Qlub/Info.plist` (if needed)

### Location Permissions

The app requires location permissions:

- **iOS**: Configured in `Info.plist` with `NSLocationWhenInUseUsageDescription`
- **Android**: Configured in `AndroidManifest.xml` with `ACCESS_FINE_LOCATION` and `ACCESS_COARSE_LOCATION`

## 📁 Project Structure

```
Qlub/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── RestaurantCard.tsx          # Restaurant card component
│   │   │   ├── RestaurantCardSkeleton.tsx  # Skeleton loading component
│   │   │   ├── RestaurantMap.tsx            # Map component with markers
│   │   │   └── RestaurantBottomSheet.tsx    # Bottom sheet for restaurant list
│   │   ├── ThemedText.tsx                   # Themed text component
│   │   └── ThemedButton.tsx                 # Themed button component
│   ├── screens/
│   │   └── DasboardScreen.tsx               # Main dashboard screen
│   ├── services/
│   │   └── location.ts                      # Location services & utilities
│   ├── data/
│   │   ├── restaurants.ts                   # Mock restaurant data
│   │   └── restaurantsTypes.ts              # Restaurant type filters
│   ├── navigation/
│   │   └── AppNavigator.tsx                 # Navigation configuration
│   ├── theme/
│   │   ├── colors.ts                        # Color theme
│   │   └── fonts.ts                         # Font configuration
│   ├── types/
│   │   └── index.ts                         # TypeScript type definitions
│   └── constants/
│       └── index.tsx                         # App constants
├── assets/
│   ├── fonts/                               # Custom fonts (Montserrat)
│   └── lotties/                             # Lottie animations
├── android/                                 # Android native code
├── ios/                                     # iOS native code
└── App.tsx                                  # Root component
```

## 🎯 Key Features Explained

### 1. Location Detection
- Automatically requests location permissions
- Fetches current GPS coordinates
- Reverse geocodes location to display human-readable address
- Updates address in real-time

### 2. Restaurant Filtering
- Filter by restaurant type (All, Cuisines, Cafes, Restaurants, Bars & Pubs)
- Selected filter is highlighted with primary color
- Filters update both map markers and bottom sheet list

### 3. Map Integration
- Google Maps with custom markers
- Each marker shows restaurant name and rating
- Selected restaurant marker is highlighted
- User location is displayed on the map
- Searched locations appear as markers

### 4. Directions Feature
- Tap "Direction" button on any restaurant card
- Fetches road-based route using OSRM routing service
- Displays route as a polyline on the map
- Automatically fits map to show entire route
- Destination marker is highlighted

### 5. Bottom Sheet
- Swipeable bottom sheet for restaurant listings
- Shows filtered restaurants sorted by rating
- Displays restaurant count
- Smooth animations and gestures

### 6. Skeleton Loading
- Animated skeleton placeholders while images load
- Smooth shimmer animation effect
- Improves perceived performance

## 📸 Screenshots

### Dashboard Screen
![Dashboard Screen](screenshots/dashboard.png)
*Main screen showing map, search bar, and restaurant filters*

### Restaurant List
![Restaurant List](screenshots/restaurant-list.png)
*Bottom sheet showing filtered restaurants with ratings and details*

### Restaurant Card
![Restaurant Card](screenshots/restaurant-card.png)
*Individual restaurant card with image, rating, address, and action buttons*

### Directions View
![Directions](screenshots/directions.png)
*Map showing route from user location to selected restaurant*

### Location Search
![Location Search](screenshots/location-search.png)
*Google Places Autocomplete search interface*

> **Note**: Add your actual screenshots to the `screenshots/` directory and update the paths above.

## 🧪 Running Tests

```bash
npm test
# or
yarn test
```

## 🐛 Troubleshooting

### iOS Build Issues

1. **Pod Installation Issues**:
   ```bash
   cd ios
   pod deintegrate
   pod install
   cd ..
   ```

2. **Font Issues**: Ensure fonts are properly linked in `react-native.config.js`

### Android Build Issues

1. **Gradle Build Failures**:
   ```bash
   cd android
   ./gradlew clean
   cd ..
   ```

2. **Google Maps Not Showing**: Verify API key is correctly set in `AndroidManifest.xml`

### Common Issues

- **Location Not Working**: Ensure location permissions are granted
- **Maps Not Loading**: Check Google Maps API key configuration
- **Images Not Loading**: Verify image URLs in restaurant data

## 📝 Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator/device
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👤 Author

**Sanath Kumara**

## 🙏 Acknowledgments

- React Native community
- Google Maps Platform
- OpenStreetMap (OSRM) for routing services
- All open-source contributors

---

**Note**: This app uses mock data for demonstration purposes. In a production environment, you would integrate with a backend API for real restaurant data.
