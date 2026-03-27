/* ============================================
   JalSetu — Soil Image Analyzer
   Client-side pixel analysis for moisture estimation
   ============================================ */

/**
 * Analyze a soil image to estimate moisture condition
 * by sampling pixel colors from the uploaded image.
 *
 * Darker, cooler colors → Wet/Moist soil
 * Lighter, warmer colors → Dry soil
 *
 * @param {HTMLImageElement|string} imageSource - Image element or data URL
 * @returns {Promise<{condition: string, confidence: number, avgBrightness: number, avgWarmth: number}>}
 */
async function analyzeSoilImage(imageSource) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = typeof imageSource === 'string' ? new Image() : imageSource;

    function processImage() {
      // Scale down for performance
      const maxSize = 200;
      const scale = Math.min(maxSize / img.naturalWidth, maxSize / img.naturalHeight, 1);
      canvas.width = img.naturalWidth * scale;
      canvas.height = img.naturalHeight * scale;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      const totalPixels = pixels.length / 4;

      let totalBrightness = 0;
      let totalWarmth = 0;
      let totalSaturation = 0;

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];

        // Brightness: weighted average (human perception)
        const brightness = (0.299 * r + 0.587 * g + 0.114 * b);
        totalBrightness += brightness;

        // Warmth: how much red/yellow vs blue
        const warmth = ((r + g * 0.5) - b * 1.5);
        totalWarmth += warmth;

        // Saturation estimate
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        totalSaturation += (max - min) / (max || 1);
      }

      const avgBrightness = totalBrightness / totalPixels;      // 0-255
      const avgWarmth = totalWarmth / totalPixels;                // can be negative
      const avgSaturation = totalSaturation / totalPixels;        // 0-1

      // Decision logic:
      // Dry soil: lighter (higher brightness), warmer colors, lower saturation
      // Wet soil: darker (lower brightness), cooler colors, sometimes higher saturation

      // Normalize brightness to 0-100 scale
      const brightnessScore = (avgBrightness / 255) * 100;

      // Warmth factor (negative = cool/wet, positive = warm/dry)
      const warmthFactor = Math.max(-50, Math.min(50, avgWarmth / 3));

      // Combined score: higher = drier
      let dryScore = brightnessScore * 0.6 + warmthFactor * 0.3 + (1 - avgSaturation) * 30 * 0.1;

      // Clamp between 10 and 90
      dryScore = Math.max(10, Math.min(90, dryScore));

      const isDry = dryScore > 50;

      // Confidence: how far from the midpoint (50)
      const confidence = Math.round(50 + Math.abs(dryScore - 50));

      resolve({
        condition: isDry ? 'dry' : 'wet',
        confidence: Math.min(95, Math.max(55, confidence)),
        avgBrightness: Math.round(avgBrightness),
        avgWarmth: Math.round(avgWarmth),
        dryScore: Math.round(dryScore)
      });
    }

    if (typeof imageSource === 'string') {
      img.onload = processImage;
      img.src = imageSource;
    } else {
      processImage();
    }
  });
}
