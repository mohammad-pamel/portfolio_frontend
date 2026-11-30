// import type { IconType } from "react-icons";
// import { FiCode, FiFileText, FiLayers, FiStar, FiTarget, FiUsers, FiZap } from "react-icons/fi";
// import Section from "@/components/shared/section";
// import { buildAbout } from "@/lib/about";
// import type { ResumeLinks } from "@/lib/resume";
// import { chip, ctaPrimary } from "@/lib/styles";
// import type { Profile, SkillCategoryGroup } from "@/types";

// interface AboutProps {
//   profile: Profile;
//   categories: SkillCategoryGroup[];
//   resume: ResumeLinks;
// }

// const tiles: { icon: IconType; tone: string }[] = [
//   { icon: FiCode, tone: "bg-accent/10 text-accent" },
//   { icon: FiZap, tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
//   { icon: FiUsers, tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
//   { icon: FiTarget, tone: "bg-pink-500/10 text-pink-600 dark:text-pink-400" },
//   { icon: FiLayers, tone: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
//   { icon: FiStar, tone: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
// ];

// export default function About({ profile, categories, resume }: AboutProps) {
//   const { intro, quote, highlights, tags, hasContent } = buildAbout(profile, categories);

//   if (!hasContent) return null;

//   return (
//     <Section id="about"  title="About Me">
//       <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr]">
//         <div>
//           <div className="space-y-5 text-base leading-8 text-muted md:text-lg">
//             {intro.map((paragraph, index) => (
//               <p key={`intro-${index}`}>{paragraph}</p>
//             ))}
//           </div>

//           {quote && (
//             <blockquote className="mt-8 border-l-2 border-accent pl-4 font-mono text-sm italic text-accent/90">
//               “{quote}”
//             </blockquote>
//           )}

//           {tags.length > 0 && (
//             <ul className="mt-6 flex flex-wrap gap-2">
//               {tags.map((tag) => (
//                 <li key={tag} className={chip}>
//                   {tag}
//                 </li>
//               ))}
//             </ul>
//           )}

//           {resume.view && (
//             <a href={resume.view} target="_blank" rel="noopener noreferrer" className={`${ctaPrimary} mt-8`}>
//               <FiFileText size={15} aria-hidden />
//               Resume
//             </a>
//           )}
//         </div>

//         {highlights.length > 0 && (
//           <ul className="grid gap-5 sm:grid-cols-2">
//             {highlights.map((item, index) => {
//               const tile = tiles[index % tiles.length];
//               return (
//                 <li
//                   key={`${item.title}-${index}`}
//                   className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40"
//                 >
//                   <span
//                     aria-hidden
//                     className="absolute right-4 top-2 text-6xl font-bold text-ink/[0.05]"
//                   >
//                     {String(index + 1).padStart(2, "0")}
//                   </span>
//                   <span className={`flex size-12 items-center justify-center rounded-xl ${tile.tone}`}>
//                     <tile.icon size={20} aria-hidden />
//                   </span>
//                   <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
//                   {item.text && <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>}
//                 </li>
//               );
//             })}
//           </ul>
//         )}
//       </div>
//     </Section>
//   );
// }





import type { IconType } from "react-icons";
import { FiBookOpen, FiCode, FiCpu, FiFileText } from "react-icons/fi";
import { LuPuzzle } from "react-icons/lu";
import Section from "@/components/shared/section";
import { buildAbout } from "@/lib/about";
import type { ResumeLinks } from "@/lib/resume";
import { chip, ctaPrimary } from "@/lib/styles";
import type { Profile, SkillCategoryGroup } from "@/types";

interface AboutProps {
  profile: Profile;
  categories: SkillCategoryGroup[];
  resume: ResumeLinks;
}

// Fixed cards shown on the right. Change the titles or icons here.
const focusAreas: { title: string; icon: IconType; tone: string }[] = [
  { title: "Problem Solving", icon: LuPuzzle, tone: "bg-accent/10 text-accent" },
  { title: "Clean Code", icon: FiCode, tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  { title: "AI Integration", icon: FiCpu, tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  { title: "Continuous Learning", icon: FiBookOpen, tone: "bg-pink-500/10 text-pink-600 dark:text-pink-400" },
];

export default function About({ profile, categories, resume }: AboutProps) {
  const { intro, quote, tags, hasContent } = buildAbout(profile, categories);

  if (!hasContent) return null;

  return (
    <Section id="about" title="About Me">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          {/* <div className="space-y-5 text-base leading-8 text-muted md:text-lg">
            {intro.map((paragraph, index) => (
              <p key={`intro-${index}`}>{paragraph}</p>
            ))}
          </div> */}
          <div className="space-y-5 text-justify hyphens-auto text-base leading-8 text-muted md:text-lg">
  {intro.map((paragraph, index) => (
    <p key={`intro-${index}`}>{paragraph}</p>
  ))}
</div>

          {quote && (
            <blockquote className="mt-8 border-l-2 border-accent pl-4 font-mono text-sm italic text-accent/90">
              “{quote}”
            </blockquote>
          )}

          {/* {tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag} className={chip}>
                  {tag}
                </li>
              ))}
            </ul>
          )} */}

          <ul className="mt-6 flex flex-wrap gap-2">
                <li className={chip}>
                  FRONTEND
                </li>
                <li className={chip}>
                  BACKEND
                </li>
                <li className={chip}>
                  FULL STACK
                </li>
            </ul>

          {resume.view && (
            <a href={resume.view} target="_blank" rel="noopener noreferrer" className={`${ctaPrimary} mt-8`}>
              <FiFileText size={15} aria-hidden />
              Resume
            </a>
          )}
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {focusAreas.map((item, index) => (
            <li
              key={item.title}
              className="relative flex min-h-44 flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-line bg-surface p-6 text-center transition-colors hover:border-accent/40"
            >
              <span
                aria-hidden
                className="absolute right-4 top-2 text-6xl font-bold text-ink/[0.05]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={`flex size-14 items-center justify-center rounded-2xl ${item.tone}`}>
                <item.icon size={24} aria-hidden />
              </span>
              <h3 className="text-lg font-semibold">{item.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}