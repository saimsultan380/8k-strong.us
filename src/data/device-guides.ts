import {
  Tv,
  Smartphone,
  Apple,
  Monitor,
  Laptop,
  MonitorSmartphone,
  Box,
} from "lucide-react";

export type DeviceGuide = {
  id: string;
  label: string;
  shortLabel: string;
  Icon: typeof Tv;
  title: string;
  intro: string;
  stepsTitle: string;
  steps: string[];
  extraSections?: { title: string; content: string }[];
  note?: string;
  helpLabel: string;
};

export const DEVICE_GUIDES: DeviceGuide[] = [
  {
    id: "firestick",
    label: "Amazon Firestick & Fire TV",
    shortLabel: "Fire TV",
    Icon: Tv,
    title: "How to Install Strong 8K IPTV on Firestick and Amazon Fire TV",
    intro:
      "Amazon Fire TV Stick is a popular option for watching IPTV on a television. You can use the Strong 8K app if your device and installation method are supported, or configure a compatible IPTV player such as TiviMate or IPTV Smarters Pro.",
    stepsTitle: "Steps to Download and Install Strong 8K on Firestick",
    steps: [
      "Open the Amazon Appstore: Turn on your Firestick and go to the home screen.",
      "Install Downloader: Search for Downloader by AFTVnews and install the application from its verified listing.",
      "Open Developer Options: Go to Settings, select My Fire TV, and check Developer Options. Menu names may vary by Fire OS version.",
      "Allow Installation: If required and available, enable permission to install apps through Downloader.",
      "Enter the Strong 8K Download Code: Open Downloader and enter the code 4330396, provided it is still the current installation code confirmed by Strong 8K support.",
      "Verify the Download: Check that the destination is the official or support-confirmed app source before downloading.",
      "Install the Application: Download the app and follow the installation prompts.",
      "Open Strong 8K: Launch the installed application.",
      "Enter Your Account Details: Request your trial or subscription login from the support team.",
      "Start Watching: Save your account information, allow the content to load, and test playback.",
    ],
    extraSections: [
      {
        title: "How to Set Up TiviMate on Fire TV",
        content:
          "If you prefer TiviMate, install it through its official supported route where available. Open the player, select Add Playlist, and enter the Xtream Codes details or M3U playlist supplied with your subscription, if supported.",
      },
    ],
    note: "Some newer Amazon devices use Vega OS instead of Fire OS. Do not assume that Fire OS installation steps or Android APK applications will work on Vega OS. Contact support to confirm the correct setup method for your model.",
    helpLabel: "Get Strong 8K Firestick Installation Help",
  },
  {
    id: "android-tv",
    label: "Android TV & Google TV",
    shortLabel: "Android TV",
    Icon: Tv,
    title: "How to Set Up Strong 8K IPTV on Android TV and Google TV",
    intro:
      "Android TV and Google TV make it convenient to install IPTV applications directly from the Google Play Store. You can use a compatible player to add your Strong 8K subscription and access available content.",
    stepsTitle: "Steps to Install an IPTV Player on Android TV",
    steps: [
      "Turn on your Android TV or Google TV.",
      "Open the Google Play Store from the home screen.",
      "Search for TiviMate, IPTV Smarters Pro, or another supported IPTV player.",
      "Select the application and click Install.",
      "Open the IPTV player after installation.",
      "Choose the available login option, such as Xtream Codes or M3U.",
      "Enter the subscription details provided by Strong 8K support.",
      "Save your playlist and wait for the available channels to load.",
      "Open a channel or on-demand title to test playback.",
    ],
    extraSections: [
      {
        title: "How to Watch Strong IPTV on Google TV",
        content:
          "The process is similar on Google TV. Open the Apps section, find a compatible IPTV player, install it, and add your subscription credentials. If an application is unavailable in your device's app store, check its official compatibility information rather than downloading an unverified version.",
      },
    ],
    helpLabel: "Get Android TV and Google TV Setup Help",
  },
  {
    id: "android-box",
    label: "Android TV Boxes",
    shortLabel: "Android Box",
    Icon: Box,
    title: "How to Install Strong 8K IPTV on an Android TV Box",
    intro:
      "Android TV boxes provide another way to access IPTV services on a television. If your box runs a compatible Android version, you can install an IPTV player and add your Strong 8K subscription.",
    stepsTitle: "Android Box IPTV Installation Steps",
    steps: [
      "Connect your Android TV box to your television using HDMI.",
      "Connect the device to your home Wi-Fi or Ethernet network.",
      "Open Google Play Store.",
      "Search for a compatible IPTV player such as TiviMate, IPTV Smarters Pro, or XCIPTV.",
      "Download and install your preferred application.",
      "Launch the player and select its playlist or account login option.",
      "Enter your Strong 8K subscription credentials.",
      "Allow the application to load the available content.",
      "Test a live channel and check playback quality.",
    ],
    extraSections: [
      {
        title: "Recommended Players for Android TV Boxes",
        content:
          "TiviMate is designed for Android TV and remote-control navigation. IPTV Smarters Pro and XCIPTV are other options to check, depending on your device and the apps available in your region.",
      },
    ],
    helpLabel: "Get Strong 8K Android Box Setup Support",
  },
  {
    id: "android-mobile",
    label: "Android Phones & Tablets",
    shortLabel: "Android",
    Icon: Smartphone,
    title: "How to Download and Set Up Strong 8K IPTV on Android Phones and Tablets",
    intro:
      "You can also access your Strong IPTV subscription on a compatible Android smartphone or tablet. A mobile-friendly IPTV player makes it easier to watch available content while using your device.",
    stepsTitle: "Steps to Install Strong IPTV on Android",
    steps: [
      "Unlock your Android phone or tablet.",
      "Open the Google Play Store.",
      "Search for a compatible application such as IPTV Smarters Pro, Televizo, or XCIPTV.",
      "Select the application and tap Install.",
      "Open the installed IPTV player.",
      "Choose the supported login method.",
      "Enter your Strong 8K account details or playlist information.",
      "Save the account and allow the content to load.",
      "Select a channel or movie to check playback.",
    ],
    extraSections: [
      {
        title: "How to Watch Strong 8K IPTV on an Android Mobile",
        content:
          "Once your account is configured, open the IPTV application and browse the available categories. You can use your phone's Wi-Fi or mobile data connection, depending on your data plan and streaming requirements.",
      },
    ],
    helpLabel: "Get Android Mobile IPTV Setup Help",
  },
  {
    id: "samsung",
    label: "Samsung Smart TVs",
    shortLabel: "Samsung",
    Icon: MonitorSmartphone,
    title: "How to Install Strong 8K IPTV on Samsung Smart TV",
    intro:
      "Samsung Smart TVs use the Tizen operating system, so you need an IPTV player that is available and compatible with your particular TV model. You can check the Samsung Apps section for supported applications.",
    stepsTitle: "Samsung Smart TV IPTV Setup Instructions",
    steps: [
      "Turn on your Samsung Smart TV and connect it to the internet.",
      "Press the Home button on your remote.",
      "Open Apps or the Apps Store.",
      "Search for a compatible IPTV application, such as Smart IPTV or Smarters Pro, if available for your model.",
      "Select the application and install it.",
      "Open the IPTV player.",
      "Follow the app's instructions to add your M3U playlist or supported account details.",
      "Enter the login information supplied by Strong 8K support.",
      "Save the playlist and wait for the content to load.",
      "Select a channel to test your connection.",
    ],
    extraSections: [
      {
        title: "How to Watch Strong IPTV on Samsung TV",
        content:
          "After completing the setup, open your installed IPTV application whenever you want to access your subscription. If the recommended player is unavailable in the Samsung app store, ask support about another compatible method.",
      },
    ],
    helpLabel: "Get Samsung Smart TV Installation Help",
  },
  {
    id: "lg",
    label: "LG Smart TVs",
    shortLabel: "LG",
    Icon: MonitorSmartphone,
    title: "How to Set Up Strong 8K IPTV on LG Smart TV",
    intro:
      "LG Smart TVs use webOS, and available IPTV applications can differ by model and software version. Before installing a player, check the LG Content Store for an application that supports your TV.",
    stepsTitle: "Steps to Install IPTV on LG Smart TV",
    steps: [
      "Switch on your LG Smart TV.",
      "Connect it to your internet connection.",
      "Open the LG Content Store or Apps section.",
      "Search for a compatible IPTV player, such as Smart IPTV or another supported application.",
      "Select the app and install it.",
      "Launch the application.",
      "Follow its playlist or account setup instructions.",
      "Add the Strong 8K login details or M3U playlist supplied by support, if supported.",
      "Save your settings and allow the playlist to load.",
      "Open a channel to test the connection.",
    ],
    extraSections: [
      {
        title: "How to Watch Strong 8K IPTV on LG TV",
        content:
          "Once your IPTV player is configured, you can browse the available content through its interface. If your LG TV does not support the required application, contact Strong 8K support before trying another installation method.",
      },
    ],
    helpLabel: "Get LG Smart TV Setup Assistance",
  },
  {
    id: "other-tv",
    label: "Other Smart TVs",
    shortLabel: "Other TV",
    Icon: Monitor,
    title: "How to Install Strong IPTV on Other Smart TVs",
    intro:
      "Not every Smart TV uses the same operating system. Depending on the manufacturer, your television may run Android TV, Google TV, VIDAA, Roku TV, or another platform.",
    stepsTitle: "General IPTV Setup Steps for Smart TVs",
    steps: [
      "Identify your television's brand and operating system.",
      "Open its official app store.",
      "Search for a compatible IPTV player.",
      "Install the application if it is available for your TV.",
      "Launch the player and select its supported login method.",
      "Enter your Strong 8K subscription information.",
      "Save your playlist and allow the content to load.",
      "Test a channel to confirm that playback works.",
    ],
    note: "If your television does not support a compatible IPTV player, you may be able to use an external Fire TV Stick or Android TV box instead.",
    helpLabel: "Ask About Your Smart TV Compatibility",
  },
  {
    id: "ios",
    label: "iPhone & iPad",
    shortLabel: "iPhone",
    Icon: Apple,
    title: "How to Download and Install Strong 8K IPTV on iPhone and iPad",
    intro:
      "iPhone and iPad users can use compatible IPTV applications available through the Apple App Store. IPTVX and Smarters Pro are examples to check for supported playlist formats and device compatibility.",
    stepsTitle: "Steps to Set Up Strong 8K IPTV on iOS",
    steps: [
      "Unlock your iPhone or iPad.",
      "Open the Apple App Store.",
      "Search for IPTVX, Smarters Pro, or another compatible IPTV player.",
      "Check the app details and supported features.",
      "Download and install the selected application.",
      "Open the player.",
      "Choose the supported playlist or login option.",
      "Enter the Strong 8K account details supplied by support.",
      "Save the playlist and wait for the content to load.",
      "Select a channel or title to test playback.",
    ],
    extraSections: [
      {
        title: "How to Watch Strong IPTV on iPhone",
        content:
          "After setup, open the IPTV player and browse the available channels and on-demand categories. Use a stable Wi-Fi connection or a suitable mobile data plan for streaming.",
      },
    ],
    helpLabel: "Get iPhone and iPad Setup Help",
  },
  {
    id: "apple-tv",
    label: "Apple TV",
    shortLabel: "Apple TV",
    Icon: Apple,
    title: "How to Set Up Strong 8K IPTV on Apple TV",
    intro:
      "Apple TV users can check the App Store for IPTV applications that support their device and the login method provided with their subscription. IPTVX and Smarters Pro are options to consider.",
    stepsTitle: "Apple TV IPTV Installation Guide",
    steps: [
      "Turn on your Apple TV and connect it to the internet.",
      "Open the App Store.",
      "Search for IPTVX or another compatible IPTV player.",
      "Check the application requirements and install it.",
      "Open the IPTV player.",
      "Select the supported login or playlist option.",
      "Enter your Strong 8K subscription details.",
      "Save your account information.",
      "Allow the playlist to load.",
      "Select a channel to test playback.",
    ],
    note: "If you already use a compatible Apple device, check whether the application supports account or playlist synchronization before assuming your settings will transfer automatically.",
    helpLabel: "Get Apple TV Installation Support",
  },
  {
    id: "windows",
    label: "Windows Computers",
    shortLabel: "Windows",
    Icon: Monitor,
    title: "How to Install Strong 8K IPTV on Windows 10 and Windows 11",
    intro:
      "You can use a compatible IPTV player on a Windows computer to access supported playlists and streaming content. VLC, Kodi, and Smarters Pro are options to consider, depending on the login format supplied by your provider.",
    stepsTitle: "Windows IPTV Setup Instructions",
    steps: [
      "Turn on your Windows 10 or Windows 11 computer.",
      "Open the Microsoft Store or the official website of your preferred IPTV player.",
      "Download a compatible application.",
      "Complete the installation.",
      "Launch the player.",
      "Select the supported playlist or streaming option.",
      "Enter your Strong 8K subscription information.",
      "If using VLC, open the network-stream option and enter a supported M3U URL.",
      "Save or load the playlist as instructed by the player.",
      "Select a channel and check playback.",
    ],
    extraSections: [
      {
        title: "How to Watch Strong IPTV on a PC",
        content:
          "Once the setup is complete, use the player's interface to browse available channels and content. Make sure you use the correct login method because some players support M3U URLs but do not offer a dedicated Xtream Codes login screen.",
      },
    ],
    helpLabel: "Get Windows IPTV Setup Help",
  },
  {
    id: "mac",
    label: "Mac & MacBook",
    shortLabel: "Mac",
    Icon: Laptop,
    title: "How to Install Strong8K IPTV on Mac and MacBook",
    intro:
      "Mac users can access compatible IPTV playlists through supported macOS applications. VLC, Kodi, and compatible versions of Smarters Pro are options to check before installation.",
    stepsTitle: "Steps to Set Up Strong 8K on macOS",
    steps: [
      "Turn on your Mac or MacBook.",
      "Open the Mac App Store or the official website of your selected IPTV player.",
      "Check that the application supports your macOS version.",
      "Download and install the application.",
      "Open the player.",
      "Choose the supported playlist or streaming option.",
      "Enter the M3U URL or other login details provided by Strong 8K support.",
      "Save the playlist and allow it to load.",
      "Select a channel or video to test playback.",
    ],
    extraSections: [
      {
        title: "How to Watch Strong IPTV on Mac",
        content:
          "After configuring your account, open the IPTV player and select the available content you want to watch. If your chosen application does not support your login format, ask support for an alternative compatible player.",
      },
    ],
    helpLabel: "Get Mac and MacBook Setup Assistance",
  },
  {
    id: "roku",
    label: "Roku Devices & Roku TVs",
    shortLabel: "Roku",
    Icon: Tv,
    title: "Can You Install Strong 8K IPTV on Roku?",
    intro:
      "Roku uses its own operating system and app store, so Android IPTV applications and APK installation methods do not work directly on Roku devices. Do not follow Firestick or Android installation instructions on a Roku TV.",
    stepsTitle: "Available Options for Roku Users",
    steps: [
      "Turn on your Roku device or Roku TV.",
      "Open the Roku Streaming Store.",
      "Search for an official application that supports your particular service, if one is available.",
      "Check the app description and compatibility information.",
      "Install the application only if it supports the required service and login method.",
    ],
    extraSections: [
      {
        title: "Alternative Streaming Options",
        content:
          "If no compatible native IPTV player is available, you can ask support whether screen mirroring or casting from another compatible device is an option. Alternatively, connect a supported Fire TV Stick or Android TV device to your television.",
      },
    ],
    note: "Important: Roku does not support installing Android APK files directly. A compatible external streaming device may be the more practical solution.",
    helpLabel: "Ask About Strong 8K Roku Compatibility",
  },
  {
    id: "mag",
    label: "MAG Boxes",
    shortLabel: "MAG",
    Icon: Box,
    title: "How to Configure Strong 8K IPTV on a MAG Box",
    intro:
      "MAG set-top boxes use a different IPTV setup method from Android and Smart TV applications. They commonly use a portal-based system, so you need the portal address and device information supplied by your IPTV provider.",
    stepsTitle: "MAG Box IPTV Setup Steps",
    steps: [
      "Connect your MAG box to your television using an HDMI cable.",
      "Connect the device to the internet.",
      "Open the device settings.",
      "Find the system information or device information section.",
      "Note the MAC address if support requests it.",
      "Open the portal settings.",
      "Enter the portal URL supplied by Strong 8K support, if the service supports MAG devices.",
      "Save your settings.",
      "Restart the MAG device if instructed.",
      "Wait for the portal to load and test the available content.",
    ],
    note: "Do not enter a random portal address or change device settings without confirmation. MAG compatibility and portal access must be confirmed with Strong 8K support.",
    helpLabel: "Get MAG Box Configuration Help",
  },
  {
    id: "other",
    label: "Other Devices & Players",
    shortLabel: "Other",
    Icon: Box,
    title: "How to Set Up Strong 8K IPTV on Other Devices and Players",
    intro:
      "Some users prefer alternative streaming boxes, media players, or web-based IPTV applications. The correct setup depends on the device's operating system and the login formats supported by the player.",
    stepsTitle: "General Setup Instructions",
    steps: [
      "Identify your device and operating system.",
      "Check which IPTV applications are officially available.",
      "Choose a player compatible with your device.",
      "Install it from the official app store or developer website.",
      "Open the application and select the appropriate login option.",
      "Enter your Strong 8K subscription credentials or supported playlist.",
      "Save the settings and allow the content to load.",
      "Test playback and contact support if you experience any problems.",
    ],
    note: "If you are unsure which player to use, share your device model with the support team before installing an application.",
    helpLabel: "Get Help With Your Device and IPTV Player",
  },
];
