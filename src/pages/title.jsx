import { useEffect, useRef, useState } from "react";
import "./title.css";

const word = "/images/scriblo_wordmark.png";
const line = "/images/line.png";
const pen = "/images/pen.png";
const notebook = "/images/notebook.png";
const deco = "/images/deco.png";
const tagline = "/images/tagline.png";

// All coordinates are pixels of the original 1672x941 logo
const WRITE =
  "M586 371 L553 340 L500 337 L434 364 L404 418 L422 471 L470 501 L535 504 L589 477 L610 429 L601 400 L571 400 L521 429 L482 477 L458 537 L464 603 L500 633 L541 618 L570 575 L518 576 L446 573 L410 543 L410 507 L440 471 L500 450 L540 456 L470 501 L416 543 L416 561 L458 573 L529 573 L595 531 L622 483 L595 435 L529 394 L509 358 L541 322 L595 313 L634 331 L640 364 L619 379 L607 364 L631 328 L658 307 L643 477 L724 471 L706 453 L667 477 L637 543 L658 578 L715 549 L751 507 L778 453 L739 567 L763 513 L799 465 L832 456 L841 476 L877 471 L844 549 L853 575 L907 537 L874 424 L904 413 L937 477 L985 382 L1039 337 L1060 361 L1030 346 L979 412 L943 501 L928 558 L910 552 L919 579 L949 582 L997 537 L1024 477 L1012 462 L973 486 L916 534 L973 486 L1045 507 L1087 471 L1165 364 L1180 337 L1153 340 L1099 418 L1063 507 L1054 564 L1081 585 L1141 546 L1177 483 L1213 474 L1231 507 L1213 555 L1177 591 L1144 579 L1147 531 L1177 483 L1213 474 L1237 506 L1306 492";
const UNDER =
  "M428 692L500 662 580 635 660 615 730 607 800 605 880 610 980 627 1070 645 1150 653 1220 645 1285 625 1320 605 1330 588 1312 583 1297 596 1300 620 1325 632 1355 626 1371 610";
const TIP = { x: 1371, y: 610 }; // pen nib
const WRITE_TIME = 5.5; // seconds, was 3.2
const JUMP_TIME = 0.6; // was 0.4
const LINE_TIME = 1.8; // was 1.1
const LINE_START = WRITE_TIME + JUMP_TIME;
const END = LINE_START + LINE_TIME;

const art = { x: 0, y: 0, width: 1672, height: 941 };
const view = { x: 60, y: 160, width: 1540, height: 620 };

const ease = (t) => t * t * (3 - 2 * t);
const clamp = (t) => Math.min(1, Math.max(0, t));

export default function Title({ onDone, onComplete }) {
  const [done, setDone] = useState(false);
  const writeRef = useRef(null);
  const underRef = useRef(null);
  const clipRef = useRef(null);
  const penRef = useRef(null);

  useEffect(() => {
    const write = writeRef.current;
    const under = underRef.current;
    const writeLength = write.getTotalLength();
    const underLength = under.getTotalLength();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    let start;

    const tick = (now) => {
      start ??= now;
      const s = reduced ? 10 : (now - start) / 1000;
      const w = clamp(s / WRITE_TIME); // writing
      const move = ease(clamp((s - WRITE_TIME) / JUMP_TIME)); // jump to underline start
      const u = ease(clamp((s - LINE_START) / LINE_TIME)); // underline

      write.style.strokeDasharray = writeLength;
      write.style.strokeDashoffset = writeLength * (1 - w);

      let p = write.getPointAtLength(writeLength * w);
      if (s > WRITE_TIME) {
        const b = under.getPointAtLength(0);
        p = { x: p.x + (b.x - p.x) * move, y: p.y + (b.y - p.y) * move };
      }
      if (s > LINE_START) p = under.getPointAtLength(underLength * u);

      // reveal the underline left to right, following the nib
      const revealed = u === 1 ? art.width : u > 0 ? p.x : 0;
      clipRef.current.setAttribute("width", revealed);
      penRef.current.setAttribute("transform", `translate(${p.x - TIP.x} ${p.y - TIP.y})`);

      if (s < END) frame = requestAnimationFrame(tick);
      else setDone(true);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // go to the home page after the animation finishes
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.hash = "#/";
      (onDone || onComplete)?.();
    }, END * 1000 + 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className={`splash ${done ? "splash--done" : ""}`}>
      <svg
        className="splash__logo"
        viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`}
        overflow="visible"
        role="img"
        aria-label="Scriblo. Little Things. Big Ideas."
      >
        <defs>
          <mask id="scribble" maskUnits="userSpaceOnUse" {...art}>
            <path ref={writeRef} d={WRITE} fill="none" stroke="#fff" strokeWidth="72"
              strokeLinecap="round" strokeLinejoin="round" />
          </mask>
          <clipPath id="underline">
            <rect ref={clipRef} x="0" y="0" width="0" height={art.height} />
          </clipPath>
        </defs>

        <image href={notebook} {...art} className="splash__extra" />
        <image href={deco} {...art} className="splash__extra" />
        <image href={word} {...art} mask="url(#scribble)" />
        <image href={line} {...art} clipPath="url(#underline)" />
        <image href={tagline} {...art} className="splash__extra splash__extra--late" />
        <path ref={underRef} d={UNDER} fill="none" />
        <g ref={penRef}>
          <image href={pen} {...art} />
        </g>
      </svg>
    </main>
  );
}