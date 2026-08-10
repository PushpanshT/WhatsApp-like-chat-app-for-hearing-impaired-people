// gestureRules.js
// A rule-based recognizer for ISL/ASL using MediaPipe Hands landmarks

// The 21 landmarks are numbered 0-20:
// 0=wrist, 1-4=thumb, 5-8=index, 9-12=middle, 13-16=ring, 17-20=pinky

export function distance(a, b) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

export function isFingerExtended(landmarks, fingerTip, fingerBase) {
  // A finger is extended if its tip y-coordinate is significantly ABOVE (smaller y value) its base knuckle
  return landmarks[fingerTip].y < landmarks[fingerBase].y - 0.03;
}

export function isFingerCurled(landmarks, fingerTip, fingerPip) {
  // A finger is curled if its tip y-coordinate is BELOW its PIP joint
  return landmarks[fingerTip].y > landmarks[fingerPip].y - 0.01;
}

export function isFingerPointingDown(landmarks, fingerTip, fingerBase) {
  // A finger is pointing down if its tip is significantly below its base
  return landmarks[fingerTip].y > landmarks[fingerBase].y + 0.04;
}

export function thumbIsExtended(landmarks) {
  // thumb tip (4) x is far from thumb base (2) x
  return Math.abs(landmarks[4].x - landmarks[2].x) > 0.1;
}

