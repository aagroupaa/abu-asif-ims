#!/bin/bash

echo "🚀 Abu Asif IMS - Easy Deployment Script"
echo "========================================"
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: Please run this script from the inventory-app directory"
    exit 1
fi

echo "✅ Found all project files"
echo ""

# Create a deployment package
echo "📦 Creating deployment package..."
mkdir -p ../abu-asif-ims-deploy
cp -r . ../abu-asif-ims-deploy/
cd ../abu-asif-ims-deploy

echo "✅ Deployment package created in: $(pwd)"
echo ""

echo "🌐 DEPLOYMENT INSTRUCTIONS:"
echo "=========================="
echo ""
echo "1. 📁 Open this folder: $(pwd)"
echo ""
echo "2. 🌍 Go to GitHub.com and sign in with: abuasif537@gmail.com"
echo ""
echo "3. ➕ Create new repository:"
echo "   - Name: abu-asif-ims"
echo "   - Make it PUBLIC"
echo "   - Don't add README"
echo ""
echo "4. 📤 Upload files:"
echo "   - Click 'uploading an existing file'"
echo "   - Drag ALL files from $(pwd)"
echo "   - Commit with message: 'Initial commit'"
echo ""
echo "5. 🚀 Deploy to Vercel:"
echo "   - Go to vercel.com"
echo "   - Sign in with GitHub"
echo "   - Import abu-asif-ims repository"
echo "   - Deploy!"
echo ""
echo "🎉 Your app will be live at: https://abu-asif-ims.vercel.app"
echo ""
echo "📱 All files ready in: $(pwd)"
echo ""

# List all files for verification
echo "📋 Files ready for upload:"
ls -la
echo ""

echo "✨ Ready to deploy! Follow the instructions above."
