import React, { useEffect, useRef, useState } from "react";
import Burger from "../../components/Burger";
import imgNoLight from "../../assets/images/herophoto.jpg?width=680&quality=75";
import imgMinBlue from "../../assets/images/halfmehalfrobot.jpeg?width=680&quality=75";
import imgBlueLight from "../../assets/images/halfmehalfrobotblue.jpeg?width=680&quality=75";
import imgMinYel from "../../assets/images/halfmehalfrobotyel.jpeg?width=680&quality=75";
import imgYellowLight from "../../assets/images/halfmehalfrobotyellow.jpeg?width=680&quality=75";

import BoatIcon from "../../components/BoatIcon";
import styles from "./HeroCard.module.css";
import WaterVideo from "../WaterVideo/WaterVideo.jsx";

/**
 * Renders the hero section with a decode-gated plain portrait hold before
 * transitioning into cybernetic blue/yellow states and damped boat motion.
 * @param {object} props - Component props.
 * @param {string} props.theme - Active theme identifier ("dark" or "light").
 */
function HeroCard({ theme }) {
  const boatRef = useRef(null);
  const videoContainerRef = useRef(null);
  const imgBaseRef = useRef(null);
  const hasMountedThemeEffect = useRef(false);

  // Dark-mode sequence: 'base' -> 'minBlue' -> 'blueLight' (held until theme changes)
  const [morphPhase, setMorphPhase] = useState("base");
  // Light-mode sequence: 'none' -> 'minYel' -> 'yellowLight'
  const [yellowPhase, setYellowPhase] = useState("none");

  useEffect(() => {
    // Enforce default dark mode on initial mount
    document.documentElement.setAttribute("data-theme", "dark");

    let isCancelled = false;
    let minBlueTimer;
    let blueLightTimer;

    const startBlueSequence = () => {
      if (isCancelled) return;

      // Hold decoded plain portrait before starting minBlue fade
      minBlueTimer = setTimeout(() => {
        if (isCancelled) return;
        setMorphPhase((prev) => (prev === "base" ? "minBlue" : prev));
      }, 1500);

      // Advance to full blue light after minBlue fade begins
      blueLightTimer = setTimeout(() => {
        if (isCancelled) return;
        setMorphPhase((prev) => (prev === "minBlue" ? "blueLight" : prev));
      }, 6500);
    };

    const baseImg = imgBaseRef.current;
    if (baseImg && typeof baseImg.decode === "function") {
      baseImg.decode().then(startBlueSequence).catch(startBlueSequence);
    } else if (baseImg && baseImg.complete) {
      startBlueSequence();
    } else if (baseImg) {
      baseImg.addEventListener("load", startBlueSequence, { once: true });
      baseImg.addEventListener("error", startBlueSequence, { once: true });
    } else {
      startBlueSequence();
    }

    const boat = boatRef.current;
    const videoContainer = videoContainerRef.current;
    if (!boat || !videoContainer) {
      return () => {
        isCancelled = true;
        clearTimeout(minBlueTimer);
        clearTimeout(blueLightTimer);
        if (baseImg) {
          baseImg.removeEventListener("load", startBlueSequence);
          baseImg.removeEventListener("error", startBlueSequence);
        }
      };
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let prevX = 0;
    let targetTurnDeg = 0;
    let currentTurnDeg = 0; // 0deg = facing right, 180deg = facing left

    const dampening = 0.97;
    const pullFactor = 1 - dampening;
    let isActive = true;
    let animationFrame;

    const handleMouseMove = (e) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      targetX = (e.clientX - centerX) * 0.45;
      targetY = (e.clientY - centerY) * 0.35;
    };

    const animate = () => {
      if (!isActive) return;

      currentX += (targetX - currentX) * pullFactor;
      currentY += (targetY - currentY) * pullFactor;

      const vx = currentX - prevX;
      prevX = currentX;

      if (vx < -0.05) {
        targetTurnDeg = -180;
      } else if (vx > 0.05) {
        targetTurnDeg = 0;
      } else {
        targetTurnDeg = -20;
      }
      currentTurnDeg = currentTurnDeg * dampening + targetTurnDeg * pullFactor;

      if (boatRef.current) {
        boatRef.current.style.transform = `translate3d(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px), 0) rotateY(${currentTurnDeg.toFixed(2)}deg)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    videoContainer.addEventListener("mousemove", handleMouseMove);

    return () => {
      isCancelled = true;
      isActive = false;
      clearTimeout(minBlueTimer);
      clearTimeout(blueLightTimer);
      cancelAnimationFrame(animationFrame);
      videoContainer.removeEventListener("mousemove", handleMouseMove);
      if (baseImg) {
        baseImg.removeEventListener("load", startBlueSequence);
        baseImg.removeEventListener("error", startBlueSequence);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasMountedThemeEffect.current) {
      hasMountedThemeEffect.current = true;
      return;
    }

    let yellowTimer;
    let darkRestoreTimer;

    if (theme === "light") {
      // Clear dark-mode blue state and fade into light-mode yellow
      setMorphPhase("base");
      setYellowPhase("minYel");
      yellowTimer = setTimeout(() => {
        setYellowPhase("yellowLight");
      }, 4000);
    } else {
      // Clear yellow overlays and transition smoothly back into blue light
      setYellowPhase("none");
      setMorphPhase("minBlue");
      darkRestoreTimer = setTimeout(() => {
        setMorphPhase("blueLight");
      }, 4000);
    }

    return () => {
      clearTimeout(yellowTimer);
      clearTimeout(darkRestoreTimer);
    };
  }, [theme]);

  return (
    <section
      className={styles.heroSection}
      aria-labelledby="hero-heading"
      ref={videoContainerRef}
    >
      <Burger />
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
        <div className={styles.arrow}>
          <span></span>
          <span></span>
        </div>
      </div>

      <h1 id="hero-heading" className={styles.srOnly}>
        Paul - Full Stack Web Developer Portfolio
      </h1>
      <WaterVideo className={styles.waterVideo} />

      <div className={styles.overlay}>
        <div className={styles.avatarWrapper}>
          <img
            ref={imgBaseRef}
            src={imgNoLight}
            alt="Paul Zolik - normal portrait hand-drawn sketch"
            fetchPriority="high"
            decoding="sync"
            className={`${styles.circleImg} ${styles.imgBase}`}
          />
          <img
            src={imgMinBlue}
            alt="Paul Zolik - min cybernetic blue"
            decoding="async"
            className={`${styles.circleImg} ${styles.imgMinBlue} ${
              morphPhase === "minBlue" || morphPhase === "blueLight"
                ? styles.active
                : ""
            }`}
          />
          <img
            src={imgBlueLight}
            alt="Paul Zolik - full cybernetic blue light"
            decoding="async"
            className={`${styles.circleImg} ${styles.imgBlueLight} ${
              morphPhase === "blueLight" ? styles.active : ""
            }`}
          />
          <img
            src={imgMinYel}
            alt="Paul Zolik - min yellow light"
            decoding="async"
            className={`${styles.circleImg} ${styles.imgMinYel} ${
              yellowPhase === "minYel" || yellowPhase === "yellowLight"
                ? styles.active
                : ""
            }`}
          />
          <img
            src={imgYellowLight}
            alt="Paul Zolik - full yellow light"
            decoding="async"
            className={`${styles.circleImg} ${styles.imgYellowLight} ${
              yellowPhase === "yellowLight" ? styles.active : ""
            }`}
          />
        </div>

        <h2 className={styles.name}>
          <span>Hi, </span>
          <span>I&apos;m Paul</span>
        </h2>

        <article className={styles.heroBlurb}>
          <h3>
            Full-Stack Web Developer based on the Dorset coast, building
            high-performance, mobile-first web applications.
          </h3>
          <p className={styles.heroInfo}>
            Specializing in React, modern JavaScript, and clean component
            architecture
            <br />
            using <strong>full stack development</strong>
          </p>
        </article>

        <div className={styles.boatContainer} aria-hidden="true">
          <div className={styles.boatAnimationWrapper} ref={boatRef}>
            <BoatIcon className={styles.boat} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroCard;
