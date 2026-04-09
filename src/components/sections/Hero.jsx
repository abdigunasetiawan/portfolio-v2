"use client";
import { motion } from "framer-motion";

const AnimatedText = ({ text, className, delay = 0, stagger = 0.01 }) => {
  const words = text.split(" ");

  const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const childVariant = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.2, ease: "easeOut" },
    },
  };

  return (
    <motion.span
      variants={containerVariant}
      initial="hidden"
      animate="visible"
      className={className}
      aria-label={text}
    >
      {words.map((word, wordIdx) => (
        <span
          key={wordIdx}
          className="mr-[0.25em] inline-block whitespace-nowrap"
        >
          {Array.from(word).map((letter, letterIdx) => (
            <motion.span
              variants={childVariant}
              key={letterIdx}
              className="inline-block"
              aria-hidden="true"
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.span>
  );
};

const Hero = () => {
  return (
    <section
      id="hero"
      className="container-center-padding relative mt-16 flex items-center justify-center py-16 md:gap-x-8 lg:gap-x-16 xl:gap-x-32"
    >
      <div className="">
        <h1 className="flex flex-wrap items-center text-5xl font-extrabold md:text-6xl">
          <AnimatedText
            text="Hello"
            className="inline-block"
            delay={0.2}
            stagger={0.03}
          />
          <motion.span
            className="ml-2 inline-block origin-bottom-right"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, rotate: [0, 20, -10, 20, -10, 20, 0] }}
            transition={{
              opacity: { delay: 0.4, duration: 0.5 },
              scale: { delay: 0.4, duration: 0.5 },
              rotate: {
                delay: 0.4,
                duration: 2,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut",
              },
            }}
          >
            👋
          </motion.span>
          <AnimatedText
            text="I'm Abdi"
            className="mt-1 block w-full text-6xl md:text-7xl"
            delay={0.6}
            stagger={0.03}
          />
        </h1>
        <AnimatedText
          text="A Front-End Web Developer based in Medan who loves crafting stunning, user-friendly websites that bring ideas to life."
          // className="text-blax-50 dark:text-blax-100 mt-3 block md:max-w-sm lg:max-w-lg lg:text-balance"
          className="text-blax-700 dark:text-blax-300 mt-3 block md:max-w-sm lg:max-w-lg lg:text-balance"
          delay={1.4}
          stagger={0.012}
        />
        <motion.div
          className="mt-6 flex gap-x-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <button
            className="bg-blax-950 text-blax-50 dark:text-blax-100 flex shrink-0 cursor-pointer items-center gap-x-3 rounded-lg px-6 py-4 font-medium transition-transform duration-100 active:scale-95 active:transition-transform active:duration-100"
            onClick={() => (window.location.href = "#contact")}
          >
            <span className="">Contact Me</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="currentColor"
              className="icon icon-tabler icons-tabler-filled icon-tabler-mail"
            >
              <path
                stroke="none"
                d="M0 0h24v24H0z"
                fill="none"
              />
              <path d="M22 7.535v9.465a3 3 0 0 1 -2.824 2.995l-.176 .005h-14a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-9.465l9.445 6.297l.116 .066a1 1 0 0 0 .878 0l.116 -.066l9.445 -6.297z" />
              <path d="M19 4c1.08 0 2.027 .57 2.555 1.427l-9.555 6.37l-9.555 -6.37a2.999 2.999 0 0 1 2.354 -1.42l.201 -.007h14z" />
            </svg>
          </button>
          <button className="cta--resume border-blax-950 hover:bg-blax-950 hover:text-blax-200 flex shrink-0 cursor-pointer items-center gap-x-3 rounded-lg border-2 px-6 py-3 font-medium active:scale-95">
            <span className="">
              <span className="hidden md:inline">Download</span> Resume
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="currentColor"
              className="icon icon-tabler icons-tabler-filled icon-tabler-file-cv"
            >
              <path
                stroke="none"
                d="M0 0h24v24H0z"
                fill="none"
              />
              <path d="M12 2l.117 .007a1 1 0 0 1 .876 .876l.007 .117v4l.005 .15a2 2 0 0 0 1.838 1.844l.157 .006h4l.117 .007a1 1 0 0 1 .876 .876l.007 .117v9a3 3 0 0 1 -2.824 2.995l-.176 .005h-10a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-14a3 3 0 0 1 2.824 -2.995l.176 -.005zm-2.5 8a2.5 2.5 0 0 0 -2.5 2.5v3a2.5 2.5 0 1 0 5 0a1 1 0 0 0 -2 0a.5 .5 0 1 1 -1 0v-3a.5 .5 0 1 1 1 0a1 1 0 0 0 2 0a2.5 2.5 0 0 0 -2.5 -2.5m6.743 .03a1 1 0 0 0 -1.213 .727l-.53 2.119l-.53 -2.119a1 1 0 1 0 -1.94 .486l1.5 6c.252 1.01 1.688 1.01 1.94 0l1.5 -6a1 1 0 0 0 -.727 -1.213m-1.244 -7.031l4.001 4.001h-4z" />
            </svg>
          </button>
        </motion.div>
      </div>

      <motion.img
        className="hero-image pointer-events-none hidden w-56 select-none md:block lg:w-52 2xl:w-64"
        src="images/abdi/hero.png"
        alt="Portrait of Abdi Guna Setiawan"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
      />
    </section>
  );
};

export default Hero;
