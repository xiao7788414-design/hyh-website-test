document.querySelectorAll(".home-latest-video").forEach((video) => {
  // Set the initial volume before enabling autoplay; later control changes persist.
  video.volume = 0.5;
  video.defaultMuted = false;
  video.muted = false;
  video.autoplay = true;

  video.play().catch((error) => {
    if (error.name !== "NotAllowedError") return;

    // Browsers may reject audible autoplay. Start silently instead of waiting
    // for a click; the native sound control still restores the 50% volume.
    video.muted = true;
    video.play().catch(() => {
      // Keep native controls available if device settings block all autoplay.
    });
  });
});
