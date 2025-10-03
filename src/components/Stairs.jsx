import { motion } from "framer-motion";

const stairAnimation = {
  initial: { initial: { top: "0" } },
  animate: { top: "100%" },
  exit: { top: ["100%", "0%"] },
};
const reverseIndex = (index) => {
  const totalSteps = 6;
  return totalSteps - index - 1;
};

const Stairs = () => {
  return (
    <>
      {[...Array(6)].map((_, index) => {
        return (
          <motion.div
            key={index}
            className={`w-full h-full bg-white relative`}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={stairAnimation}
            transition={{ delay: reverseIndex(index) * 0.1, duration: 0.4, ease: "easeInOut" }}
          />
        );
      })}
    </>
  );
};

export default Stairs;
