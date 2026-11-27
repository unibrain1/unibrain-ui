const hsl = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
};
const light = { bg: "#EBEBEB", card: "#FFFFFF", ink: "#1F2328", muted: "#5C6570", line: "#D8DADD", soft: "#F1F2F3", brand: "#2C6CA3", brandInk: "#FFFFFF",
  link: "#2C6CA3", tag: "#FFE45E", tagInk: "#3A3000", skyTop: "#BCD6EC", skyBottom: "#EAF2F9", r1: "#9DB8D0", r2: "#6F93B3", r3: "#46688A", destructive: "2 62% 42%" };
const dark = { bg: "#14171A", card: "#1C2024", ink: "#E8EAEC", muted: "#9AA3AC", line: "#2D3338", soft: "#252A2F", brand: "#6FB0E3", brandInk: "#0C141C",
  link: "#7DB9EA", tag: "#E8C93C", tagInk: "#1E1800", skyTop: "#1B2A3A", skyBottom: "#26384A", r1: "#34506B", r2: "#25405A", r3: "#182C42", destructive: "2 70% 62%" };
const block = (t, dInk) => `
    --background: ${hsl(t.bg)};
    --foreground: ${hsl(t.ink)};
    --card: ${hsl(t.card)};
    --card-foreground: ${hsl(t.ink)};
    --popover: ${hsl(t.card)};
    --popover-foreground: ${hsl(t.ink)};
    --primary: ${hsl(t.brand)};
    --primary-foreground: ${hsl(t.brandInk)};
    --secondary: ${hsl(t.soft)};
    --secondary-foreground: ${hsl(t.ink)};
    --muted: ${hsl(t.soft)};
    --muted-foreground: ${hsl(t.muted)};
    --accent: ${hsl(t.soft)};
    --accent-foreground: ${hsl(t.ink)};
    --destructive: ${t.destructive};
    --destructive-foreground: ${dInk};
    --border: ${hsl(t.line)};
    --input: ${hsl(t.line)};
    --ring: ${hsl(t.brand)};
    --link: ${hsl(t.link)};
    --tag: ${hsl(t.tag)};
    --tag-foreground: ${hsl(t.tagInk)};
    --sky-top: ${hsl(t.skyTop)};
    --sky-bottom: ${hsl(t.skyBottom)};
    --ridge-1: ${hsl(t.r1)};
    --ridge-2: ${hsl(t.r2)};
    --ridge-3: ${hsl(t.r3)};`;
const apps = {
  sommelier: { l: "#8A1E45", d: "#E08AA8", inkL: "#FFFFFF", inkD: "#240A12" },
  mygunlog: { l: "#5F6F2E", d: "#A9BD66", inkL: "#FFFFFF", inkD: "#141806" },
  github: { l: "#8F6A12", d: "#DDB555", inkL: "#FFFFFF", inkD: "#241A02" },
  elan: { l: "#1F6B4A", d: "#6FC79B", inkL: "#FFFFFF", inkD: "#06180F" },
};
let css = "@layer base {\n  :root, [data-base=\"trust\"] {" + block(light, "0 0% 100%") + "\n  }\n  .dark, .dark[data-base=\"trust\"] {" + block(dark, "0 0% 8%") + "\n  }\n";
for (const [n, a] of Object.entries(apps)) {
  css += `  [data-app="${n}"] { --primary: ${hsl(a.l)}; --primary-foreground: ${hsl(a.inkL)}; --ring: ${hsl(a.l)}; }\n`;
  css += `  .dark[data-app="${n}"] { --primary: ${hsl(a.d)}; --primary-foreground: ${hsl(a.inkD)}; --ring: ${hsl(a.d)}; }\n`;
}
css += "}\n";
console.log(css);