export const GESTURES = {
  'A': (lm) => {
    // Fist, thumb rests on side of index finger
    return isFingerCurled(lm, 8, 6) && isFingerCurled(lm, 12, 10) && 
           isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18) &&
           Math.abs(lm[4].x - lm[7].x) < 0.08;
  },
  'B': (lm) => {
    // Four fingers straight up, thumb folded across palm
    return isFingerExtended(lm, 8, 5) && isFingerExtended(lm, 12, 9) && 
           isFingerExtended(lm, 16, 13) && isFingerExtended(lm, 20, 17) &&
           Math.abs(lm[4].x - lm[9].x) < 0.1;
  },
  'C': (lm) => {
    // Curved hand like holding a ball
    const tips = [8, 12, 16, 20];
    const noneExtended = tips.every(t => !isFingerExtended(lm, t, t-3));
    return noneExtended && Math.abs(lm[8].x - lm[4].x) < 0.18 && Math.abs(lm[8].y - lm[4].y) < 0.1;
  },
  'D': (lm) => {
    // Index up, thumb touches middle finger tip, others curled
    return lm[8].y < lm[5].y - 0.05 && isFingerCurled(lm, 12, 10) && 
           isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18) &&
           distance(lm[4], lm[12]) < 0.1;
  },
  'E': (lm) => {
    // All fingertips bent down, touching thumb
    return lm[8].y > lm[6].y && lm[12].y > lm[10].y && 
           lm[16].y > lm[14].y && lm[20].y > lm[18].y;
  },
  'F': (lm) => {
    // Index and thumb make a circle, other 3 fingers up
    return distance(lm[8], lm[4]) < 0.07 && isFingerExtended(lm, 12, 9) && 
           isFingerExtended(lm, 16, 13) && isFingerExtended(lm, 20, 17);
  },
  'G': (lm) => {
    // Index points sideways, thumb points same direction
    const indexHorizontal = Math.abs(lm[8].x - lm[5].x) > 0.08 && Math.abs(lm[8].y - lm[5].y) < 0.06;
    return indexHorizontal && isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'H': (lm) => {
    // Index and middle point sideways together
    const indexHorizontal = Math.abs(lm[8].x - lm[5].x) > 0.08;
    const middleHorizontal = Math.abs(lm[12].x - lm[9].x) > 0.08;
    return indexHorizontal && middleHorizontal && Math.abs(lm[8].y - lm[12].y) < 0.05 && 
           isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'I': (lm) => {
    // Pinky only extended straight up, others curled
    return isFingerExtended(lm, 20, 17) && 
           !isFingerExtended(lm, 8, 5) && !isFingerExtended(lm, 12, 9) && !isFingerExtended(lm, 16, 13);
  },
  'J': (lm) => {
    // Pinky extended, thumb extended to side (similar to I)
    return isFingerExtended(lm, 20, 17) && thumbIsExtended(lm) && 
           isFingerCurled(lm, 8, 6) && isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14);
  },
  'K': (lm) => {
    // Index and middle up in V, thumb between them
    return isFingerExtended(lm, 8, 5) && isFingerExtended(lm, 12, 9) && 
           ((lm[4].x > lm[8].x && lm[4].x < lm[12].x) || (lm[4].x < lm[8].x && lm[4].x > lm[12].x)) &&
           isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'L': (lm) => {
    // Index points up, thumb points out (L shape)
    return lm[8].y < lm[5].y - 0.06 && Math.abs(lm[4].x - lm[2].x) > 0.1 && 
           isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'M': (lm) => {
    // Two fingers pointing down (index, middle)
    return isFingerPointingDown(lm, 8, 5) && isFingerPointingDown(lm, 12, 9) && 
           !isFingerPointingDown(lm, 16, 13) && !isFingerPointingDown(lm, 20, 17);
  },
  'N': (lm) => {
    // One finger pointing down (index only)
    return isFingerPointingDown(lm, 8, 5) && !isFingerPointingDown(lm, 12, 9) && 
           !isFingerPointingDown(lm, 16, 13) && !thumbIsExtended(lm);
  },
  'O': (lm) => {
    // Thumb and middle finger touch (Highly distinct)
    return distance(lm[4], lm[12]) < 0.07 && isFingerExtended(lm, 8, 5);
  },
  'P': (lm) => {
    // Three fingers pointing down (index, middle, ring)
    return isFingerPointingDown(lm, 8, 5) && isFingerPointingDown(lm, 12, 9) && 
           isFingerPointingDown(lm, 16, 13) && !isFingerPointingDown(lm, 20, 17);
  },
  'Q': (lm) => {
    // Index and thumb point downward together
    return lm[8].y > lm[5].y && lm[4].y > lm[2].y && 
           isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'R': (lm) => {
    // Index and middle crossed
    return isFingerExtended(lm, 8, 5) && isFingerExtended(lm, 12, 9) && 
           Math.abs(lm[8].x - lm[12].x) < 0.04 && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'S': (lm) => {
    // Rock on sign - index and pinky up (Highly distinct)
    return isFingerExtended(lm, 8, 5) && isFingerExtended(lm, 20, 17) && 
           isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14);
  },
  'T': (lm) => {
    // Four fingers pointing down (index, middle, ring, pinky)
    return isFingerPointingDown(lm, 8, 5) && isFingerPointingDown(lm, 12, 9) && 
           isFingerPointingDown(lm, 16, 13) && isFingerPointingDown(lm, 20, 17);
  },
  'U': (lm) => {
    // Index and middle extended together
    return isFingerExtended(lm, 8, 5) && isFingerExtended(lm, 12, 9) && 
           Math.abs(lm[8].x - lm[12].x) < 0.05 && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'V': (lm) => {
    // Index and middle spread apart
    return isFingerExtended(lm, 8, 5) && isFingerExtended(lm, 12, 9) && 
           Math.abs(lm[8].x - lm[12].x) > 0.06 && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'W': (lm) => {
    // Index, middle, ring all extended
    return isFingerExtended(lm, 8, 5) && isFingerExtended(lm, 12, 9) && 
           isFingerExtended(lm, 16, 13) && Math.abs(lm[8].x - lm[16].x) > 0.1 && isFingerCurled(lm, 20, 18);
  },
  'X': (lm) => {
    // Index finger hooked
    return lm[8].y > lm[6].y - 0.02 && lm[8].y < lm[5].y && 
           isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  },
  'Y': (lm) => {
    // Thumb and pinky extended
    return Math.abs(lm[4].x - lm[2].x) > 0.09 && isFingerExtended(lm, 20, 17) && 
           isFingerCurled(lm, 8, 6) && isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14);
  },
  'Z': (lm) => {
    // Index extended, thumb extended (static)
    return isFingerExtended(lm, 8, 5) && thumbIsExtended(lm) && 
           isFingerCurled(lm, 12, 10) && isFingerCurled(lm, 16, 14) && isFingerCurled(lm, 20, 18);
  }
};

export const GESTURE_HINTS = {
  'A': "Make a fist, thumb beside index",
  'B': "Four fingers up, thumb tucked in",
  'C': "Curve all fingers like holding a ball",
  'D': "Point index up, thumb touches middle finger",
  'E': "Bend all fingertips down toward palm",
  'F': "Index and thumb touch, other 3 fingers up",
  'G': "Point index finger sideways like a gun",
  'H': "Point index and middle fingers sideways",
  'I': "Only pinky finger pointing up",
  'J': "Pinky up like I, with thumb out",
  'K': "Peace sign with thumb pointing up between fingers",
  'L': "L shape - index up, thumb out to side",
  'M': "Point your INDEX and MIDDLE fingers DOWN",
  'N': "Point ONLY your INDEX finger DOWN",
  'O': "Touch your THUMB and MIDDLE finger together",
  'P': "Point INDEX, MIDDLE, and RING fingers DOWN",
  'Q': "Index and thumb both pointing down",
  'R': "Cross index finger over middle finger",
  'S': "Point your INDEX and PINKY fingers up (Rock on sign)",
  'T': "Point ALL FOUR FINGERS DOWN (Index, Middle, Ring, Pinky)",
  'U': "Index and middle fingers up, held together",
  'V': "Peace sign - index and middle spread apart",
  'W': "Three fingers up - index, middle, ring spread out",
  'X': "Hook your index finger like a question mark",
  'Y': "Hang loose - thumb and pinky out",
  'Z': "Point index finger, trace a Z in the air"
};

export function recognizeGesture(landmarks) {
  for (const [letter, ruleCheck] of Object.entries(GESTURES)) {
    if (ruleCheck(landmarks)) {
      return { letter, confidence: 0.9 };
    }
  }
  return { letter: '?', confidence: 0 };
}
