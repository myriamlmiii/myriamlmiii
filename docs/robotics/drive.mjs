// Exact planar differential-drive kinematics for constant wheel speeds.
export function pose(left, right, track, seconds) {
  if (![left,right,track,seconds].every(Number.isFinite) || track<=0 || seconds<0)
    throw new RangeError("Expected finite wheel speeds, positive track and nonnegative time");
  const speed=(left+right)/2;
  const omega=(right-left)/track;
  const heading=omega*seconds, half=heading/2;
  const chord=speed*seconds*(Math.abs(half)<1e-9?1:Math.sin(half)/half);
  return {x:chord*Math.cos(half), y:chord*Math.sin(half), heading,
          distance:Math.abs(speed)*seconds, omega};
}
