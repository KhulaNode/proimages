// Choose a representative frame instead of displaying the opening frame.
for (const video of document.querySelectorAll('.studio-videos video, .branding-media video')) {
  const capture = () => {
    if (!video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    try {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      video.poster = canvas.toDataURL('image/jpeg', .86);
    } catch {
      // Keep the decoded video frame as a fallback.
    }
  };
  const seek = () => {
    if (!Number.isFinite(video.duration) || video.duration <= 0) return;
    video.addEventListener('seeked', capture, { once: true });
    const requested = Number(video.dataset.thumbnailTime);
    video.currentTime = Math.min(Math.max(0, video.duration - .05), Number.isFinite(requested) ? requested : Math.min(video.duration * .25, 4));
  };
  if (video.readyState >= 1) seek();
  else video.addEventListener('loadedmetadata', seek, { once: true });
}
