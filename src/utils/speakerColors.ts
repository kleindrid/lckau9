export function getSpeakerColorClass(speaker?: string): string {
  if (!speaker) return 'text-amber-300';
  const s = speaker.trim().replace(/\.$/, '').toLowerCase();

  // Audio / System metadata
  if (s.includes('audio file')) return 'text-red-300';
  if (
    s.includes('audio cue') ||
    s.includes('line audio') ||
    s.includes('microphone muffled') ||
    s.includes('signal lost')
  ) {
    return 'text-zinc-400';
  }

  // Characters — each assigned a distinct, consistent color across the entire story
  if (s.includes('sanghyeok')) return 'text-sky-400';
  if (s.includes('minseok')) return 'text-orange-300';
  if (s.includes('wangho')) return 'text-amber-300';
  if (s.includes('suhwan')) return 'text-cyan-300';
  if (
    s.includes('jaehyuk') ||
    s.includes('bunny killer') ||
    s === 'killer' ||
    s.includes('unknown voice')
  ) {
    return 'text-red-400';
  }
  if (s === 'kyu' || s.includes('hyukkyu')) return 'text-teal-300';
  if (s.includes('mingyu')) return 'text-emerald-300';
  if (s.includes('siwoo')) return 'text-pink-300';
  if (s.includes('dohyeon')) return 'text-violet-300';
  if (s.includes('hyunjoon') || s.includes('hyunjun')) return 'text-indigo-300';
  if (s === 'moon') return 'text-fuchsia-300';
  if (s.includes('jinseong')) return 'text-lime-300';
  if (s.includes('inspector kang') || s === 'kang') return 'text-yellow-200';
  if (s.includes('eunhee')) return 'text-rose-300';
  if (s.includes('unknown woman')) return 'text-rose-200';
  if (s.includes('police') || s.includes('investigative')) {
    return 'text-blue-300';
  }

  return 'text-slate-300';
}

export function getDialogueCardBorderClass(speaker?: string): string {
  if (!speaker) return 'border-white/15 bg-[#121826]';
  const s = speaker.trim().replace(/\.$/, '').toLowerCase();

  if (s.includes('sanghyeok')) return 'border-sky-400/25 bg-[#111928]';
  if (s.includes('minseok')) return 'border-orange-300/25 bg-[#1c1614]';
  if (s.includes('wangho')) return 'border-amber-300/25 bg-[#1c1812]';
  if (s.includes('suhwan')) return 'border-cyan-300/25 bg-[#111c22]';
  if (
    s.includes('jaehyuk') ||
    s.includes('bunny killer') ||
    s === 'killer' ||
    s.includes('unknown voice')
  ) {
    return 'border-red-400/25 bg-[#201215]';
  }
  if (s === 'kyu' || s.includes('hyukkyu')) return 'border-teal-300/25 bg-[#111c1b]';
  if (s.includes('mingyu')) return 'border-emerald-300/25 bg-[#111c17]';
  if (s.includes('siwoo')) return 'border-pink-300/25 bg-[#1f131b]';
  if (s.includes('dohyeon')) return 'border-violet-300/25 bg-[#181424]';
  if (s.includes('hyunjoon') || s.includes('hyunjun')) {
    return 'border-indigo-300/25 bg-[#141626]';
  }
  if (s === 'moon') return 'border-fuchsia-300/25 bg-[#1d1322]';
  if (s.includes('jinseong')) return 'border-lime-300/25 bg-[#151c12]';
  if (s.includes('inspector kang') || s === 'kang') {
    return 'border-yellow-200/25 bg-[#1b1a12]';
  }
  if (s.includes('eunhee') || s.includes('unknown woman')) {
    return 'border-rose-300/25 bg-[#1f1317]';
  }

  return 'border-sky-400/20 bg-[#121826]';
}
