# InstaCam - React Native Camera Application

A production-ready React Native CLI application with native camera integration, dynamic filters, image editing tools, and offline support.

## 📱 Features

### Core Functionality
- ✅ **Native Camera Integration** - Camera and gallery access using react-native-image-picker
- ✅ **Dynamic Filters** - 28 Instagram-style filters fetched from backend API
- ✅ **Image Editing** - Brightness, contrast, and rotation adjustments
- ✅ **Video Support** - Record and upload videos
- ✅ **Offline Support** - SQLite database + Redux Persist
- ✅ **State Management** - Redux Toolkit with async thunks
- ✅ **Instagram-like UI** - Modern, clean design with smooth animations

### Filter System
28 professional filters including:
- Original, Black & White, Sepia, Vintage
- Warm, Cool, HDR, Fade, Bright Pop
- Nashville, Valencia, X-Pro II, Lo-Fi
- Earlybird, Sutro, Toaster, Brannan
- Inkwell, Walden, Hefe, Hudson
- Mayfair, Sierra, Willow, Rise
- Amaro, Clarendon, Gingham

### Technical Highlights
- **Backend API**: Node.js + Express deployed on Render
- **Database**: SQLite for local post storage
- **State**: Redux Toolkit with offline persistence
- **Navigation**: React Navigation with bottom tabs
- **Media**: Image picker and video playback
- **Permissions**: Camera, storage, and media access

---

## 🏗️ Architecture

```
InstaCam/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── PostCard.js
│   │   ├── LoadingState.js
│   │   ├── ErrorState.js
│   │   └── EmptyState.js
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── ImageEditorScreen.js
│   │   └── VideoPreviewScreen.js
│   ├── navigation/       # Navigation configuration
│   │   └── BottomTabNavigator.js
│   ├── store/            # Redux store and slices
│   │   ├── index.js
│   │   └── slices/
│   │       ├── postsSlice.js
│   │       └── filtersSlice.js
│   ├── services/         # API and database services
│   │   ├── api.js
│   │   └── database.js
│   ├── theme/            # Design system
│   │   ├── colors.js
│   │   ├── spacing.js
│   │   ├── typography.js
│   │   └── index.js
│   └── utils/            # Helper functions
├── android/              # Android native code
├── ios/                  # iOS native code (if available)
└── server/               # Backend API server
    ├── index.js
    ├── routes/
    │   └── filters.js
    └── data/
        └── filters.json
```

---

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- React Native development environment
- Android Studio with Android SDK
- JDK 17
- Physical Android device or emulator

### Step 1: Clone Repository

```bash
git clone https://github.com/paresh-barik-neophyte/InstaCam.git
cd InstaCam
```

### Step 2: Install Dependencies

#### Install React Native dependencies:
```bash
cd InstaCam
npm install
```

#### Install backend dependencies:
```bash
cd ../server
npm install
```

### Step 3: Start Backend Server (Optional for local development)

```bash
cd server
npm start
```

Server will run on `http://localhost:3000`

> **Note**: Backend is already deployed at `https://instacam.onrender.com`

### Step 4: Configure Android

Ensure Android SDK is installed and configured:

```bash
# Set ANDROID_HOME environment variable
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Step 5: Run the App

#### Start Metro bundler:
```bash
cd InstaCam
npm start
```

#### Run on Android:
```bash
# In a new terminal
npx react-native run-android
```

---

## 📦 Building APK

### Debug APK

```bash
cd android
./gradlew assembleDebug
```

APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

### Release APK

1. **Generate Keystore** (first time only):

```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore instacam-release-key.keystore -alias instacam-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. **Configure Gradle**:

Edit `android/gradle.properties`:

```properties
MYAPP_RELEASE_STORE_FILE=instacam-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=instacam-key-alias
MYAPP_RELEASE_STORE_PASSWORD=your_password
MYAPP_RELEASE_KEY_PASSWORD=your_password
```

3. **Build Release APK**:

