const puppeteer = require('puppeteer-core');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

async function recordVideo() {
  const outputVideo = path.join(__dirname, '..', 'wedding_invitation_video.mp4');
  const audioTrack = path.join(__dirname, '..', 'public', 'audio', 'wedding-song.m4a');
  const framesDir = path.join(__dirname, 'frames');

  // Clean / create frames directory
  if (fs.existsSync(framesDir)) {
    fs.rmSync(framesDir, { recursive: true, force: true });
  }
  fs.mkdirSync(framesDir, { recursive: true });

  console.log('Target video output:', outputVideo);
  console.log('Frames directory:', framesDir);
  console.log('Audio track:', audioTrack);

  // Launch Google Chrome in headless mode with WebGL
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--enable-webgl',
      '--hide-scrollbars',
      '--force-device-scale-factor=2',
      '--window-size=480,854',
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 480, height: 854, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Hide scrollbar globally
  await page.addStyleTag({
    content: `
      ::-webkit-scrollbar { display: none !important; width: 0 !important; }
      * { -ms-overflow-style: none !important; scrollbar-width: none !important; }
    `,
  });

  const client = await page.target().createCDPSession();

  let latestFrameBuffer = null;
  let isCapturing = true;
  let frameIndex = 0;

  client.on('Page.screencastFrame', async ({ data, sessionId }) => {
    latestFrameBuffer = Buffer.from(data, 'base64');
    try {
      await client.send('Page.screencastFrameAck', { sessionId });
    } catch (_) {}
  });

  await client.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 92,
    everyNthFrame: 1,
  });

  // Capture loop at 30 fps
  const frameIntervalMs = 1000 / 30; // 33.33ms
  const pumpTimer = setInterval(() => {
    if (!isCapturing) return;
    if (latestFrameBuffer) {
      const filename = `frame_${String(frameIndex).padStart(5, '0')}.jpg`;
      fs.writeFileSync(path.join(framesDir, filename), latestFrameBuffer);
      frameIndex++;
    }
  }, frameIntervalMs);

  console.log('Recording started at 30 fps...');
  const recordStartTime = Date.now();

  // In-page smooth scroll helper using requestAnimationFrame (zero IPC overhead)
  const smoothScrollInPage = async (targetY, durationMs) => {
    await page.evaluate(
      (destY, duration) => {
        return new Promise((resolve) => {
          const startY = window.scrollY;
          const diff = destY - startY;
          const startTime = performance.now();

          function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // easeInOutCubic
            const ease =
              progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            window.scrollTo(0, startY + diff * ease);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              resolve();
            }
          }
          requestAnimationFrame(step);
        });
      },
      targetY,
      durationMs
    );
  };

  // ─── SCENE 1: Leather Wax Seal Envelope (0.0s - 1.5s) ───
  console.log('Scene 1: Wax seal envelope...');
  await new Promise((r) => setTimeout(r, 1500));

  // ─── SCENE 2: Tap Wax Seal & 3D Unfold (1.5s - 3.7s) ───
  console.log('Scene 2: Opening wax seal...');
  await page.mouse.click(240, 427);
  await new Promise((r) => setTimeout(r, 2200));

  // ─── SCENE 3: Hero Plaque & Arabic Bismillah (3.7s - 6.5s) ───
  console.log('Scene 3: Cover plaque, Bismillah & couple names...');
  await new Promise((r) => setTimeout(r, 2800));

  // ─── SCENE 4: Schedule Event Cards (6.5s - 10.6s) ───
  console.log('Scene 4: Scrolling to Schedule Cards...');
  await smoothScrollInPage(980, 700);
  await new Promise((r) => setTimeout(r, 1000));

  console.log('Switching to Dinner card...');
  const nextBtn = await page.$('button[aria-label="Next event card"]');
  if (nextBtn) {
    await nextBtn.click();
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Switching to Celebration card...');
    await nextBtn.click();
    await new Promise((r) => setTimeout(r, 1200));
  }

  // ─── SCENE 5: Live Countdown (10.6s - 13.0s) ───
  console.log('Scene 5: Scrolling to Countdown Timer...');
  await smoothScrollInPage(1520, 700);
  await new Promise((r) => setTimeout(r, 1700));

  // ─── SCENE 6: Venue & 360° Panorama Tour (13.0s - 16.5s) ───
  console.log('Scene 6: Scrolling to Venue...');
  await smoothScrollInPage(2220, 700);
  await new Promise((r) => setTimeout(r, 700));

  console.log('Interacting with 360 panorama...');
  await page.evaluate(() => {
    return new Promise((resolve) => {
      const canvas = document.querySelector('#venue canvas');
      if (!canvas) return resolve();
      const rect = canvas.getBoundingClientRect();
      const startX = rect.left + rect.width / 2;
      const startY = rect.top + rect.height / 2;

      canvas.dispatchEvent(new MouseEvent('mousedown', { clientX: startX, clientY: startY, bubbles: true }));
      let count = 0;
      const timer = setInterval(() => {
        count++;
        canvas.dispatchEvent(new MouseEvent('mousemove', { clientX: startX - count * 10, clientY: startY, bubbles: true }));
        if (count >= 15) {
          clearInterval(timer);
          canvas.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
          resolve();
        }
      }, 35);
    });
  });
  await new Promise((r) => setTimeout(r, 600));

  // Click venue photo 2
  const venueThumbnails = await page.$$('#venue button.group');
  if (venueThumbnails.length >= 2) {
    console.log('Clicking venue photo 2 (Royal Stage)...');
    await venueThumbnails[1].click();
    await new Promise((r) => setTimeout(r, 1200));
  }

  // ─── SCENE 7A: Couple Royal Portrait (16.5s - 19.0s) ───
  console.log('Scene 7A: Scrolling to Couple Royal Portrait...');
  await smoothScrollInPage(3220, 700);
  await new Promise((r) => setTimeout(r, 1800));

  // ─── SCENE 7B: Sacred Quran Verses Plaque (19.0s - 22.4s) ───
  console.log('Scene 7B: Scrolling to Sacred Quran Verses Plaque...');
  await smoothScrollInPage(3910, 600);
  await new Promise((r) => setTimeout(r, 2800));

  // ─── SCENE 8: Closing Blessings & Watermark (22.4s - 26.2s) ───
  console.log('Scene 8: Scrolling to Closing Blessings...');
  await smoothScrollInPage(4620, 600);
  await new Promise((r) => setTimeout(r, 3200));

  // Stop capturing
  const totalElapsed = (Date.now() - recordStartTime) / 1000;
  console.log(`Ending recording. Total elapsed time: ${totalElapsed.toFixed(2)}s`);
  isCapturing = false;
  clearInterval(pumpTimer);

  await client.send('Page.stopScreencast');
  await browser.close();

  console.log(`Saved ${frameIndex} frames to ${framesDir}.`);
  console.log('Encoding MP4 with FFmpeg and muxing audio...');

  const durationSec = frameIndex / 30;
  const fadeStart = Math.max(0, durationSec - 2.5).toFixed(1);

  const ffmpegCmd = [
    '/opt/homebrew/bin/ffmpeg',
    '-y',
    '-framerate', '30',
    '-i', path.join(framesDir, 'frame_%05d.jpg'),
    '-i', audioTrack,
    '-filter_complex', `"[1:a]afade=t=in:ss=0:d=0.8,afade=t=out:st=${fadeStart}:d=2.5[a]"`,
    '-map', '0:v',
    '-map', '"[a]"',
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-profile:v', 'high',
    '-preset', 'slow',
    '-crf', '18',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    '-movflags', '+faststart',
    `"${outputVideo}"`,
  ].join(' ');

  console.log('Running FFmpeg:', ffmpegCmd);
  execSync(ffmpegCmd, { stdio: 'inherit' });

  // Clean up frames directory
  fs.rmSync(framesDir, { recursive: true, force: true });

  // Copy to public directory as well
  const publicVideo = path.join(__dirname, '..', 'public', 'wedding_invitation_video.mp4');
  fs.copyFileSync(outputVideo, publicVideo);

  console.log('Video recording complete! File saved at:', outputVideo);
  console.log('Video copied to public directory at:', publicVideo);
}

recordVideo().catch((err) => {
  console.error('Recording error:', err);
  process.exit(1);
});
