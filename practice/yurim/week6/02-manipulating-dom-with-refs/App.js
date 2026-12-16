import { useRef, useState } from "react";

export default function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  function handleClick() {
    const video = videoRef.current;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(() => {
        alert("영상을 재생하지 못했어요. ReTry해주세요.");
      });
    }
  }

  return (
    <section>
      <h1>찰나의 꽃 감상</h1>

      <button type="button" onClick={handleClick}>
        {isPlaying ? "일시정지" : "재생"}
      </button>

      <p>
        <video
          ref={videoRef}
          width="300"
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        >
          <source
            src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
            type="video/mp4"
          />
        </video>
      </p>
    </section>
  );
}
