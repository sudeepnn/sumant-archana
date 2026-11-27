
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WEDDING_DATE = new Date(
  "2026-12-20T12:10:00+05:30"
).getTime();

function calculateTimeLeft() {
  const difference = Math.max(
    0,
    WEDDING_DATE - Date.now()
  );

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor(difference / 3600000) % 24,
    minutes: Math.floor(difference / 60000) % 60,
    seconds: Math.floor(difference / 1000) % 60,
    completed: difference === 0,
  };
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <motion.div
      className="wedding-countdown"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.6,
      }}
    >
      <div className="countdown-ornament">
        ✦ ─── ❦ ─── ✦
      </div>

      {timeLeft.completed ? (
        <h3 className="countdown-completed">
          Our forever begins today!
        </h3>
      ) : (
        <>
          <p className="countdown-heading">
            Counting down to forever
          </p>

          <div className="countdown-grid">
            {items.map((item) => (
              <div
                className="countdown-card"
                key={item.label}
              >
                <div className="countdown-number">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={item.value}
                      initial={{ y: 15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -15, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {String(item.value).padStart(2, "0")}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="countdown-label">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <p className="countdown-message">
            Every second brings us closer to forever.
          </p>
        </>
      )}
    </motion.div>
  );
}
