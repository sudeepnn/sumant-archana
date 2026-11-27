import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y } from "swiper/modules";
import CountdownTimer from "./components/CountdownTimer";
import "swiper/css";
import "swiper/css/pagination";

const wedding = {
  groom: "Sumant",
  bride: "Archana",

  groomParents:
    "Srmt. Shashikala & Shri. Ganpati Thaku Naik",

  brideParents:
    "Srmt. Anita & Shri. Arun Dharma Naik",

  weddingDate: "20 December 2026",
  weddingTime: "12:10",

  venue: "Vasudev Sabhabhavana",
  address: "Shetgeri",

  maps:
    "https://maps.app.goo.gl/mE2T1wWhRmpTQfpy8",

  closing:
    "With Love, the Sumant and Archana families",
};

const events = [
  {
    name: "Haldi",
    date: "18 December 2026",
    time: "10:00 AM",
    place: "Honnekeri",
    emoji: "🌼",
    color: "from-amber-100 to-yellow-200",
  },
  {
    name: "Mehendi",
    date: "18 December 2026",
    time: "4:00 PM",
    place: "Honnekeri",
    emoji: "🌿",
    color: "from-emerald-100 to-lime-200",
  },
];

const photos = [
  {
    src: "/assets/images/photo-1.png",
    caption: "The beginning of our forever",
  },
  {
    src: "/assets/images/photo-2.png",
    caption: "Little moments, endless love",
  },
  {
    src: "/assets/images/photo-3.png",
    caption: "Every step brought us here",
  },
  {
    src: "/assets/images/photo-4.png",
    caption: "Our next chapter starts now",
  },
  {
    src: "/assets/images/photo-5.png",
    caption: "Our next chapter starts now",
  },
];

const MUSIC_SRC = "/assets/music/wedding-song.mp3";
const pageReveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerChildren = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemReveal = {
  hidden: { opacity: 0, y: 25, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};
const weddingDecorations = [
  { symbol: "🌸", left: "5%", delay: "0s", duration: "11s", size: "20px" },
  { symbol: "🌼", left: "18%", delay: "3s", duration: "14s", size: "17px" },
  { symbol: "🌺", left: "34%", delay: "1s", duration: "12s", size: "22px" },
  { symbol: "🌼", left: "51%", delay: "5s", duration: "15s", size: "16px" },
  { symbol: "🌸", left: "68%", delay: "2s", duration: "13s", size: "21px" },
  { symbol: "🌺", left: "83%", delay: "4s", duration: "12s", size: "18px" },
  { symbol: "🌼", left: "94%", delay: "6s", duration: "16s", size: "17px" },
];



function PetalShower() {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: (i * 37.7) % 100,
    delay: (i % 20) * 0.12,
    duration: 4 + (i % 5) * 0.5,
    size: 15 + (i % 8) * 2,
    drift: i % 2 === 0 ? 100 : -100,
    isLeaf: i % 2 === 0,
  }));

  return createPortal(
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 99999,
      }}
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          style={{
            position: "absolute",
            top: 0,
            left: `${particle.left}%`,
            width: particle.size,
            height: particle.size * 1.6,
            borderRadius: particle.isLeaf
              ? "90% 0 90% 0"
              : "75% 15% 75% 25%",
            background: particle.isLeaf
              ? "linear-gradient(135deg, #b8ce86, #315b29)"
              : "linear-gradient(135deg, #f7ccd5, #b95d78)",
            pointerEvents: "none",
          }}
          initial={{
            y: -60,
            x: 0,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: window.innerHeight + 100,
            x: [0, particle.drift, 0],
            rotate: [0, 180, 360, 540],
            opacity: [1, 1, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: "linear",
          }}
        >
          {particle.isLeaf && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "10%",
                width: 1,
                height: "80%",
                background: "#d9e8b8",
                transform: "rotate(25deg)",
              }}
            />
          )}
        </motion.div>
      ))}
    </div>,
    document.body
  );
}



