
import { useState } from "react";
import { motion } from "framer-motion";

export default function StoryImage({ photo, index }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="story-photo">
      {!loaded && !failed && (
        <div className="photo-skeleton">
          <motion.span
            className="loading-heart"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ♡
          </motion.span>

          <p>Loading memories...</p>
        </div>
      )}

      {failed ? (
        <div className="photo-error">
          <span>♡</span>
          <p>Memory unavailable</p>
        </div>
      ) : (
        <motion.img
          src={photo.src}
          alt={photo.caption}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.7 }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
