# React Native Expo App Setup Guide

This guide provides step-by-step instructions to **set up, run, and
build** this React Native application using **Expo**.

------------------------------------------------------------------------

## 🛠 1. Prerequisites (Do this first)

Before you begin, make sure you have the following installed on your
computer:

-   **Node.js (LTS)** -- Required to run the tools.\
    Download: https://nodejs.org

-   **Git** -- Required to download the code.\
    Download: https://git-scm.com

-   **Expo Go** -- Install this app on your **Android phone** from the
    Google Play Store.

------------------------------------------------------------------------

## 🚀 2. Local Setup & Installation

Follow these steps in your terminal (**Command Prompt, PowerShell, or VS
Code Terminal**).

### Step A: Clone the Project

``` bash
git clone <YOUR_REPOSITORY_URL>
```

### Step B: Enter the Project Directory

``` bash
cd <YOUR_PROJECT_FOLDER_NAME>
```

### Step C: Install Dependencies

This command downloads all the necessary libraries required to run the
project.

``` bash
npm install
```

------------------------------------------------------------------------

## 💻 3. Running the App (Development)

To run the application and see changes in real time:

### Start the Development Server

``` bash
npm start
```

### Scan the QR Code

1.  A **large QR Code** will appear in your terminal.
2.  Make sure your **computer and phone are on the same Wi-Fi network**.
3.  Open the **Expo Go** app on your Android phone.
4.  Tap **"Scan QR Code"** and scan the code displayed in your terminal.

### Real-time Updates

Every time you **save a file in your code editor**, the app will
automatically refresh on your phone.

If the QR code does not work, ensure your **phone and computer are
connected to the same Wi‑Fi**.

### Running on Emulator

If you have **Android Studio Emulator** installed, press:

    a

in the terminal to open the app on the emulator.

------------------------------------------------------------------------

## 📦 4. Building the Android APK

To generate an installable **.apk file**, we use **Expo Application
Services (EAS)**.

### Step A: Create an Expo Account

1.  Go to https://expo.dev
2.  Create a **free account**
3.  Verify your **email address**

### Step B: Login from Terminal

Connect your system to your Expo account:

``` bash
npx eas-cli login
```

Enter your **username/email and password** when prompted.

### Step C: Start the Build

Run the following command:

``` bash
npx eas build --profile preview --platform android
```

### What Happens Next?

**Android Keystore**\
If prompted to generate a new keystore, select:

    Y

**Cloud Build**\
The project will upload to Expo's servers.\
This usually takes **5--15 minutes**.

**Download Link**\
After completion, the terminal will provide a **download URL**.

**Installation**\
Open that link on your phone and install the **APK**.

------------------------------------------------------------------------

## 💡 Important Tips for Beginners

**Same Wi‑Fi Network**\
If the QR code does not work, ensure your **phone and computer are
connected to the same Wi‑Fi**.

**EAS CLI Not Recognized**

Install it globally:

``` bash
npm install -g eas-cli
```

**Stopping the Development Server**

Press:

    Ctrl + C

in the terminal.

**Build History**

You can view all previous builds on the **Expo Dashboard**.

------------------------------------------------------------------------