function HangingLights() {
  return (
    <div className="hanging-lights" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, index) => (
        <span className="hanging-light" key={index}>
          <span className="light-string" />
          <span className="light-bulb" />
        </span>
      ))}
    </div>
  );
}
function WeddingDecor({ variant = "petals" }) {
  return (
    <>
      <div className={`wedding-decor wedding-decor-${variant}`} aria-hidden="true">
        {weddingDecorations.map((item, index) => (
          <span
            key={`${variant}-${index}`}
            className="falling-petal"
            style={{
              left: item.left,
              animationDelay: item.delay,
              animationDuration: item.duration,
              fontSize: item.size,
            }}
          >
            {item.symbol}
          </span>
        ))}
      </div>

      <div className="wedding-corner wedding-corner-left" aria-hidden="true">
        ❦
      </div>
      <div className="wedding-corner wedding-corner-right" aria-hidden="true">
        ❦
      </div>
    </>
  );
}
function App() {
  const [openingVisible, setOpeningVisible] = useState(true);
  const [bookOpening, setBookOpening] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const [showPetals, setShowPetals] = useState(false);
  const [isPulling, setIsPulling] = useState(false);

  const audioRef = useRef(null);
  const petalTimerRef = useRef(null);

  const startPetalShower = () => {
    clearTimeout(petalTimerRef.current);

    setShowPetals(true);

    petalTimerRef.current = window.setTimeout(() => {
      setShowPetals(false);
    }, 10000);
  };
  // Open the book and start music from the same user interaction.

  const openBook = () => {
  if (bookOpening) return;

  setBookOpening(true);

  // Start falling leaves and rose petals
  startPetalShower();

  // Start background music
  const audio = audioRef.current;

  if (audio) {
    audio.play().catch((error) => {
      console.warn("Music could not start:", error);
    });
  }

  window.setTimeout(() => {
    setOpeningVisible(false);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, 1100);
};
useEffect(() => {
  document.body.style.overflow = openingVisible
    ? "hidden"
    : "";

  return () => {
    document.body.style.overflow = "";
  };
}, [openingVisible]);

useEffect(() => {
  return () => {
    clearTimeout(petalTimerRef.current);
  };
}, []);
  // Keep music playing while scrolling through the invitation.
  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.loop = true;
      audio.volume = 0.2;
    }
  }, []);

  // Reveal the wedding date.
  const revealDate = () => {
  if (dateRevealed || isPulling) return;

  setIsPulling(true);

  startPetalShower();

  window.setTimeout(() => {
    setDateRevealed(true);
    setIsPulling(false);
  }, 350);
};

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8eeee] text-[#4d3034]">
      <HangingLights />
      {showPetals && <PetalShower />}
      {/* Background music */}
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
      />

      {/* Opening book */}
      <AnimatePresence>
        {openingVisible && (
          <motion.section
            className="opening-screen fixed inset-0 z-50 grid min-h-screen place-items-center px-5 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.04,
              transition: { duration: 0.45 },
            }}
          >
            <div className="w-full max-w-md">
              <motion.button
                type="button"
                onClick={openBook}
                disabled={bookOpening}
                className="book-wrap mx-auto mb-7 block"
                aria-label="Open wedding invitation"
                whileHover={!bookOpening ? { y: -8, scale: 1.02 } : {}}
                whileTap={!bookOpening ? { scale: 0.98 } : {}}
              >
                <motion.div
                  className="book"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: bookOpening ? -155 : 0 }}
                  transition={{
                    duration: 1.1,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "left center",
                  }}
                >
                  <div className="book-spine" />

                  <div className="book-cover">
                    <div className="om">ॐ</div>

                    <p className="cover-title">
                      A Wedding Invitation
                    </p>

                    <p className="mt-4 text-2xl text-[#f0d99a]">
                      ✦ ❦ ✦
                    </p>

                    <p className="mt-5 text-xs tracking-[.2em] text-[#f0d99a]">
                      SUMANT & ARCHANA
                    </p>
                  </div>
                </motion.div>
              </motion.button>

              <motion.p
                className="text-xs tracking-[.16em] text-[#7d555d]"
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {bookOpening
                  ? "OPENING YOUR INVITATION..."
                  : "TAP THE BOOK TO OPEN"}
              </motion.p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Hero */}
      <motion.section
        id="firstPage"
        className="page hero relative flex min-h-screen items-center justify-center px-5 py-16 text-center"
        variants={pageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <WeddingDecor />
        <div className="hero-wash" />
        <div className="arch" />

        <div className="relative z-10 mx-auto w-full max-w-xl">
          <div className="om mx-auto mb-5">ॐ</div>

          <p className="eyebrow">
            Together with their families
          </p>

          <h1 className="names serif my-5">
            {wedding.groom}

            <span className="amp block">&</span>

            {wedding.bride}
          </h1>

          <p className="text-sm leading-7 text-[#87696d]">
            Son of {wedding.groomParents}

            <br />

            <span className="text-[#b69b9e]">
              and
            </span>

            <br />

            Daughter of {wedding.brideParents}
          </p>

          <p className="serif mx-auto my-7 max-w-sm text-lg italic leading-7">
            Joyfully invite you to join them as they begin their forever.
          </p>

          <a
            href="#saveDate"
            className="down inline-grid place-items-center"
            aria-label="Scroll to wedding date"
          >
            ↓
          </a>
        </div>
      </motion.section>

      {/* Wedding date */}
      <motion.section
        id="saveDate"
        className="page flex min-h-screen items-center justify-center bg-gradient-to-b from-[#fffaf2] to-[#f9eeee] px-5 py-16"
        variants={pageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <WeddingDecor />
        <div className="w-full max-w-xl text-center">
          <p className="eyebrow">
            A day to remember
          </p>

          <h2 className="section-title serif">
            Save the Date
          </h2>

          <p className="section-sub">
            Tap the tassel to reveal our special day
          </p>

          <div
            className={`scroll-stage ${dateRevealed ? "scroll-revealed" : ""}`}
          >
            <div className="scroll-rod" />

            <div className="scroll-paper">
              <motion.div
                className="scroll-copy"
                initial={false}
                animate={{
                  opacity: dateRevealed ? 1 : 0,
                  y: dateRevealed ? 0 : -20,
                  scale: dateRevealed ? 1 : 0.92,
                }}
                transition={{
                  duration: 0.8,
                  delay: dateRevealed ? 0.25 : 0,
                  ease: "easeOut",
                }}
              >
                <div className="scroll-om">ॐ</div>

                <h3 className="serif text-2xl text-[#6e1f2f]">
                  {wedding.weddingDate}
                </h3>

                <p className="mt-2 text-sm">
                  Wedding ceremony at {wedding.weddingTime}
                </p>

                <motion.div
                  className="mt-3 text-xl text-[#c6a15b]"
                  animate={{
                    scale: dateRevealed ? [1, 1.2, 1] : 1,
                  }}
                  transition={{ duration: 1.2 }}
                >
                  ✦ ❦ ✦
                </motion.div>
              </motion.div>
            </div>

            <motion.button
              type="button"
              className="tassel"
              onClick={revealDate}
              drag={!dateRevealed && !isPulling ? "y" : false}
              dragConstraints={{ top: 0, bottom: 65 }}
              dragElastic={0.12}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (info.offset.y > 25) {
                  revealDate();
                }
              }}
              animate={{
                y: isPulling ? 35 : 0,
                rotate: isPulling ? [0, -5, 5, 0] : 0,
              }}
              transition={{
                duration: 0.35,
                ease: "easeInOut",
              }}
              whileTap={{ scale: 0.96 }}
              aria-label="Pull the tassel to reveal wedding date"
              aria-expanded={dateRevealed}
            >
              <span className="tassel-cord" />
              <span className="tassel-knot" />
              <span className="tassel-thread" />
            </motion.button>
          </div>

          {!dateRevealed && (
            <motion.div
              className="mt-1 text-[#b68e4d]"
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              ↓
            </motion.div>
          )}

          <p className="mt-2 text-xs tracking-widest text-[#a48756]">
            {dateRevealed
              ? "A DAY TO REMEMBER"
              : "PULL THE GOLD TASSEL"}
          </p>
          {dateRevealed && <CountdownTimer />}
        </div>
      </motion.section>

      {/* Wedding festivities */}
      <motion.section
        id="festivities"
        className="page min-h-screen bg-gradient-to-b from-[#f9eeee] to-[#fffaf2] px-5 py-16"
        variants={pageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <WeddingDecor />
        <div className="mx-auto w-full max-w-5xl">
          <p className="eyebrow text-center">
            The celebrations
          </p>

          <h2 className="section-title serif">
            Wedding Festivities
          </h2>

          <p className="section-sub">
            Two special moments before forever
          </p>

          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {events.map((event) => (
              <motion.article
                key={event.name}
                className="event-card"
                variants={itemReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -8, rotate: -0.5 }}
              >
                <div
                  className={`scene bg-gradient-to-br ${event.color}`}
                >
                  <span>{event.emoji}</span>
                </div>

                <h3 className="serif mt-5 text-center text-3xl text-[#6e1f2f]">
                  {event.name}
                </h3>

                <p className="mt-2 text-center text-xs tracking-wider text-[#9b7b7d]">
                  {event.date}
                </p>

                <div className="mt-4 text-center text-sm leading-7">
                  <p>
                    <span className="font-semibold">
                      Time:
                    </span>{" "}
                    {event.time}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Place:
                    </span>{" "}
                    {event.place}
                  </p>
                </div>

                <div className="mt-4 text-center text-xs text-[#987b67]">
                  ✦ A day of joy and blessings ✦
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Photo gallery */}
      
{/* Our Story */}
<section
  id="story"
  className="page story-section"
>
  <WeddingDecor />

  <motion.div
    className="story-container"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
  >
    <p className="eyebrow text-center">
      A little bit of us
    </p>

    <h2 className="section-title serif">
      Our Story
    </h2>

    <p className="section-sub">
      A few moments on the way to forever
    </p>

    <Swiper
      modules={[Pagination, A11y]}
      className="story-swiper"
      slidesPerView={1.2}
      spaceBetween={22}
      centeredSlides={false}
      grabCursor={true}
      speed={650}
      pagination={{
        clickable: true,
      }}
      breakpoints={{
        640: {
          slidesPerView: 1.25,
          spaceBetween: 28,
        },
      }}
    >
      {photos.map((photo, index) => (
        <SwiperSlide key={photo.src}>
          <figure className="story-polaroid">
            <div className="story-photo">
              <div className="story-placeholder">
                <p>Our memory</p>
                <span>Photo {index + 1}</span>
              </div>

              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <figcaption className="story-caption">
              {photo.caption}
            </figcaption>
          </figure>
        </SwiperSlide>
      ))}
    </Swiper>

    <motion.p
      className="story-swipe-hint"
      animate={{ x: [-4, 4, -4] }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      ← Swipe through our memories →
    </motion.p>
  </motion.div>
</section>


      {/* Wedding ceremony */}
      <motion.section
        id="wedding"
        className="page flex min-h-[75vh] items-center justify-center bg-[#45111e] px-5 py-16 text-[#f0d99a]"
        variants={pageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <WeddingDecor variant="ceremony" />
        <div className="wine-card w-full max-w-lg text-center">
          <p className="eyebrow">
            The wedding ceremony
          </p>

          <h2 className="serif my-5 text-4xl">
            The Wedding
          </h2>

          <p className="text-sm leading-8">
            {wedding.weddingDate}

            <br />

            {wedding.weddingTime}

            <br />

            {wedding.venue}

            <br />

            {wedding.address}
          </p>

          <p className="mt-5 text-2xl">
            ✦ ❦ ✦
          </p>
        </div>
      </motion.section>

      {/* Venue */}
      <motion.section
        id="location"
        className="page flex min-h-screen items-center justify-center bg-[#f9eeee] px-5 py-16"
        variants={pageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <WeddingDecor />
        <div className="w-full max-w-lg border border-[#d6b96f] bg-[#fffaf2] p-5 text-center shadow-xl">
          <p className="eyebrow">
            We saved you a seat
          </p>

          <h2 className="section-title serif">
            Location
          </h2>

          <div className="map-art my-5">
            <span>📍</span>
          </div>

          <h3 className="serif text-2xl text-[#6e1f2f]">
            {wedding.venue}
          </h3>

          <p className="my-3 text-sm leading-6">
            {wedding.address}
          </p>

          <a
            className="btn inline-block"
            href={wedding.maps}
            target="_blank"
            rel="noreferrer"
          >
            Get directions ↗
          </a>
        </div>
      </motion.section>

      {/* Closing */}
      <motion.section
        id="closing"
        className="page flex min-h-[85vh] items-center justify-center bg-gradient-to-b from-[#fffaf2] to-[#f4e0e0] px-5 py-16 text-center"
        variants={pageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <WeddingDecor />
        <div className="max-w-xl">
          <div className="om mx-auto mb-5">ॐ</div>

          <p className="eyebrow">
            With love and blessings
          </p>

          <h2 className="serif my-6 text-4xl leading-tight text-[#6e1f2f] sm:text-5xl">
            We can't wait
            <br />
            to celebrate with you
          </h2>

          <p className="text-sm leading-7">
            {wedding.closing}
          </p>

          <p className="mt-6 text-2xl text-[#c6a15b]">
            ❦ ✦ ❦
          </p>
        </div>
      </motion.section>

    </main>
  );
}

export default App;
