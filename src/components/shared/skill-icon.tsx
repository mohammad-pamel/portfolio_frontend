import type { IconType } from "react-icons";
import { FiCode } from "react-icons/fi";
import * as Si from "react-icons/si";

// Server-only: icons render to plain SVG, no JavaScript is sent to the browser.
const simpleIcons = Si as unknown as Record<string, IconType | undefined>;

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/c\+\+/g, "cpp")
    .replace(/c#/g, "csharp")
    .replace(/\.net/g, "dotnet")
    .replace(/[^a-z0-9]/g, "");
}

// Names that do not match the Simple Icons export name directly.
const aliases: Record<string, string[]> = {
  js: ["SiJavascript"],
  ts: ["SiTypescript"],
  html: ["SiHtml5"],
  css: ["SiCss3", "SiCss"],
  css3: ["SiCss3", "SiCss"],
  react: ["SiReact"],
  reactjs: ["SiReact"],
  next: ["SiNextdotjs"],
  nextjs: ["SiNextdotjs"],
  node: ["SiNodedotjs"],
  nodejs: ["SiNodedotjs"],
  express: ["SiExpress"],
  expressjs: ["SiExpress"],
  postgres: ["SiPostgresql"],
  mongo: ["SiMongodb"],
  tailwind: ["SiTailwindcss"],
  reduxtoolkit: ["SiRedux"],
  reactquery: ["SiReactquery"],
  tanstackquery: ["SiReactquery"],
  vscode: ["SiVisualstudiocode", "SiVscodium"],
  aws: ["SiAmazonwebservices", "SiAmazonaws"],
  cpp: ["SiCplusplus"],
  csharp: ["SiCsharp", "SiDotnet"],
  dotnet: ["SiDotnet"],
  java: ["SiOpenjdk", "SiJava"],
  socketio: ["SiSocketdotio"],
  jwt: ["SiJsonwebtokens"],
  vue: ["SiVuedotjs"],
  vuejs: ["SiVuedotjs"],
  three: ["SiThreedotjs"],
  threejs: ["SiThreedotjs"],
  restapi: ["SiPostman"],
  api: ["SiPostman"],
};

// Official brand colors. Black brands are left out so they follow the theme text color.
const brandColors: Record<string, string> = {
  react: "#61dafb", reactjs: "#61dafb", typescript: "#3178c6", ts: "#3178c6",
  javascript: "#f7df1e", js: "#f7df1e", tailwindcss: "#06b6d4", tailwind: "#06b6d4",
  nodejs: "#5fa04e", node: "#5fa04e", nodedotjs: "#5fa04e", python: "#3776ab",
  graphql: "#e10098", postgresql: "#4169e1", postgres: "#4169e1", mongodb: "#47a248",
  mongo: "#47a248", mongoose: "#c0392b", prisma: "#5a67d8", mysql: "#4479a1",
  redis: "#ff4438", sqlite: "#0f80cc", docker: "#2496ed", git: "#f05032",
  gitlab: "#fc6d26", netlify: "#00c7b7", figma: "#f24e1e", postman: "#ff6c37",
  linux: "#fcc624", aws: "#ff9900", amazonwebservices: "#ff9900", firebase: "#ffca28",
  supabase: "#3fcf8e", html: "#e34f26", html5: "#e34f26", css: "#1572b6", css3: "#1572b6",
  sass: "#cc6699", bootstrap: "#7952b3", redux: "#764abc", reduxtoolkit: "#764abc",
  reactquery: "#ff4154", tanstackquery: "#ff4154", zod: "#3e67b1", vite: "#646cff",
  webpack: "#8dd6f9", jest: "#c21325", npm: "#cb3837", pnpm: "#f69220", yarn: "#2c8ebb",
  vscode: "#007acc", visualstudiocode: "#007acc", java: "#ed8b00", c: "#a8b9cc",
  cpp: "#00599c", csharp: "#512bd4", php: "#777bb4", laravel: "#ff2d20",
  fastapi: "#009688", nestjs: "#e0234e", jwt: "#d63aff", jsonwebtokens: "#d63aff",
  cloudinary: "#3448c5", stripe: "#635bff", nginx: "#009639", kubernetes: "#326ce5",
  vue: "#4fc08d", vuejs: "#4fc08d", angular: "#dd0031", svelte: "#ff3e00",
  nuxt: "#00dc82", astro: "#ff5d01", framer: "#0055ff", framermotion: "#0055ff",
  mui: "#007fff", materialui: "#007fff", chakraui: "#319795", babel: "#f9dc3e",
  eslint: "#4b32c3", prettier: "#f7b93e", slack: "#e01e5a", trello: "#0052cc",
  jira: "#0052cc", discord: "#5865f2", linkedin: "#0a66c2", firebase_: "#ffca28",
  railway: "#a855f7", render: "#46e3b7", heroku: "#430098", digitalocean: "#0080ff",
  cloudflare: "#f38020", openai: "#10a37f", rust: "#dea584", go: "#00add8", golang: "#00add8",
  kotlin: "#7f52ff", swift: "#f05138", flutter: "#02569b", dart: "#0175c2",
  wordpress: "#21759b", shopify: "#7ab55c", electron: "#47848f", deno: "#70ffaf", bun: "#fbf0df",
};

// Every Simple Icons export by its lowercase name: "SiPostgresql" -> "postgresql".
const iconByKey = new Map<string, IconType>();
for (const [exportName, icon] of Object.entries(simpleIcons)) {
  if (icon && exportName.startsWith("Si")) {
    iconByKey.set(exportName.slice(2).toLowerCase(), icon);
  }
}

function lookup(key: string): IconType | null {
  for (const candidate of aliases[key] ?? []) {
    const icon = simpleIcons[candidate];
    if (icon) return icon;
  }

  const direct = iconByKey.get(key);
  if (direct) return direct;

  // "Next.js" -> "nextjs" -> "nextdotjs", and "Express.js" -> "express"
  if (key.length > 2 && key.endsWith("js")) {
    const stem = key.slice(0, -2);
    return iconByKey.get(`${stem}dotjs`) ?? iconByKey.get(stem) ?? null;
  }
  return null;
}

function resolveIcon(
  ...names: Array<string | null | undefined>
): { Icon: IconType; key: string } | null {
  for (const name of names) {
    if (!name) continue;
    const key = normalize(name);
    if (!key) continue;
    const Icon = lookup(key);
    if (Icon) return { Icon, key };
  }
  return null;
}

interface SkillIconProps {
  name: string;
  icon?: string | null;
  size?: number;
  className?: string;
  colored?: boolean;
}

export default function SkillIcon({
  name,
  icon,
  size = 22,
  className,
  colored = true,
}: SkillIconProps) {
  // Admin may have uploaded a custom icon image.
  if (icon && /^(https?:)?\/\//.test(icon)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={className}
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    );
  }

  const found = resolveIcon(icon, name);
  if (!found) return <FiCode size={size} aria-hidden className={className} />;

  const color = colored ? brandColors[found.key] : undefined;
  return (
    <found.Icon
      size={size}
      aria-hidden
      className={className}
      style={color ? { color } : undefined}
    />
  );
}
