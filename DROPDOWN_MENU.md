# 📋 Dropdown Menu Integration

## New Feature: Save Button in Message Menu

The extension now adds a **"Save view-once media"** option to WhatsApp's message dropdown menu (the three dots).

## How It Works

### For Opened View-Once Messages

1. **Open a view-once message** in WhatsApp Web
2. **Click the three dots (⋮)** on the message
3. **Look for "💾 Save view-once media"** at the top of the menu
4. **Click it** to save the media

### Visual Example

```
Message Menu:
┌──────────────────────────────┐
│ 💾 Save view-once media      │ ← NEW!
├──────────────────────────────┤
│ Reply                        │
│ Forward                      │
│ Star                         │
│ Delete                       │
└──────────────────────────────┘
```

## Detection Methods

The extension uses multiple methods to detect view-once messages:

### 1. Icon Detection
```javascript
[data-icon="view-once"]
[data-icon="view-once-viewed"]
[data-icon="view-once-audio"]
[data-icon="view-once-video"]
```

### 2. Text Detection
- Messages containing "view once" text
- Messages with eye emoji (👁)

### 3. Media Detection
- Images/videos with blob URLs
- Media from WhatsApp's CDN (mmg.whatsapp.net)

## Fallback: Floating Button

If the dropdown menu can't be found, the extension falls back to adding a floating **💾 Save** button directly on the message.

## Important Notes

### ⚠️ Message Must Be Opened First

The view-once message must be **opened and displayed** before you can save it:

```
❌ Unopened: "You received a view once message..."
   → Menu option won't work yet

✅ Opened: Image/video is visible on screen
   → Menu option will capture and save
```

### How to Open View-Once Messages

**On Desktop (WhatsApp Web):**
- View-once messages may show "can only open it on your phone"
- You need to open them on mobile first, or
- If WhatsApp Web allows, click to view them

**Best Practice:**
1. Open message (image appears)
2. Immediately click three dots
3. Select "Save view-once media"
4. Media is captured before it disappears

## Technical Details

### Menu Injection Process

1. Extension detects view-once message
2. Finds WhatsApp's menu button (three dots)
3. Observes for menu opening
4. Injects save option when menu appears
5. Captures media when clicked

### Canvas Capture

When you click save:
```javascript
1. Find media element (img/video)
2. Create canvas
3. Draw media onto canvas
4. Convert to PNG blob
5. Download
```

### Menu Selectors

The extension looks for dropdowns with these selectors:
```css
[role="application"]
[role="menu"]
.menu-dropdown
._3ioEO
._2CSSa
```

(WhatsApp changes these frequently)

## Styling

The save option matches WhatsApp's native menu style:
- Same font family
- Same padding and spacing
- Hover effect on mouseover
- Disk icon (💾) for easy identification

## Troubleshooting

### Menu Option Not Appearing

**Possible Causes:**
1. Message not opened yet
2. WhatsApp changed menu structure
3. Extension needs reload

**Solutions:**
1. Open the view-once message first
2. Reload extension: `chrome://extensions/` → Reload
3. Refresh WhatsApp Web
4. Check console for errors

### "Could not find media to download"

**This means:**
- Message hasn't been opened/viewed yet
- Media hasn't loaded
- Extension couldn't find image/video element

**Solution:**
1. Make sure message is fully opened
2. Wait for image to load
3. Try clicking save again
4. Check if floating button works instead

### Floating Button Shows Instead

**This is normal!** If the extension can't find the dropdown menu button, it adds a floating save button instead. Both methods work the same way.

## Comparison: Dropdown vs Floating

| Feature | Dropdown Menu | Floating Button |
|---------|--------------|-----------------|
| Location | In three-dot menu | On message |
| Visibility | Hidden until menu opened | Always visible |
| WhatsApp Style | Matches perfectly | Styled separately |
| Reliability | Depends on selectors | Always works |

## Console Messages

### Success
```
Save button clicked
✓ On-demand canvas capture: 245678 bytes
✓ Download initiated via Chrome API
```

### Errors
```
No media found to download
→ Message needs to be opened first
```

## Future Improvements

Potential enhancements:
- Auto-detect when message is opened
- Pre-capture media automatically
- Support for audio messages
- Bulk save multiple messages

## FAQ

**Q: Why can't I see the save option?**  
A: The message must be opened/viewed first. Look for the image/video displayed.

**Q: Will this work on mobile?**  
A: No, this is a Chrome extension for WhatsApp Web only.

**Q: Can I save videos?**  
A: Only the current frame as an image. Full videos are encrypted by WhatsApp.

**Q: Does WhatsApp know I'm saving messages?**  
A: No, canvas capture happens locally in your browser.

---

**Remember:** You must open view-once messages before saving them. The extension can only capture media that's currently displayed in your browser!
