# 📱 WhatsApp View Once Saver

A Chrome extension that allows you to view and save WhatsApp "view once" messages (images, videos, and audio) as normal messages.

## ✨ Features

- 💾 **Save View-Once Media**: Capture images and video frames sent as view-once messages
- 🔍 **Canvas-Based Capture**: Uses screenshot technology to bypass WhatsApp's 403 errors
- 📥 **Easy Download**: One-click download button for all captured media
- 🎨 **Clean UI**: Beautiful popup interface with statistics tracking
- ⚙️ **Customizable Settings**: Enable/disable the extension and auto-save features
- 📊 **Statistics**: Track how many media files you've saved

## 📝 Important Notes

**What Works:**
- ✅ **Images**: Full quality capture, saved as PNG
- ✅ **Videos**: Captured as single frame image (screenshot of current frame)

**Limitations:**
- ⚠️ **Videos**: Only current frame is saved, not full video (due to WhatsApp encryption)
- ❌ **Audio**: Cannot be captured with this method

## 🚀 Installation

### Method 1: Load Unpacked Extension (Developer Mode)

1. **Download the Extension**
   - Download or clone this repository to your computer
   - Extract the files to a folder (e.g., `WhatsApp-View-Once-Saver`)

2. **Create Icons** (Required before installation)
   - Open `create_icons.html` in your browser
   - Download all three icon files (icon16.png, icon48.png, icon128.png)
   - Place the downloaded icons in the extension folder

3. **Open Chrome Extensions Page**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Or click: Menu (⋮) → More Tools → Extensions

4. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

5. **Load the Extension**
   - Click "Load unpacked"
   - Select the folder containing the extension files
   - The extension should now appear in your extensions list

6. **Pin the Extension** (Optional)
   - Click the puzzle icon (🧩) in the Chrome toolbar
   - Find "WhatsApp View Once Saver"
   - Click the pin icon to keep it visible

## 📖 How to Use

1. **Open WhatsApp Web**
   - Navigate to https://web.whatsapp.com
   - Log in with your WhatsApp account

2. **View View-Once Messages**
   - When you receive a view-once message, it will be detected automatically
   - The extension adds a **💾 Save** button to the message

3. **Save the Media**
   - Click the **💾 Save** button
   - Choose where to save the file
   - The media is now saved to your computer!

4. **Manage Settings**
   - Click the extension icon in Chrome toolbar
   - Toggle features on/off:
     - **Enable Extension**: Turn the extension on/off
     - **Auto-Save Media**: Automatically save all view-once media
   - View statistics of saved media
   - Clear saved data if needed

## 🛠️ How It Works

The extension uses **canvas-based screenshot capture** to save view-once media:

1. **Content Script Injection**: Monitors WhatsApp Web for view-once messages
2. **DOM Observation**: Detects when view-once messages are added to the page
3. **Canvas Capture**: Uses HTML5 Canvas API to capture displayed media (bypasses WhatsApp's 403 errors)
4. **Blob Creation**: Converts canvas to downloadable PNG blob
5. **Download API**: Uses Chrome's download API to save files locally

**Why Canvas?** WhatsApp protects media URLs with authentication tokens that cause 403 Forbidden errors. Canvas capture works because it screenshots what's already displayed in your browser, requiring no server requests.

## ⚠️ Important Notes

### Privacy & Ethics
- This extension is for **personal use only**
- Respect people's privacy and the intention behind view-once messages
- Only use this for legitimate purposes (e.g., saving important information)
- Do not share saved media without the sender's consent

### Technical Limitations
- Works only with **WhatsApp Web** (not mobile app)
- **Videos are saved as single-frame images**, not full videos (WhatsApp encrypts video streams)
- **Audio cannot be captured** with canvas method
- Images are saved as PNG (not original JPEG/format)
- Extension must be loaded when viewing the message

### Legal Disclaimer
- This extension is provided "as-is" without any warranties
- Users are responsible for complying with local laws and WhatsApp's Terms of Service
- The developers are not responsible for any misuse of this extension

## 🔧 Troubleshooting

### Extension Not Working
1. Make sure Developer Mode is enabled
2. Refresh WhatsApp Web page after installing
3. Check that the extension is enabled in `chrome://extensions/`
4. Try disabling and re-enabling the extension

### Save Button Not Appearing
1. Refresh the WhatsApp Web page
2. Check extension settings (click extension icon)
3. Make sure "Enable Extension" is toggled on
4. Try viewing the message again

### Download Not Starting
1. Check Chrome's download permissions
2. Make sure popup blocker is not interfering
3. Try a different download location
4. Check browser console for errors (F12)

### Icons Not Showing
1. Make sure you created the icon files using `create_icons.html`
2. Place all three icons (16, 48, 128) in the extension folder
3. Reload the extension in `chrome://extensions/`

## 📂 File Structure

```
WhatsApp-View-Once-Saver/
├── manifest.json          # Extension configuration
├── content.js            # Main content script
├── injected.js           # Script injected into WhatsApp Web
├── background.js         # Background service worker
├── popup.html            # Extension popup interface
├── popup.js              # Popup functionality
├── styles.css            # Custom styles for buttons
├── create_icons.html     # Icon generator
├── icon16.png           # 16x16 icon
├── icon48.png           # 48x48 icon
├── icon128.png          # 128x128 icon
└── README.md            # This file
```

## 🔄 Updates

To update the extension:
1. Download the latest version
2. Replace old files with new ones
3. Go to `chrome://extensions/`
4. Click the refresh icon (🔄) on the extension card

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

## 📝 Version History

### v1.0.0 (Initial Release)
- Basic view-once message detection
- Media capture and storage
- Download functionality
- Settings popup
- Statistics tracking

## 📧 Support

If you encounter issues:
1. Check the Troubleshooting section
2. Open browser console (F12) to see error messages
3. Make sure you're using the latest version of Chrome

## ⚖️ License

This project is for educational purposes. Use responsibly and ethically.

---

**Remember**: With great power comes great responsibility. Use this tool wisely and respect others' privacy! 🙏
