import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { STATS } from '../../data/catalog';
import { useOrderStart } from '../../hooks/useOrderStart';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

interface Props {
  /** Becomes true once the intro loader has left, so the reveal is seen. */
  ready: boolean;
}

export function Hero({ ready }: Props) {
  const { startOrder } = useOrderStart();

  return (
    <section id="top" className="relative flex min-h-[90svh] flex-col overflow-hidden bg-white text-chilli" aria-labelledby="hero-title">
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 pt-32 pb-24 text-center sm:px-6 lg:px-8 lg:pt-28">
        <div className="flex w-full flex-col items-center">
          <p className="mb-6 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-maroon/65">
            <span className="h-px w-8 bg-chilli" aria-hidden="true" />
            Sri Lankan food supply
          </p>
          <h1 id="hero-title" className="font-display">
            <SplitText
              text="Freelan"
              by="letter"
              play={ready}
              delay={0.1}
              className="block text-center text-[clamp(4.6rem,15vw,9.5rem)] leading-[0.88] font-black tracking-[-0.035em] text-chilli"
            />
            <SplitText
              text="Pure Sri Lankan flavour, packed fresh."
              by="word"
              play={ready}
              delay={0.45}
              className="mt-5 block max-w-none text-center text-[clamp(2rem,5vw,3.8rem)] leading-[1.04] font-semibold tracking-tight text-black italic"
              wordClassName={(w) => (w.startsWith('flavour') ? 'scribble' : undefined)}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="mt-7 w-full text-center text-base leading-7 text-maroon/75 sm:text-lg sm:leading-8"
          >
            {STATS.products} lines of spices, curry blends, flours, soya and more, ordered by the box for shops, hotels and resellers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            <MagneticButton variant="chilli" onClick={() => startOrder()}>
              Order now <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-chilli/70 hover:text-chilli sm:flex"
        aria-label="Scroll down"
      >
        Scroll
        <span className="flex h-11 w-6 justify-center rounded-full border-2 border-chilli/40 pt-2">
          <span className="block h-2.5 w-1 rounded-full bg-chilli animate-bob" />
        </span>
      </motion.button>
    </section>
  );
}
