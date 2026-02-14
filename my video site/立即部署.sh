#!/bin/bash

echo "========================================"
echo "  NextFolio - Vercel 立即部署"
echo "========================================"
echo ""

echo "[1/3] 添加所有文件到 Git..."
git add .

echo ""
echo "[2/3] 提交更改..."
git commit -m "修复 Vercel API 格式 - 紧急修复"

echo ""
echo "[3/3] 推送到 GitHub..."
git push

echo ""
echo "========================================"
echo "  部署完成！"
echo "========================================"
echo ""
echo "Vercel 会自动检测到更新并重新部署"
echo "请等待 1-2 分钟后访问你的网站"
echo ""
echo "如果还是 404，请："
echo "1. 访问 https://vercel.com/"
echo "2. 进入你的项目"
echo "3. 点击 Settings > Environment Variables"
echo "4. 确认 GITHUB_TOKEN 和 GITHUB_USERNAME 已配置"
echo "5. 点击 Deployments > Redeploy"
echo ""
