# YouTube Watch & Shorts Title Font (Safari Userscript)

A lightweight Safari userscript for macOS that customizes the video title font across YouTube without affecting the rest of the interface:

- **Watch pages** (`/watch`) — main video title below the player
- **YouTube Shorts** (`/shorts/`) — video title overlay on the player
- **Shorts Description Panel** — video title inside the expanded description drawer



## Before vs. After

![YouTube Video Title Font Fix - Before and After Comparison](./before-and-after.jpeg)



## Installation Guide

### 1. Install the Userscripts Extension
1. Download and install **[Userscripts](https://apps.apple.com/us/app/userscripts/id1463298887)** (free & open-source) from the Mac App Store.
2. Open the **Userscripts** app once from your **Applications** folder to finish initial setup and confirm your scripts folder location.

### 2. Enable Userscripts & Allow Access to YouTube
1. Open **Safari**, click **Safari → Settings → Extensions** in the top menu bar, and check the box next to **Userscripts**.
2. Go to [youtube.com](https://www.youtube.com).
3. Click the **Userscripts** icon in Safari's top toolbar and select **Always Allow on This Website** (or allow access on all websites).

### 3. Download & Install the Font in Font Book
> **Important:** You must install the font on your Mac first—otherwise, Safari won't recognize the font name and the script will fall back to a default font.

1. Download the custom font by **[clicking here](https://github.com/napp-3r/YouTube-Video-Title-Font-Fix-for-Safari-MacOS/blob/main/YouTubeSansDarkMedium.otf)**, selecting the `...` in the top right corner and selecting `Download`.
2. Once downloaded, double-click the `YouTubeSansDarkMedium.otf` font file in your Finder and click **Install Font** in the preview window (or drag the font files directly into the **Font Book** app).
3. *(Optional)* If Safari was already open, quit (**Cmd + Q**) and reopen Safari so it detects the newly installed font. Feel free to skip this step if it works for you right away.

### 4. Add & Activate the Script
1. While on YouTube in Safari, click the **Userscripts** icon in the top toolbar and select **Open Extension Page**.

   ![Select Open Extension Page from the Safari toolbar](./open-extension-page.png)

2. In the editor that opens, click the **`+`** button and choose **New JS** (or **New Javascript**).
3. Copy the code from [`YouTube-Title-Font-Plugin.js`](./YouTube-Title-Font-Plugin.js) and paste it into the editor, replacing the default template.
4. Make sure the `CUSTOM_FONT` line matches the exact font family name shown in **Font Book**.
5. Press **Cmd + S** (or click **Save**).
6. Refresh your YouTube tab (**Cmd + R**) — and boom, you're done!

---

## Using a Different Font

To switch to any other font installed on your Mac, open **Font Book**, copy the exact font family name, and update line 14 in the script:

```javascript
const CUSTOM_FONT = '"Your Font Name", serif';