```bash
cd android
./gradlew assembleRelease
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

---

## 🎯 How to Use

### 1. Home Screen (Feed)
- View all your posts (images and videos)
- Pull to refresh to reload posts
- Tap videos to play/pause

### 2. Profile Screen
- Tap **"Upload Image"** to:
  - Take a photo with camera
  - Choose from gallery
- Tap **"Upload Video"** to:
  - Record a video
  - Choose from gallery

### 3. Image Editor
- Select from 28 filters
- Adjust brightness (-100 to +100)
- Adjust contrast (-100 to +100)
- Rotate image (90° increments)
- Tap "Post" to save

### 4. Video Preview
- Preview your video
- Tap to play/pause
- Tap "Post" to save

---

## 🔌 API Endpoints

### Backend URL
- **Production**: `https://instacam.onrender.com`
- **Local**: `http://localhost:3000`

### Endpoints

#### Get All Filters
```
GET /api/filters
```

Response:
```json
{
  "success": true,
  "count": 28,
  "data": [...]
}
```

#### Get Filter by ID
```
GET /api/filters/:id
```

#### Health Check
```
GET /health
```

---

## 🗄️ Database Schema

### Posts Table (SQLite)

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| type | TEXT | 'image' or 'video' |
| uri | TEXT | File URI |
| thumbnail | TEXT | Video thumbnail URI |
| filters | TEXT | JSON array of filter IDs |
| brightness | REAL | Brightness value (-100 to 100) |
| contrast | REAL | Contrast value (-100 to 100) |
| rotation | INTEGER | Rotation angle (0, 90, 180, 270) |
| timestamp | INTEGER | Unix timestamp |
| edited | INTEGER | 0 or 1 (boolean) |

---

## 🎨 Design System

### Colors
- Primary: `#E1306C` (Instagram pink)
- Background: `#FFFFFF`
- Text Primary: `#262626`
- Text Secondary: `#8E8E8E`
- Border: `#DBDBDB`

### Typography
- Font sizes: 10px - 32px
- Font weights: 300 - 700
- Line heights: 1.2 - 1.75

### Spacing
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- xxl: 48px

---

## 📱 Permissions

### Android
- `CAMERA` - Camera access
- `READ_EXTERNAL_STORAGE` - Read media files
- `WRITE_EXTERNAL_STORAGE` - Save media files
- `READ_MEDIA_IMAGES` - Access images (Android 13+)
- `READ_MEDIA_VIDEO` - Access videos (Android 13+)
- `RECORD_AUDIO` - Record video with audio

### iOS (if implemented)
- `NSCameraUsageDescription` - Camera access
- `NSPhotoLibraryUsageDescription` - Photo library access
- `NSMicrophoneUsageDescription` - Microphone for video

---

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl https://instacam.onrender.com/health

# Get filters
curl https://instacam.onrender.com/api/filters
```

### Test App Features

1. ✅ Open app → See empty state
2. ✅ Go to Profile → Upload image
3. ✅ Select filter → Adjust brightness/contrast
4. ✅ Rotate image → Post
5. ✅ Go to Home → See your post
6. ✅ Upload video → Post
7. ✅ Play video in feed
8. ✅ Pull to refresh
9. ✅ Close app → Reopen (test offline persistence)

---

## 🐛 Troubleshooting

### Metro bundler issues
```bash
npx react-native start --reset-cache
```

### Android build fails
```bash
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### Camera permissions denied
- Go to Settings → Apps → InstaCam → Permissions
- Enable Camera and Storage permissions

### Backend API not responding
- Check if backend is deployed: `https://instacam.onrender.com/health`
- Render free tier spins down after 15 min inactivity
- First request may take ~30 seconds

---

## 📊 Performance Optimizations

- ✅ FlatList with optimized rendering
- ✅ Image caching
- ✅ Redux memoization
- ✅ Lazy loading of filters
- ✅ Offline-first architecture
- ✅ Compressed API responses

---

## 🔮 Future Enhancements

- [ ] Native camera module (custom implementation)
- [ ] Real-time filter preview
- [ ] Image cropping and pinch-to-zoom
- [ ] Dark mode support
- [ ] Animations with Reanimated
- [ ] Background upload queue
- [ ] Social sharing
- [ ] User authentication

---

## 📄 License

MIT

---

## 👨‍💻 Developer

Created by Paresh Barik for React Native Machine Test

- **GitHub**: [paresh-barik-neophyte](https://github.com/paresh-barik-neophyte)
- **Repository**: [InstaCam](https://github.com/paresh-barik-neophyte/InstaCam)

---

## 🙏 Acknowledgments

- React Native Community
- Instagram for design inspiration
- Render for free hosting
- All open-source contributors

---

**Built with ❤️ using React Native**
