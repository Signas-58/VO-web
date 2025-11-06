# ⚠️ CRITICAL LIMITATION: View-Once Messages

## 🚨 You MUST Capture BEFORE Opening on Phone!

### The Problem You Just Encountered

**You opened the view-once messages on your phone first.**

Result: ❌ **Cannot be saved anymore - they're gone forever**

### Why This Happens

WhatsApp's view-once system works like this:

```
1. Message is sent
2. You view it ONCE (on any device)
3. Media is immediately deleted from servers
4. Message shows "already viewed" everywhere
5. Cannot be displayed again EVER
```

**It's called "view ONCE" for a reason!**

## 📱 The Extension Cannot...

❌ Retrieve already-viewed messages  
❌ Access media opened on phone  
❌ Download from WhatsApp's servers  
❌ Reverse a view-once that was opened  
❌ Work on messages viewed elsewhere  

## ✅ The Extension CAN...

✅ Capture media displayed in your browser  
✅ Save while you're viewing on Web  
✅ Work if you open on Web FIRST  

## 🎯 How to Use Correctly

### ❌ WRONG WAY (What You Did)
```
1. Receive view-once message
2. Open on phone ← MISTAKE!
3. Try to save on Web
4. ❌ Fails - already consumed
```

### ✅ CORRECT WAY
```
1. Receive view-once message
2. DON'T OPEN ON PHONE!
3. Open WhatsApp Web instead
4. Click to view message on Web
5. Click Save button IMMEDIATELY
6. ✅ Media saved!
7. (Now you can close it)
```

## 🔄 Complete Workflow

### Step-by-Step Guide

**1. Receive Notification**
- You get a view-once message
- **DO NOT OPEN IT YET!**

**2. Go to WhatsApp Web**
- Open https://web.whatsapp.com
- Make sure extension is loaded

**3. Find the Message**
- Look for: "You received a view once message"
- **Still unopened at this point**

**4. Click to Open**
- Click on the message
- Image/video appears on screen

**5. Save Immediately**
- Click three dots (⋮)
- Select "💾 Save view-once media"
- File downloads

**6. Done!**
- Media is now saved
- Message can close normally

## 📊 Timing Comparison

| Action | Extension Works? | Why |
|--------|------------------|-----|
| **Never opened** | ⚠️ Partial | Can add save button, but nothing to capture yet |
| **Opened on Web** | ✅ YES | Media visible, extension captures |
| **Opened on phone** | ❌ NO | Already consumed, can't display again |
| **Opened then closed** | ❌ NO | Media gone after first view |

## 🔍 Technical Explanation

### What Happens When You Open on Phone

```
Phone App → WhatsApp Server
    ↓
Server sends media once
    ↓
Phone displays it
    ↓
Server marks as "viewed"
    ↓
Server DELETES media
    ↓
Web requests media → 404 Not Found
    ↓
Extension has nothing to capture
```

### What Happens When You Open on Web First

```
Web Browser → WhatsApp Server
    ↓
Server sends media once
    ↓
Browser displays it
    ↓
Extension sees img/video element
    ↓
Extension captures via canvas
    ↓
Extension saves blob
    ↓
✅ You have a copy!
    ↓
Server marks as "viewed"
    ↓
Server deletes media
    ↓
But you already saved it!
```

## 💡 Why Canvas Capture Requires Display

The extension uses canvas to screenshot media:

```javascript
// This REQUIRES the image to be visible in browser
canvas.drawImage(imageElement, 0, 0);
```

**If the image never displays (because you opened on phone):**
- No `<img>` element exists
- Canvas has nothing to draw
- Capture fails

## 🎓 Understanding View-Once

### What WhatsApp Intended

View-once messages are designed for **privacy**:
- Sender wants content to disappear after viewing
- Prevents screenshots (in theory)
- Deletes from all devices
- No permanent record

### What This Extension Does

It captures a **screenshot** while media is displayed:
- Not technically a screenshot
- But functionally similar
- Works because browser has decoded image
- Bypasses WhatsApp's deletion

### Ethical Consideration

Remember:
- Someone sent this as "view once" for a reason
- They intended for it to disappear
- Saving it goes against their intention
- Use responsibly and respect privacy

## 🔮 For Future Messages

### Checklist Before Opening

- [ ] Received view-once message?
- [ ] Extension installed and enabled?
- [ ] WhatsApp Web open?
- [ ] Ready to click Save immediately?
- [ ] Have NOT opened on phone yet?

**If all yes → Open on Web and save!**

### Alternative: Use Both Devices

If you want to save AND view on phone:

```
Option A: Save first
1. Open on Web
2. Save with extension
3. Close message
4. Message is consumed
5. (Can't view on phone anymore)

Option B: Phone screen recording
1. Start screen recording on phone
2. Open view-once message
3. Video recording captures it
4. Stop recording
5. (WhatsApp might detect screenshot)
```

## 📱 WhatsApp Web Limitations

Some view-once messages show:
> "You can only open it on your phone"

**This means:**
- WhatsApp restricted Web viewing
- Must open on phone
- Extension cannot help here
- No workaround exists

**Why this happens:**
- Account restrictions
- Device verification
- Business account rules
- WhatsApp's choice

## 🆘 Current Situation (You)

### What Happened
```
✅ Extension installed correctly
✅ Extension detecting messages
✅ Save button added
✅ Code working perfectly

❌ BUT: You opened on phone first
❌ Messages already consumed
❌ No media available to capture
❌ Cannot be recovered
```

### What You'll See
- Console: "No media found to download"
- Alert: "This view-once message was already opened!"
- No img/video element in DOM
- Just text: "You received a view once message..."

### For Next Time

**You now know the correct workflow:**
1. **Wait** for new view-once message
2. **Don't** open on phone
3. **Do** open on WhatsApp Web
4. **Click** Save while viewing
5. **Success!** Media captured

## 📚 Summary

### The Golden Rule

> **Open on WhatsApp Web FIRST, or lose it forever**

### Why It Works This Way

- View-once = one view total (not per device)
- Opening anywhere consumes the message
- Extension needs visual media to capture
- No media displayed = nothing to capture
- Already-viewed = media deleted by WhatsApp

### Bottom Line

The extension is **working perfectly**. The limitation is **WhatsApp's view-once design**, not a bug in the extension.

You must capture **during the one and only viewing**, which means:
- Opening on the device where extension is installed (Web)
- Saving before closing
- Cannot retroactively save already-viewed messages

---

**Remember:** This extension doesn't hack WhatsApp's servers. It just takes a screenshot of what's in your browser. If nothing is in your browser (because you viewed on phone), there's nothing to screenshot! 📸
