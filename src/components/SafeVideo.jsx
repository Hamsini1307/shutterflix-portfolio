import React, { useEffect, useImperativeHandle, useRef } from "react";

/**
 * SafeVideo: Streams HTML5 video cleanly inside Chromium/SPAs without
 * zombie HTTP Range connections, redundant .play() storms, or autoplay stalls.
 */
const SafeVideo = React.forwardRef(function SafeVideo(
  {
    src,
    poster,
    muted = false,
    loop = false,
    controls = false,
    controlsList,
    autoPlay = true,
    playsInline = true,
    preload = "auto",
    className = "",
    onEnded,
    onFirstFrame,
    onAutoplayMuted,
    onError,
  },
  forwardedRef
) {
  const videoRef = useRef(null);
  const startedRef = useRef(false);
  const userPausedRef = useRef(false);

  useImperativeHandle(forwardedRef, () => videoRef.current, []);

  // Reset per-source playback guards and immediately abort range socket on unmount/change
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !src) return undefined;

    startedRef.current = false;
    userPausedRef.current = false;

    // Restore src if React 18 StrictMode cleanup removed it on simulated unmount
    if (el.getAttribute("src") !== src) {
      el.setAttribute("src", src);
    }
    el.muted = muted;

    let cancelled = false;
    const tryStart = async () => {
      if (cancelled || !autoPlay || startedRef.current || userPausedRef.current) return;
      try {
        await el.play();
        if (!cancelled) startedRef.current = true;
      } catch (err) {
        if (cancelled) return;
        if (err?.name === "NotAllowedError" && !el.muted) {
          el.muted = true;
          onAutoplayMuted?.(true);
          try {
            await el.play();
            if (!cancelled) startedRef.current = true;
          } catch {
            // Browser requires direct user tap on play control
          }
        }
      }
    };

    tryStart();

    return () => {
      cancelled = true;
      el.pause();
      el.removeAttribute("src");
      el.load();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    const el = videoRef.current;
    if (el) el.muted = muted;
  }, [muted]);

  const handleCanPlay = () => {
    const el = videoRef.current;
    if (!el || !autoPlay || startedRef.current || userPausedRef.current) return;
    el.play()
      .then(() => {
        startedRef.current = true;
      })
      .catch((err) => {
        if (err?.name === "NotAllowedError" && !el.muted) {
          el.muted = true;
          onAutoplayMuted?.(true);
          el.play()
            .then(() => {
              startedRef.current = true;
            })
            .catch(() => {});
        }
      });
  };

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted={muted}
      loop={loop}
      controls={controls}
      controlsList={controlsList}
      autoPlay={autoPlay}
      playsInline={playsInline}
      preload={preload}
      onCanPlay={handleCanPlay}
      onPlaying={() => {
        startedRef.current = true;
        userPausedRef.current = false;
        onFirstFrame?.();
      }}
      onPlay={() => {
        userPausedRef.current = false;
      }}
      onPause={(e) => {
        if (!e.currentTarget.ended) {
          userPausedRef.current = true;
        }
      }}
      onEnded={onEnded}
      onError={onError}
      className={className}
      style={{ transform: "translateZ(0)" }}
    />
  );
});

export default SafeVideo;
