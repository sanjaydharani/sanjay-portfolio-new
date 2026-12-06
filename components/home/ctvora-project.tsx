import { Eyebrow } from '@/components/eyebrow'
import { Reveal, RevealWords } from '@/components/motion/reveal'
import { CinematicButton } from '@/components/cinematic-button'
import { BrowserFrame } from '@/components/project-frames'
import { ctvoraProject as p } from '@/lib/site'

export function CtvoraProject() {
  return (
    <section aria-labelledby="ctvora-heading" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow index="03">FEATURED PROJECT</Eyebrow>
            <h2 id="ctvora-heading" className="mt-6 text-[clamp(2.75rem,10vw,10rem)] font-black leading-[0.85] tracking-[-0.05em]">
              <RevealWords text="CTVORA" />
              <br />
              <RevealWords text="Business" className="font-serif font-normal italic text-amber" delay={0.15} />
            </h2>
          </div>
          <Reveal delay={0.2} className="md:pb-4 md:text-right">
            <p className="text-[11px] font-bold tracking-[0.3em] text-warm-grey">CATEGORY</p>
            <p className="mt-2 text-foreground">{p.category}</p>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor="VISIT" aria-label="Open the live CTVORA Business application in a new tab" className="group block">
            <BrowserFrame src={p.desktopImage} alt="CTVORA Business application preview" url={p.urlLabel} imageClassName="transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
          </a>
        </Reveal>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <p className="text-pretty text-xl leading-relaxed text-foreground/85 md:text-2xl">{p.description}</p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-3 md:col-start-8">
            <p className="text-[11px] font-bold tracking-[0.3em] text-warm-grey">BUILT WITH</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((item) => (
                <li key={item} className="rounded-full border border-foreground/15 px-3 py-1.5 text-xs text-foreground/80">{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="flex flex-col items-start gap-3 md:col-span-2 md:col-start-11">
            <CinematicButton href={p.url} external cursor="VISIT">VIEW LIVE PROJECT</CinematicButton>
            <CinematicButton href="/projects" variant="ghost">DETAILS</CinematicButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
