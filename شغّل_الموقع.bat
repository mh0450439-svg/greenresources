@echo off
title Green Resources - تشغيل الموقع
cd /d "D:\امجد\الموقع\greenresources-fixed"
echo ===========================================
echo جاري تشغيل خادم موقع Green Resources...
echo ===========================================
start http://localhost:8082
npm run dev
pause
