/**
 * Language-aware view of the content in `content.ts`.
 *
 * `content.ts` keeps each entry in the language it was written in (mostly
 * English; some essays and presentations are in Spanish). The files in
 * `translations/` hold the other language for each entry, keyed by a stable
 * id (slug, "org|role", "year|title", ...). Anything without a translation
 * falls back to the original text, so a new entry never breaks the site; it
 * just shows up untranslated until its translation is added.
 */
import {
  education as baseEducation,
  experience as baseExperience,
  gallery as baseGallery,
  languages as baseLanguages,
  profile as baseProfile,
  projects as baseProjects,
  skillGroups as baseSkillGroups,
  timeline as baseTimeline,
  type CvEntry,
  type GalleryItem,
  type Language,
  type Project,
  type SkillGroup,
  type TimelineEntry,
} from "@/lib/content";
import { useLang, type Lang } from "@/lib/i18n";
import { en } from "@/lib/translations/en";
import { es } from "@/lib/translations/es";

export type EducationEntry = (typeof baseEducation)[number];
export type Profile = typeof baseProfile;

export type ContentOverlay = {
  profile?: Partial<Profile>;
  /** keyed by project slug */
  projects?: Record<string, Partial<Project>>;
  /** keyed by `${org}|${role}` */
  experience?: Record<string, Partial<CvEntry>>;
  /** keyed by the original area name */
  skillGroups?: Record<string, Partial<SkillGroup>>;
  /** keyed by the original language name */
  languages?: Record<string, Partial<Language>>;
  /** keyed by the original title */
  education?: Record<string, Partial<EducationEntry>>;
  /** keyed by gallery slug */
  gallery?: Record<string, Partial<GalleryItem>>;
  /** keyed by `${year}|${title}` */
  timeline?: Record<string, Partial<TimelineEntry>>;
};

const overlays: Record<Lang, ContentOverlay> = { en, es };

const MONTHS_ES: Record<string, string> = {
  January: "Enero",
  February: "Febrero",
  March: "Marzo",
  April: "Abril",
  May: "Mayo",
  June: "Junio",
  July: "Julio",
  August: "Agosto",
  September: "Septiembre",
  October: "Octubre",
  November: "Noviembre",
  December: "Diciembre",
  Various: "Varios",
  Jan: "Ene",
  Feb: "Feb",
  Mar: "Mar",
  Apr: "Abr",
  Jun: "Jun",
  Jul: "Jul",
  Aug: "Ago",
  Sep: "Sep",
  Oct: "Oct",
  Nov: "Nov",
  Dec: "Dic",
  Present: "Actualidad",
};

/** Translates month names and "Present" inside dates like "Aug 2026 — Present". */
export function localizeDate(text: string, lang: Lang): string {
  if (lang === "en") return text;
  return text.replace(/\b[A-Z][a-z]+\b/g, (word) => MONTHS_ES[word] ?? word);
}

function merge<T extends object>(item: T, patch: Partial<T> | undefined): T {
  return patch ? { ...item, ...patch } : item;
}

export const experienceKey = (e: CvEntry) => `${e.org}|${e.role}`;
export const timelineKey = (e: TimelineEntry) => `${e.year}|${e.title}`;

export function getContent(lang: Lang) {
  const o = overlays[lang];
  return {
    profile: merge(baseProfile, o.profile),
    projects: baseProjects.map((p) => merge(p, o.projects?.[p.slug])),
    experience: baseExperience.map((e) => {
      const item = merge(e, o.experience?.[experienceKey(e)]);
      return { ...item, period: localizeDate(item.period, lang) };
    }),
    skillGroups: baseSkillGroups.map((g) => merge(g, o.skillGroups?.[g.area])),
    languages: baseLanguages.map((l) => merge(l, o.languages?.[l.name])),
    education: baseEducation.map((e) => {
      const item = merge(e, o.education?.[e.title]);
      return { ...item, period: localizeDate(item.period, lang) };
    }),
    gallery: baseGallery.map((g) => localizeGalleryItem(g, lang)),
    timeline: baseTimeline.map((t) => {
      const item = merge(t, o.timeline?.[timelineKey(t)]);
      return { ...item, month: localizeDate(item.month, lang) };
    }),
  };
}

export function localizeGalleryItem(item: GalleryItem, lang: Lang): GalleryItem {
  return merge(item, overlays[lang].gallery?.[item.slug]);
}

const cache: Partial<Record<Lang, ReturnType<typeof getContent>>> = {};

/** All site content in the current language. */
export function useContent() {
  const lang = useLang();
  return (cache[lang] ??= getContent(lang));
}
