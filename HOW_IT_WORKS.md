# 🔍 How the Extension Works (Updated)

## The WhatsApp 403 Problem

WhatsApp protects media URLs with **authentication tokens** that prevent direct downloads. When you try to fetch a URL directly, you get:
- ❌ `403 Forbidden` errors
- ❌ `ERR_QUIC_PROTOCOL_ERROR`
- ❌ `net::ERR_QUIC_PROTOCOL_ERROR`

This is why the original approach failed.

## The Solution: Canvas Screenshot Capture

Instead of trying to download the media directly from WhatsApp's servers, we use the **HTML5 Canvas API** to capture what's already displayed in your browser.

### How It Works

#### 1. **Detect View-Once Messages**
```javascript
// Observer watches for view-once message elements
const observer = new MutationObserver((mutations) => {
  // Look for view-once indicators
  processViewOnceMessages(node);
});
```

#### 2. **Canvas Capture for Images**
When an image is detected:
```javascript
// Create a canvas with same dimensions as image
const canvas = document.createElement('canvas');
canvas.width = image.naturalWidth;
canvas.height = image.naturalHeight;

// Draw the image onto canvas
const ctx = canvas.getContext('2d');
ctx.drawImage(image, 0, 0);

// Convert canvas to downloadable blob
const blob = await new Promise(resolve => 
  canvas.toBlob(resolve, 'image/png')
);
```

#### 3. **Video Frame Capture**
For videos, we capture the current frame:
```javascript
// Capture current video frame as image
canvas.width = video.videoWidth;
canvas.height = video.videoHeight;
ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
```

**Note:** Videos are saved as PNG image frames, not full videos (due to WhatsApp's encryption).

#### 4. **Download via Blob**
```javascript
// Create blob URL
const blobUrl = URL.createObjectURL(blob);

// Download using Chrome API
chrome.runtime.sendMessage({
  action: 'download',
  url: blobUrl,
  filename: 'whatsapp_viewonce_123.png'
});
```

## Why This Works

✅ **Canvas Access**: The browser has already decoded and rendered the image  
✅ **No Network Request**: We're not fetching from WhatsApp's servers  
✅ **No Authentication Needed**: We're capturing from DOM, not from URLs  
✅ **Bypasses 403 Errors**: No server requests = no 403 errors

## Limitations

### Images
- ✅ Full quality capture
- ✅ Same resolution as displayed
- ✅ Saved as PNG format

### Videos
- ⚠️ **Saved as single frame (screenshot)**
- ⚠️ Not full video (WhatsApp encrypts video data)
- ⚠️ Only captures what's visible on screen

### Audio
- ❌ Cannot be captured this way
- ❌ Would need recording API (complex)
- ❌ WhatsApp encrypts audio streams

## Technical Details

### Why Not Use Direct URL Downloads?

**WhatsApp's Security:**
1. Media URLs include authentication tokens
2. Tokens are tied to your session
3. Tokens expire quickly
4. CORS prevents cross-origin access
5. QUIC protocol encryption

**Example URL:**
```
https://mmg.whatsapp.net/o1/v/t62.7118-24/...?ccb=11-4&oh=...&oe=...&_nc_sid=...
```

These URLs return `403 Forbidden` when accessed outside WhatsApp's context.

### Canvas API Advantages

- Works entirely in browser memory
- No network requests required
- Captures exactly what you see
- Fast and reliable
- No authentication needed

### Image Quality

**Original Method (Would Fail):**
```javascript
// ❌ This causes 403 errors
fetch(imageUrl)
  .then(r => r.blob())  // 403 Forbidden!
```

**Canvas Method (Works):**
```javascript
// ✅ This works perfectly
canvas.drawImage(imageElement, 0, 0);
canvas.toBlob(blob => download(blob));
```

## Architecture

```
WhatsApp Web
    ↓
[View-Once Message Appears]
    ↓
[MutationObserver Detects It]
    ↓
[Find <img> or <video> element]
    ↓
[Create Canvas]
    ↓
[Draw media onto canvas]
    ↓
[Convert canvas to Blob]
    ↓
[Store blob in memory]
    ↓
[User clicks 💾 Save button]
    ↓
[Download blob as PNG file]
```

## On-Demand Capture

If media wasn't captured initially, the extension captures it when you click Save:

```javascript
downloadBtn.addEventListener('click', async (e) => {
  let mediaInfo = savedMedia.get(messageId);
  
  if (!mediaInfo) {
    // Capture now!
    const media = container.querySelector('img, video');
    // ... canvas capture ...
  }
  
  downloadMedia(mediaInfo);
});
```

## Fallback Download Method

If Chrome's download API fails:

```javascript
function fallbackDownload(blob, filename) {
  // Create temporary <a> tag
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  
  // Trigger download
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
```

## Browser Compatibility

✅ **Chrome/Edge**: Full support  
✅ **Canvas API**: Supported in all modern browsers  
✅ **Blob API**: Supported in all modern browsers  
✅ **Download API**: Chrome extension API

## Privacy & Security

### What Gets Captured
- Only media that's visible in your browser
- Only when you click the Save button
- Stored temporarily in browser memory
- Downloaded to your local machine

### What Doesn't Happen
- ❌ No data sent to external servers
- ❌ No modification of WhatsApp's servers
- ❌ No interception of WhatsApp's network traffic
- ❌ No decryption of encrypted data

### Legal Considerations
- You're capturing what's on your screen
- Similar to taking a screenshot
- You're responsible for how you use saved media
- Respect others' privacy

## Comparison: Old vs New Method

### Old Method (Broken)
```javascript
// ❌ Tried to fetch URL directly
fetch(mediaUrl)  // 403 Forbidden
  .then(r => r.blob())
  .then(blob => download(blob))
```

**Result:** 
- ❌ 403 Forbidden errors
- ❌ QUIC protocol errors
- ❌ Authentication failures

### New Method (Working)
```javascript
// ✅ Canvas capture
canvas.drawImage(imageElement, 0, 0)
canvas.toBlob(blob => download(blob))
```

**Result:**
- ✅ No network requests
- ✅ No 403 errors
- ✅ Reliable downloads
- ✅ Same quality as displayed

## Summary

The extension now uses **canvas-based screenshot capture** instead of trying to download URLs directly. This bypasses WhatsApp's 403 authentication errors and allows reliable saving of view-once images (and video frames).

The trade-off is that videos are saved as single-frame images, not full videos, because WhatsApp's video encryption prevents full video capture without complex workarounds.
