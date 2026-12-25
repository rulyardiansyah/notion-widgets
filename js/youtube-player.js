// YouTube refuses to play (error 153) when the page around the player sends no Referer.
// Pages opened from disk (file:) or as data:/blob: never send one, so link to the video instead.
const CAN_EMBED = !/^(file|data|blob):$/.test(location.protocol);

function showVideo(player, id, title) {
  if (CAN_EMBED) {
    // No autoplay param: YouTube blocks it on live streams ("live stream not available").
    const src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;
    player.innerHTML = `<iframe src="${src}" title="${title}" allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    return;
  }
  player.innerHTML = `<a class="player-link" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"
    style="background-image: url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)"><span class="btn primary">Watch on YouTube</span></a>`;
}
