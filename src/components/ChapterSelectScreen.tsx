import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Info, Lock, Smartphone, X } from 'lucide-react';
import { ChapterInfo } from '../types/phone';

interface ChapterSelectScreenProps {
  chapters: ChapterInfo[];
  onSelectChapter: (chapterId: number) => void;
}

const ABOUT_PARAGRAPHS = [
  'Hello! This is Sidney!',
  'First of all, I’d like to thank you for taking a little time to experience this story. Before anything else, though, I want to be transparent about a few things regarding how this format was created.',
  'Those who know me know that I’m a Design graduate. Because of that, I took two semesters of Interface and learned the basics of coding in university, where I had the chance to build apps for projects and prototypes with classmates and with the help of my professor.',
  'However, I’m not a coding expert or a professional programmer—what I know how to do is the basics, along with what I picked up in university and from simple online tutorials. So I want to be clear that the code for this site was partially AI-assisted (transitions, special effects, folder organization, and specific triggers).',
  'As for the audio, some of it was made by me, and some comes from free audio on pixabay.com. All the images are either from Pinterest or drawn by me.',
  'I got the idea to make it in this format because a few weeks ago, a Twitter user created an app for making interactive AUs (@jeanverseis)—so check out her page to learn more and use it if you want to make something similar too. This project is heavily inspired by Jean’s project, so you’ll see some pretty similar elements. I didn’t use her platform because my story is long and would need lots of chapters and different ways of telling the story, but the app she created is really cool and great for shorter stories!!',
  'Lastly, this story is an adaptation of a YouTube web series called O Coelho Maldito ("The Cursed Rabbit") by Fernando Cardoso, released on August 18, 2007.',
];

export const ChapterSelectScreen: React.FC<ChapterSelectScreenProps> = ({
  chapters,
  onSelectChapter,
}) => {
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    if (!aboutOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAboutOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [aboutOpen]);

  return (
    <div className="flex min-h-[100dvh] w-full flex-col justify-between bg-black px-5 py-7 text-white">
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col justify-center">
        {/* Case Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-semibold tracking-wider text-red-400 uppercase">
              Interactive AU · Gyeong-gwan
            </p>
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0e0e12] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/30 hover:bg-[#14141a] hover:text-white active:scale-95"
            >
              <Info className="h-3 w-3 text-zinc-400" />
              About
            </button>
          </div>
          <h1 className="mt-1.5 text-[28px] leading-tight font-bold tracking-tight text-white [text-wrap:balance]">
            THE BUNNY CURSED
          </h1>
          <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-400">
            Undercover as a university student, Detective Lee Sanghyeok tracks leads on his phone as the 2008 murders return.
          </p>
        </motion.div>

        {/* Vertically Stacked Chapter List */}
        <div className="mt-7 flex flex-col gap-3.5">
          {chapters.map((chapter, idx) => (
            <motion.button
              key={chapter.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.26,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => {
                if (chapter.unlocked) {
                  setLockedNotice(null);
                  onSelectChapter(chapter.id);
                } else {
                  setLockedNotice(
                    `${chapter.code} (${chapter.title}) unlocks after completing the previous chapter or using Skip Chapter in the top bar.`
                  );
                }
              }}
              className={`group flex w-full flex-col rounded-2xl border p-4.5 text-left transition-all ${
                chapter.unlocked
                  ? 'border-white/15 bg-[#0e0e12] hover:border-white/30 hover:bg-[#14141a] active:scale-[0.99]'
                  : 'border-white/10 bg-[#08080a] opacity-70 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-zinc-400">
                <span>{chapter.code}</span>
                <span
                  className={
                    chapter.unlocked ? 'text-emerald-400' : 'text-zinc-500'
                  }
                >
                  {chapter.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>

              <h2 className="font-special-elite mt-2 text-[18px] tracking-tight text-white">
                {chapter.title}
              </h2>
              <p className="mt-0.5 text-[12.5px] font-medium text-zinc-400">
                {chapter.subtitle}
              </p>

              <p className="font-special-elite mt-2.5 text-[13px] leading-relaxed text-zinc-300">
                {chapter.summary}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[12.5px] font-semibold">
                {chapter.unlocked ? (
                  <>
                    <span className="inline-flex items-center gap-2 text-white">
                      <Smartphone className="h-4 w-4 text-zinc-300" />
                      Open Phone
                    </span>
                    <ArrowRight className="h-4 w-4 text-zinc-300 transition-transform group-hover:translate-x-1" />
                  </>
                ) : (
                  <span className="inline-flex items-center gap-2 text-zinc-500">
                    <Lock className="h-3.5 w-3.5" />
                    Chapter Locked
                  </span>
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {lockedNotice && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-white/15 bg-[#111115] px-4 py-3 text-[12.5px] leading-snug text-zinc-300"
          >
            {lockedNotice}
          </div>
        )}
      </div>

      <footer className="mx-auto mt-7 flex w-full max-w-[430px] items-center justify-between border-t border-white/10 pt-4 text-[12px] text-zinc-500">
        <span>Device: Lee S.</span>
        <span>Select a chapter to start</span>
      </footer>

      <AnimatePresence>
        {aboutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setAboutOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82dvh] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e12] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-red-400 uppercase">
                    Creator Note
                  </p>
                  <h2
                    id="about-modal-title"
                    className="mt-0.5 text-[16px] font-bold tracking-tight text-white"
                  >
                    About This Project
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setAboutOpen(false)}
                  aria-label="Close about dialog"
                  className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4 text-[13.5px] leading-relaxed text-zinc-300">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                <p className="pt-1 text-zinc-200">
                  Thank you,
                  <br />
                  Sidney.
                </p>
              </div>

              <div className="border-t border-white/10 px-5 py-3">
                <button
                  type="button"
                  onClick={() => setAboutOpen(false)}
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/15 active:scale-[0.99]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
