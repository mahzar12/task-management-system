# 📥 Node.js Installation Guide for Windows

## Option 1: Direct Download & Install (Recommended)

### Step 1: Download Node.js
1. Open browser and go to: **https://nodejs.org/**
2. You'll see two versions:
   - **LTS** (Long Term Support) - Click this one ✅
   - Current (newer features)
3. Click **LTS** button to download

### Step 2: Install Node.js
1. Double-click the downloaded `.msi` file (usually `node-v20.x.x-x64.msi`)
2. Click **Next** on the Welcome screen
3. Accept the license agreement - Check box and click **Next**
4. Keep default installation path: `C:\Program Files\nodejs`
5. Click **Next**
6. Click **Next** again (install npm and tools)
7. Click **Install** button
8. **Wait for installation to complete** (2-3 minutes)
9. Click **Finish**

### Step 3: Verify Installation
1. Open **PowerShell** (right-click Start menu → Windows PowerShell)
2. Type and press Enter:
```powershell
node --version
npm --version
```

You should see:
```
v20.x.x
9.x.x
```

If you see version numbers, **Node.js is installed successfully!** ✅

---

## Option 2: Using Chocolatey (Advanced)

If you have Chocolatey installed:

```powershell
choco install nodejs
```

---

## Option 3: Using Windows Package Manager

```powershell
winget install OpenJS.NodeJS
```

---

## ⚠️ Important: Restart PowerShell

After installing Node.js, **close and reopen PowerShell** completely:
1. Close all PowerShell windows
2. Open PowerShell again
3. Test with: `node --version`

---

## Troubleshooting Installation

### Issue: "node is not recognized"
- ✅ Restart PowerShell completely
- ✅ Verify installation path: `C:\Program Files\nodejs`
- ✅ Reinstall Node.js if needed

### Issue: Installation blocked by antivirus
- ✅ Temporarily disable antivirus
- ✅ Or add nodejs.org to whitelist
- ✅ Retry installation

### Issue: "Access Denied" during installation
- ✅ Run installer as Administrator
- Right-click .msi file → Run as administrator

---

## Quick Check

After installation, run in PowerShell:

```powershell
Write-Host "Node version:"
node --version

Write-Host "`nNPM version:"
npm --version

Write-Host "`nNPM location:"
npm config get prefix
```

If all show versions, you're good to go! ✅

---

## Next Steps After Installation

Once Node.js is installed:

```powershell
# 1. Navigate to project
cd "C:\Users\hp\OneDrive\Desktop\java prog lang\task-management-system"

# 2. Install dependencies
npm install

# 3. See SETUP_GUIDE.md for next steps
```

---

## Download Links (Direct)

- **Node.js LTS (20.x)**: https://nodejs.org/en/download/
- **Node.js Windows Installer**: https://nodejs.org/dist/v20.x.x/node-v20.x.x-x64.msi

---

**Let me know once Node.js is installed, and we'll continue with the setup! 🚀**
