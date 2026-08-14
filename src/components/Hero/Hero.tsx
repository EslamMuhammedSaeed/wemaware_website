import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";
import styles from "./Hero.module.scss";
import mainImg from "../../assets/main_image_5.png";
import logo from "../../assets/logo.png";
import productVideo from "../../assets/videos/product-overview.mp4";
import {
  trackApplyForPilotClick,
  trackProductOverviewClick,
  trackProductVideoPlay,
  trackProductVideoProgress,
} from "../../lib/analytics/analytics";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoPlayTrackedRef = useRef(false);
  const trackedProgressRef = useRef<Set<25 | 50 | 100>>(new Set());
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const previewY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const bgGlowScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const handlePlayVideo = async () => {
    if (!videoRef.current) return;

    void trackProductOverviewClick("hero_video_play_button");

    try {
      await videoRef.current.play();
    } catch (error) {
      console.error("The product video could not be played.", error);
    }
  };

  const handleVideoPlay = () => {
    setIsPlaying(true);
    setHasStarted(true);

    if (!videoPlayTrackedRef.current) {
      videoPlayTrackedRef.current = true;

      void trackProductVideoPlay("native_video_controls");
    }
  };

  const handleVideoPause = () => {
    setIsPlaying(false);
  };

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;

    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    const progressPercentage = (video.currentTime / video.duration) * 100;

    const thresholds = [25, 50] as const;

    thresholds.forEach((threshold) => {
      const alreadyTracked = trackedProgressRef.current.has(threshold);

      if (progressPercentage >= threshold && !alreadyTracked) {
        trackedProgressRef.current.add(threshold);

        void trackProductVideoProgress(threshold);
      }
    });
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setHasStarted(false);

    if (!trackedProgressRef.current.has(100)) {
      trackedProgressRef.current.add(100);

      void trackProductVideoProgress(100);
    }

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  const handleVideoError = () => {
    setVideoFailed(true);
    setIsPlaying(false);
    setHasStarted(false);
  };

  return (
    <section className={styles.hero} ref={sectionRef}>
      <motion.div
        className={`${styles.bgGlow} ${styles.glowOne}`}
        style={{ scale: bgGlowScale }}
      />

      <motion.div
        className={`${styles.bgGlow} ${styles.glowTwo}`}
        style={{ scale: bgGlowScale }}
      />

      <Reveal className={styles.heroLogo} variant="fade" immediate delay={200}>
        <img src={logo} alt="WemaWare" />
      </Reveal>

      <h1 className={styles.heading}>
        <TextReveal text="Lending infrastructure for institutions" immediate />

        <br />

        <TextReveal
          text="building the next generation of SME credit"
          highlightWord="SME credit"
          highlightClass={styles.highlight}
          immediate
        />
      </h1>

      <Reveal as="p" className={styles.subtitle} immediate delay={400}>
        WemaWare helps neobanks, fintech lenders, non-deposit taking credit
        providers, MFIs, and trade finance lenders launch and operate SME
        lending with structured origination, configurable underwriting,
        servicing workflows, and portfolio visibility.
      </Reveal>

      <Reveal className={styles.ctaArea} immediate delay={600}>
        <div className={styles.pilotBadge}>
          <span className={styles.pilotBadgeDot} />

          <span>
            Invitation-Only Pilot: <strong>First 25 Early Customers</strong>
          </span>
        </div>

        <div className={styles.buttons}>
          <a
            href="#request-demo"
            className={styles.btnPrimary}
            onClick={() => {
              void trackApplyForPilotClick("hero");
            }}
          >
            Apply for Pilot Access
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          <a
            href="#product-overview"
            className={styles.btnSecondary}
            onClick={() => {
              void trackProductOverviewClick("hero_secondary_cta");
            }}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path d="M8 5.5v13l10-6.5L8 5.5Z" fill="currentColor" />
            </svg>
            Watch Product Overview
          </a>
        </div>
      </Reveal>

      <div id="product-overview" className={styles.preview}>
        <motion.div style={{ y: previewY }}>
          <Reveal className={styles.previewInner} immediate delay={800}>
            <div className={styles.previewToolbar}>
              <span />
              <span />
              <span />

              <div className={styles.toolbarUrl}>app.wemaware.com</div>
            </div>

            <div className={styles.videoThumbnail}>
              {videoFailed ? (
                <div className={styles.videoFallback}>
                  <img
                    src={mainImg}
                    alt="Annotated preview of the WemaWare lending platform"
                  />

                  <div className={styles.fallbackOverlay} />

                  <div className={styles.fallbackDetails}>
                    <strong>Explore the WemaWare platform</strong>
                  </div>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    className={styles.productVideo}
                    controls
                    preload="metadata"
                    poster={mainImg}
                    playsInline
                    onPlay={handleVideoPlay}
                    onPause={handleVideoPause}
                    onTimeUpdate={handleVideoTimeUpdate}
                    onEnded={handleVideoEnded}
                    onError={handleVideoError}
                  >
                    <source src={productVideo} type="video/mp4" />
                    Your browser does not support HTML video.
                  </video>

                  {!isPlaying && <div className={styles.videoShade} />}

                  {!isPlaying && (
                    <button
                      type="button"
                      className={styles.playIcon}
                      onClick={handlePlayVideo}
                      aria-label={
                        hasStarted
                          ? "Resume WemaWare product overview"
                          : "Play WemaWare product overview"
                      }
                    >
                      <svg
                        width="38"
                        height="38"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M8 5.5v13l10-6.5L8 5.5Z" fill="currentColor" />
                      </svg>
                    </button>
                  )}

                  {!hasStarted && (
                    <div className={styles.videoDetails}>
                      <span className={styles.videoLabel}>Product Overview</span>

                      <strong>See WemaWare in action</strong>

                      <span className={styles.videoDuration}>
                        60–90 second platform walkthrough
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}
