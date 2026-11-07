import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { STATS } from '../../data/catalog';
import { useOrderStart } from '../../hooks/useOrderStart';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';
import { ProductImage } from '../product/ProductImage';
import { MagneticButton } from './MagneticButton';
import { SpiceField } from './SpiceField';
import { SplitText } from './SplitText';

interface Props {
  /** Becomes true once the intro loader has left, so the reveal is seen. */
  ready: boolean;
}

function Float({ mx, my, depth, className, children, delay = 0, play }: { mx: MotionValue<number>; my: MotionValue<number>; depth: number; className?: string; children: ReactNode; delay?: number; play: boolean }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.9 }}
        animate={play ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ delay, type: 'spring', stiffness: 120, damping: 18 }}
        className="size-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Hero({ ready }: Props) {
  const { startOrder } = useOrderStart();
  const reduce = usePrefersReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      rawX.set(Math.max(-1, Math.min(1, e.gamma / 30)));
      rawY.set(Math.max(-1, Math.min(1, (e.beta - 45) / 30)));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('deviceorientation', onTilt, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('deviceorientation', onTilt);
    };
  }, [reduce, rawX, rawY]);

  const glowX = useTransform(mx, (v) => v * -30);
  const glowY = useTransform(my, (v) => v * -20);

  return (
    <section id="top" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-white text-chilli" aria-labelledby="hero-title">
      {/* Keep the product art colourful while giving the hero a clean white background. */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="absolute -right-[20vw] top-[8vh] -z-10 size-[80vw] max-w-[1100px] rounded-full bg-[radial-gradient(circle,rgba(255,195,0,0.34)_0%,rgba(255,138,0,0.15)_38%,transparent_68%)] blur-2xl lg:-right-[8vw] lg:size-[62vw]"
      />
      <SpiceField className="absolute inset-0 -z-10 size-full" />

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 px-4 pt-28 pb-24 sm:px-6 lg:grid-cols-12 lg:gap-4 lg:px-8 lg:pt-24">
        <div className="relative lg:col-span-7">
          <h1 id="hero-title" className="font-display">
            <SplitText
              text="Freelan"
              by="letter"
              play={ready}
              delay={0.1}
              className="block text-[clamp(4.6rem,19vw,12.5rem)] leading-[0.82] font-black tracking-[-0.045em] text-chilli drop-shadow-[0_10px_30px_rgba(74,4,16,0.2)]"
            />
            <SplitText
              text="Pure Sri Lankan flavour, packed fresh."
              by="word"
              play={ready}
              delay={0.45}
              className="mt-4 block max-w-[15ch] text-[clamp(2rem,5.6vw,4.1rem)] leading-[1.02] font-semibold tracking-tight text-black italic"
              wordClassName={(w) => (w.startsWith('flavour') ? 'scribble' : undefined)}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="mt-6 max-w-md text-base leading-relaxed text-maroon/80 sm:text-lg"
          >
            {STATS.products} lines of spices, curry blends, flours, soya and more, ordered by the box for shops, hotels and resellers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <MagneticButton onClick={() => startOrder()}>
              Order now <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Product art cluster */}
        <div className="relative mx-auto aspect-square w-full max-w-[min(88vw,520px)] lg:col-span-5 lg:max-w-none" aria-hidden="true">
          <motion.div
            className="absolute inset-[6%] rounded-full border-2 border-dashed border-turmeric/35"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-[16%] rounded-full bg-turmeric/95 shadow-[inset_0_-30px_60px_rgba(224,122,0,0.55),0_40px_80px_-30px_rgba(74,4,16,0.8)]" />
          <Float mx={mx} my={my} depth={10} play={ready} delay={0.55} className="absolute top-[18%] left-[2%] w-[34%] -rotate-12">
            <ProductImage
              sources={['/products/items/Gemini_Generated_Image_aph63aaph63aaph6.jpg']}
              alt="Freelan spice product"
              shape="canister"
              name="Curry Powder"
              className="size-full drop-shadow-2xl"
              imgClassName="mix-blend-multiply"
              priority
            />
          </Float>
          <Float mx={mx} my={my} depth={22} play={ready} delay={0.7} className="absolute top-[12%] left-[27%] w-[46%]">
            <ProductImage
              sources={['/products/items/Gemini_Generated_Image_kdmi1bkdmi1bkdmi.jpg']}
              alt="Freelan turmeric product"
              shape="pouch"
              name="Turmeric Powder"
              className="size-full drop-shadow-[0_30px_40px_rgba(74,4,16,0.35)]"
              imgClassName="mix-blend-multiply"
              priority
            />
          </Float>
          <Float mx={mx} my={my} depth={14} play={ready} delay={0.85} className="absolute top-[30%] right-[1%] w-[30%] rotate-[10deg]">
            <ProductImage
              sources={['/products/items/Gemini_Generated_Image_f34ct4f34ct4f34c.jpg']}
              alt="Freelan chilli product"
              shape="bottle"
              name="Chilli Crush"
              className="size-full drop-shadow-2xl"
              imgClassName="mix-blend-multiply"
              priority
            />
          </Float>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.35em] text-chilli/70 hover:text-chilli sm:flex"
        aria-label="Scroll down"
      >
        Scroll
        <span className="flex h-11 w-6 justify-center rounded-full border-2 border-chilli/40 pt-2">
          <span className="block h-2.5 w-1 rounded-full bg-turmeric animate-bob" />
        </span>
      </motion.button>
    </section>
  );
}
