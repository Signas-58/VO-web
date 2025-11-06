# 🚀 Quick Installation Guide

## Step 1: Generate Icons

You need to create icon files before loading the extension. Choose one method:

### Option A: Using Python (Recommended)
```bash
pip install Pillow
python generate_icons.py
```

### Option B: Using HTML
1. Open `create_icons.html` in your browser
2. Click to download each icon (icon16.png, icon48.png, icon128.png)
3. Save them in the extension folder

### Option C: Manual Creation
Create three PNG files (16x16, 48x48, 128x128) with any design and name them:
- icon16.png
- icon48.png
- icon128.png

## Step 2: Load Extension in Chrome

1. **Open Chrome Extensions**
   - Go to `chrome://extensions/`
   - Or Menu → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle the switch in the top-right corner

3. **Load Unpacked**
   - Click "Load unpacked" button
   - Select this folder (VO)
   - Extension will appear in your list

4. **Pin Extension** (Optional)
   - Click puzzle icon 🧩 in toolbar
   - Find "WhatsApp View Once Saver"
   - Click pin icon 📌

## Step 3: Use on WhatsApp Web

1. Go to https://web.whatsapp.com
2. View-once messages will show a **💾 Save** button
3. Click to save the media!

## ✅ Verification

The extension is working if you see:
- Green badge on extension icon
- Console message: "WhatsApp View Once Saver: Extension loaded" (press F12)
- Save buttons appear on view-once messages

## ⚠️ Troubleshooting

**No Save Button?**
- Refresh WhatsApp Web (F5)
- Check extension is enabled in chrome://extensions/
- Open extension popup and verify it's ON

**Icons Not Showing?**
- Make sure you created the icon files
- Check all three files exist: icon16.png, icon48.png, icon128.png
- Reload extension: click refresh icon in chrome://extensions/

**Extension Won't Load?**
- Check manifest.json is in the folder
- Look for errors in chrome://extensions/
- Make sure all files are present

## 🎉 You're All Set!

Start saving those view-once messages! Remember to use this responsibly.
