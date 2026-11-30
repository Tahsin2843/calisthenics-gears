import { PiggyBank, Car, Clock, Dumbbell } from 'lucide-react';

const ADVANTAGES = [
  {
    icon: PiggyBank,
    title: 'Save Money',
    desc: 'One-time gear investment equals 1 month of Dhaka gym fees. Zero renewal fees ever.',
  },
  {
    icon: Car,
    title: 'Save Time',
    desc: 'Skip 2 hours of gruesome gridlock traffic. Step into your room and blast sets immediately.',
  },
  {
    icon: Clock,
    title: 'Train Anytime',
    desc: 'Your doorframe is open 24/7. Midnight pull-up supersets or 5 AM pre-work grind.',
  },
  {
    icon: Dumbbell,
    title: 'Build Real Power',
    desc: 'True relative bodyweight mastery. Hardened tendons, iron core, and functional muscle.',
  },
];

export default function WhyTrainAtHome() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-2 h-2 bg-[#ff5628] inline-block" />
          <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
            The Home Advantage
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
          Why Train At Home?
        </h2>
        <p className="text-sm text-[#c8c6c5] mt-1">
          Break free from expensive, overcrowded commercial gyms.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {ADVANTAGES.map((adv) => {
          const Icon = adv.icon;
          return (
            <div
              key={adv.title}
              className="p-4 sm:p-5 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex flex-col gap-2.5"
            >
              <div className="w-10 h-10 rounded bg-[#201f1f] flex items-center justify-center text-[#ff5628]">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-display text-lg uppercase text-[#e5e2e1] font-semibold">
                {adv.title}
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed text-[#c8c6c5]">
                {adv.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
