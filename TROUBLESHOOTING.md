# 🔧 Troubleshooting Guide

## ⚠️ IMPORTANT: Canvas Capture Method

The extension now uses **canvas-based screenshot capture** instead of direct URL downloads. This bypasses WhatsApp's 403 authentication errors.

**What this means:**
- ✅ Images: Full quality, saved as PNG
- ⚠️ Videos: Saved as single frame image (not full video)
- ❌ Audio: Cannot be captured (requires different approach)

## Testing the Download Fix

### Step 1: Reload the Extension
1. Go to `chrome://extensions/`
2. Find "WhatsApp View Once Saver"
3. Click the **Reload** button (🔄)

### Step 2: Open Developer Console
1. Go to https://web.whatsapp.com
2. Press **F12** to open Developer Tools
3. Go to the **Console** tab

### Step 3: Look for These Messages
When the page loads, you should see:
```
WhatsApp View Once Saver: Extension loaded
WhatsApp View Once Saver: Injected script running
WhatsApp View Once Saver: Content script initialized
```

### Step 4: Test Download
1. Find a view-once message (or send one to yourself)
2. You should see a **💾 Save** button
3. Click the Save button
4. Watch the console for these messages:
   ```
   Download button clicked
   Looking for media with ID: [some-id]
   Attempting to download media: [media-info]
   ```

### Expected Behavior
✅ **Success indicators:**
- Console shows "Download initiated successfully"
- File save dialog appears
- File is saved to your Downloads folder

❌ **Error indicators:**
- "No media found to download" alert
- "Download error:" in console
- "Failed to capture blob" warning

## Common Issues & Fixes

### Issue: "No media found to download"
**Cause:** Media wasn't captured when message loaded

**Fix:**
1. Refresh WhatsApp Web (F5)
2. Make sure extension is enabled
3. Try viewing the message again
4. The extension now captures media on-demand when you click Save

### Issue: Download starts but fails
**Cause:** Chrome download permissions issue

**Fix:**
1. Check Chrome's download settings
2. Allow downloads in `chrome://settings/downloads`
3. Check if popup blocker is interfering
4. Try the fallback method (should happen automatically)

### Issue: Button appears but nothing happens
**Cause:** JavaScript error or blob fetch failed

**Fix:**
1. Check console for error messages (F12)
2. Try right-clicking the image → Save Image As
3. Reload the extension
4. Clear browser cache

### Issue: Extension not detecting view-once messages
**Cause:** WhatsApp changed their HTML structure

**Fix:**
1. Report the issue (WhatsApp updates may break detection)
2. Check console for "Captured view-once media" messages
3. Try refreshing the page

## Debug Commands

### Check if extension is loaded:
```javascript
// Run in console
console.log('Extension loaded:', !!window.chrome?.runtime?.id);
```

### Check saved media:
```javascript
// This won't work due to content script isolation,
// but you can check the extension console
```

### Manual download test:
1. Right-click on the media
2. Click "Inspect Element"
3. Find the `<img>` or `<video>` tag
4. Look for the `src` attribute
5. If it starts with `blob:`, the media should be downloadable

## Detailed Logging

The updated extension now logs:
- ✅ When media is captured
- ✅ Blob size and type
- ✅ Download attempts
- ✅ Success/failure messages
- ✅ Fallback download attempts

## Alternative Download Method

If the Save button still doesn't work:

### Method 1: Manual Screenshot
- Press `Windows + Shift + S` for Snipping Tool
- Capture the media
- Save the screenshot

### Method 2: Browser Screenshot
- Right-click the media
- Select "Save image as..." (if available)

### Method 3: Developer Tools
1. Open DevTools (F12)
2. Go to Network tab
3. View the message
4. Look for image/video requests
5. Right-click → "Save as..."

## Reporting Issues

If downloads still don't work, gather this info:
1. Chrome version: `chrome://version/`
2. Console errors (F12 → Console tab)
3. Network tab activity (F12 → Network)
4. Screenshot of the issue

## Permissions Check

Make sure the extension has these permissions:
1. Go to `chrome://extensions/`
2. Click "Details" on the extension
3. Check "Site access" = "On specific sites"
4. Should include: `https://web.whatsapp.com/*`

## Quick Fix Checklist

- [ ] Extension is enabled in chrome://extensions/
- [ ] Extension was reloaded after updating
- [ ] WhatsApp Web page was refreshed
- [ ] Developer console shows no errors
- [ ] Download permissions are allowed
- [ ] Tried clicking Save button multiple times
- [ ] Checked console for error messages

## Still Not Working?

The extension now has **fallback download** built-in:
- If Chrome's download API fails, it automatically tries direct download
- This creates a temporary link and clicks it
- Should work even if download permissions are restricted

Look for this message in console:
```
Using fallback download method
Fallback download completed
```

If you see this, the download should work!
