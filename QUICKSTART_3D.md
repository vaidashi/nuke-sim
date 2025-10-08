# Quick Start: 3D Visualization & 15 Reactions

## ⚡ 60-Second Setup

```bash
# 1. Install dependencies
bash infrastructure/scripts/install_3d_enhancement.sh

# 2. Start the app
bash infrastructure/scripts/dev.sh

# 3. Open browser
# → http://localhost:3000
```

That's it! 🎉

## 🎮 Try It Now

1. **Toggle to 3D**: Click the **🎮 3D Interactive** button
2. **Rotate**: Click and drag anywhere on the scene
3. **Zoom**: Scroll your mouse wheel
4. **Pan**: Right-click and drag
5. **Explore**: Select different reactions from the menu (15 to choose from!)

## 🔬 New Reactions to Try

**Must-see reactions**:

- **D-T Fusion** (dt-fusion)
  - The workhorse of fusion research
  - Beautiful energy release: 17.6 MeV

- **Boron-11 Proton Fusion** (boron-proton-fusion)
  - The "holy grail" of clean fusion
  - No neutrons, only alpha particles!

- **C-14 Beta Decay** (carbon14-beta-decay)
  - The basis for radiocarbon dating
  - See how carbon becomes nitrogen

- **Pu-239 Fission** (plutonium239-fission)
  - Massive energy release: 207 MeV
  - Multiple neutrons sustain chain reactions

- **CNO Cycle** (carbon-nitrogen-oxygen-cycle)
  - How massive stars burn hydrogen
  - First step of the CNO process

## 🎨 What You'll See

### In 2D Mode
- Colorful particle cards
- Animated energy burst
- Floating particles
- Purple gradient background

### In 3D Mode
- Interactive 3D spheres
- Glowing particle effects
- Rotating camera view
- Real-time animations
- 3D arrow showing reaction flow

## 🎯 Pro Tips

1. **Start in 2D**: Get familiar with the reaction
2. **Switch to 3D**: See it from all angles
3. **Try Auto-Rotate**: Let it spin and watch the beauty
4. **Zoom In**: Get close to individual particles
5. **Compare Reactions**: Switch between reactions to see differences

## 📊 Reaction Categories

```
FUSION (6 reactions)
├─ Stellar: p-p chain, CNO cycle
├─ Terrestrial: D-T fusion
└─ Advanced: He-3/D, Li-6/D, p-B11

FISSION (3 reactions)
├─ Power: U-235, Pu-239
└─ Breeding: Th-232

DECAY (6 reactions)
├─ Alpha: U-238, Ra-226
└─ Beta: n, H-3, C-14
```

## 🚨 Troubleshooting

**3D view not loading?**
```bash
# Reinstall dependencies
cd frontend
npm install
```

**Scene is black?**
- Check browser console for WebGL errors
- Try a different browser (Chrome recommended)
- Update graphics drivers

**Performance issues?**
- Close other browser tabs
- Switch to 2D view for slower devices
- Reduce browser zoom level

## 📚 Learn More

- **Full Docs**: `docs/enhancement-3d-visualization.md`
- **Visual Guide**: `docs/visual-guide.md`
- **Architecture**: `docs/architecture.md`

## 🎓 Educational Use

Perfect for:
- ✅ Physics students learning nuclear reactions
- ✅ Educators demonstrating fusion vs fission
- ✅ Science communicators explaining energy
- ✅ Anyone curious about nuclear physics!

## 🔗 Quick Links

- Frontend: http://localhost:3000
- API Docs: http://localhost:8000/docs
- Health Check: http://localhost:8000/api/v1/reactions

## 💡 Next Steps

1. ✅ Install and run
2. ✅ Try 3D visualization
3. ✅ Explore all 15 reactions
4. 📝 Read detailed docs
5. 🎨 Customize colors/styling
6. 🚀 Deploy to production

---

**Questions?** Check `ENHANCEMENT_SUMMARY.md` for details.

**Feedback?** Open an issue or contribute improvements!

🎉 **Enjoy exploring nuclear reactions in 3D!** 🎉
