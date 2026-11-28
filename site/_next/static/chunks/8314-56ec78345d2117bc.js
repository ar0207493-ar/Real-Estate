(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[8314],{20063:(e,n,t)=>{"use strict";var r=t(47260);t.o(r,"usePathname")&&t.d(n,{usePathname:function(){return r.usePathname}}),t.o(r,"useRouter")&&t.d(n,{useRouter:function(){return r.useRouter}}),t.o(r,"useSearchParams")&&t.d(n,{useSearchParams:function(){return r.useSearchParams}})},23231:e=>{e.exports={em:"darna-header-em",invisible:"darna-header-invisible","desktop-only":"darna-header-desktop-only","mobile-only":"darna-header-mobile-only",underline:"darna-header-underline","dropdown-item":"darna-header-dropdown-item","dropdown-content":"darna-header-dropdown-content","dropdown-trigger":"darna-header-dropdown-trigger",underlined:"darna-header-underlined",outlined:"darna-header-outlined",wrapper:"darna-header-wrapper",content:"darna-header-content",dark:"darna-header-dark","burger-control":"darna-header-burger-control","-opened":"darna-header--opened",transparent:"darna-header-transparent","-fixed":"darna-header--fixed","-hidden":"darna-header--hidden",logo:"darna-header-logo",nav:"darna-header-nav","nav-item":"darna-header-nav-item","nav-arrow":"darna-header-nav-arrow","-rotated":"darna-header--rotated",actions:"darna-header-actions",beta:"darna-header-beta"}},30900:(e,n,t)=>{"use strict";t.d(n,{$:()=>s});var r=t(95155),o=t(2821),i=t(36808),a=t.n(i),d=t(12115);let l=({size:e=40,color:n="currentColor",thickness:t=4,className:o=""})=>(0,r.jsx)("div",{className:o,style:{width:e,height:e},children:(0,r.jsx)("svg",{viewBox:"0 0 50 50",xmlns:"http://www.w3.org/2000/svg",children:(0,r.jsx)("circle",{cx:"25",cy:"25",r:"20",fill:"none",stroke:n,strokeWidth:t,strokeDasharray:"80, 200",strokeDashoffset:"0",children:(0,r.jsx)("animateTransform",{attributeName:"transform",type:"rotate",from:"0 25 25",to:"360 25 25",dur:"1s",repeatCount:"indefinite"})})})}),s=(0,d.forwardRef)(({color:e="primary",onClick:n,iconAfter:t,iconBefore:i,isDisabled:s,className:u,inversed:c,id:_,type:m="button",text:p,showIconOnMobile:h=!0,mobileText:b,asChild:f=!1,children:g,isLoading:v,...x},w)=>{let y=(0,o.A)(a()["button-round"],e&&a()[`color-${e}`],u,c&&a().inversed),j=(0,r.jsxs)("div",{className:a().content,children:[i&&(0,r.jsx)("span",{className:(0,o.A)(a()["icon-before"],!h&&a()["hide-on-mobile"]),children:i}),(0,r.jsx)("div",{className:(0,o.A)(a()["button-round-text"],b&&a()["button-round-text-desktop"]),children:(0,r.jsx)("span",{"data-text":p,children:p})}),b&&(0,r.jsx)("div",{className:(0,o.A)(a()["button-round-text"],a()["button-round-text-mobile"]),children:(0,r.jsx)("span",{children:b})}),v?(0,r.jsx)("div",{className:a()["loading-container"],children:(0,r.jsx)(l,{size:16})}):t?(0,r.jsx)("span",{className:(0,o.A)(a()["icon-after"],!h&&a()["hide-on-mobile"]),children:t}):null]});return f&&g?(0,d.cloneElement)(g,{...x,className:(0,o.A)(g.props.className,y),children:j}):(0,r.jsx)("button",{ref:w,type:m,className:y,onClick:n,disabled:s||v,...x,id:_,children:j})});s.displayName="Button"},36808:e=>{e.exports={em:"darna-button-em",invisible:"darna-button-invisible","desktop-only":"darna-button-desktop-only","mobile-only":"darna-button-mobile-only",underline:"darna-button-underline","dropdown-item":"darna-button-dropdown-item","dropdown-content":"darna-button-dropdown-content","dropdown-trigger":"darna-button-dropdown-trigger",underlined:"darna-button-underlined",outlined:"darna-button-outlined",button:"darna-button-button","button-round":"darna-button-button-round","icon-button":"darna-button-icon-button","button-round-text":"darna-button-button-round-text","button-round-text-mobile":"darna-button-button-round-text-mobile","button-round-text-desktop":"darna-button-button-round-text-desktop","color-primary":"darna-button-color-primary",inversed:"darna-button-inversed","color-secondary":"darna-button-color-secondary",content:"darna-button-content","content-icon":"darna-button-content-icon","icon-before":"darna-button-icon-before","icon-after":"darna-button-icon-after","hide-on-mobile":"darna-button-hide-on-mobile","loading-container":"darna-button-loading-container"}},90918:(e,t,n)=>{var DarnaNeighborhoodsSource = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var stdin_exports = {};
  __export(stdin_exports, {
    createNeighborhoods: () => createNeighborhoods
  });
  function createNeighborhoods(runtime) {
    const React = runtime(12115), { useState, useRef, useLayoutEffect, useMemo } = React, guides = [{ "path": "/neighborhoods/brooklyn/williamsburg", "name": "Riverside Skyline", "region": "Urban Living", "area": "Urban Living", "tagline": "Open city views, tall residential buildings and a greener urban edge.", "image": "/assets/photography/city-river.jpg", "paragraphs": ["A skyline of contemporary residential towers rises above established streets and a broad green landscape. The river-edge setting in the photograph gives the urban scene a more open, spacious character.", "This collection focuses on the relationship between higher-density living and open outlooks. When comparing an apartment, consider the view, the orientation of the rooms and the connection between private space and the wider setting."], "facts": [{ "label": "Architectural character", "items": ["Contemporary residential towers", "A broad green landscape", "Long views across the urban area"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/queens/astoria", "name": "Heritage Gardens", "region": "Garden Neighborhoods", "area": "Garden Neighborhoods", "tagline": "Traditional architecture framed by mature trees and generous gardens.", "image": "/assets/photography/garden-home.jpg", "paragraphs": ["A broad covered veranda, gabled roof and mature planting define this traditional residential setting. The house sits comfortably within its lawn, with trees creating privacy and seasonal character.", "The appeal lies in the transition between house and garden. Look closely at the covered outdoor areas, the approach to the entrance and the relationship between established planting and the main living spaces."], "facts": [{ "label": "Architectural character", "items": ["Traditional gabled architecture", "A deep covered veranda", "Mature trees and open lawn"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/manhattan/chelsea", "name": "Central Skyline", "region": "Urban Living", "area": "Urban Living", "tagline": "A changing cityscape with contemporary towers and established streets.", "image": "/assets/photography/city-buildings.jpg", "paragraphs": ["Contemporary towers and active construction sit within a wide urban panorama. Established low-rise streets, taller buildings and visible green spaces give the setting a layered architectural character.", "This collection looks at urban change through the built environment. Compare the character of a building with the surrounding scale, the outlook from its rooms and the practical details of its entrance and shared spaces."], "facts": [{ "label": "Architectural character", "items": ["Contemporary tower forms", "A mix of old and new building scales", "A broad urban outlook"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/manhattan/upper-west-side", "name": "Cedar Park", "region": "Residential Streets", "area": "Residential Streets", "tagline": "Red-brick homes, considered frontages and a welcoming arrival.", "image": "/assets/photography/brick-home.jpg", "paragraphs": ["Red brick, white trim and a pitched roof create a familiar residential character. A covered entrance and double garage organise the frontage, while the driveway gives the home a clearly defined approach.", "The focus here is on practical, well-presented housing. Notice the balance between garden and driveway, the position of the entrance and the way the exterior materials will shape the experience of arriving home."], "facts": [{ "label": "Architectural character", "items": ["Red-brick exterior", "Covered front entrance", "Integrated double garage"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/hoboken-north-jersey/hoboken", "name": "Metropolitan Quarter", "region": "Urban Living", "area": "Urban Living", "tagline": "A closer perspective on contemporary city living and development.", "image": "/assets/photography/city-aerial.jpg", "paragraphs": ["An elevated view reveals the relationship between residential towers, streets and new development. The photograph captures both the density of the city and the smaller spaces between its buildings.", "Urban property is shaped by more than its floor plan. Consider the surrounding building forms, the quality of the outlook and the distinction between a private interior and the activity of the streets below."], "facts": [{ "label": "Architectural character", "items": ["High-rise residential architecture", "An established street network", "An evolving development setting"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/hoboken-north-jersey/downtown-jersey-city", "name": "Heritage Avenue", "region": "Residential Streets", "area": "Residential Streets", "tagline": "Distinctive rooflines, covered verandas and established planting.", "image": "/assets/photography/coastal-home.jpg", "paragraphs": ["Steep gables, projecting rooflines and a wraparound veranda give this home a strong architectural identity. The exterior combines traditional detailing with a sheltered relationship to its garden.", "Character properties reward a closer look at their proportions and original features. Explore how porches, windows and mature planting contribute to the setting, alongside the practical needs of day-to-day use."], "facts": [{ "label": "Architectural character", "items": ["Steep gabled rooflines", "Wraparound covered veranda", "Mature garden edges"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/hoboken-north-jersey/weehawken", "name": "Maple Grove", "region": "Residential Streets", "area": "Residential Streets", "tagline": "A composed residential street with porches, lawns and clear frontages.", "image": "/assets/photography/suburban-home.jpg", "paragraphs": ["A red-fronted house with white detailing stands within a tidy residential streetscape. Front lawns, planting beds and a direct pedestrian path give the setting an ordered, approachable feel.", "The appeal is in the everyday details: a defined front entrance, a manageable garden and a comfortable relationship with neighboring homes. Compare the frontage with the way you would like to use your outdoor space."], "facts": [{ "label": "Architectural character", "items": ["Covered porch entrance", "Defined garden frontage", "Coordinated residential architecture"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/greater-hartford/west-hartford", "name": "Courtyard District", "region": "Garden Neighborhoods", "area": "Garden Neighborhoods", "tagline": "Low-profile architecture with clean lines and a sheltered entrance.", "image": "/assets/photography/timber-home.jpg", "paragraphs": ["A contemporary single-storey residence uses pale walls, dark glazing and a low roofline to create a calm, horizontal composition. A broad forecourt leads towards a recessed front entrance.", "This collection explores homes with a direct relationship to the ground. Look at the circulation around the building, the position of its doors and windows and the way the outdoor approach connects with the interior."], "facts": [{ "label": "Architectural character", "items": ["Single-storey contemporary form", "Dark-framed windows", "Sheltered, recessed entrance"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/greater-hartford/hartford-west-end", "name": "Willow Park", "region": "Residential Streets", "area": "Residential Streets", "tagline": "Contemporary family-scale homes with lawns and a polished frontage.", "image": "/assets/photography/family-home.jpg", "paragraphs": ["Pitched roofs, pale masonry and darker upper cladding create a coherent residential streetscape. Open lawns and integrated garages give the homes a practical, well-maintained appearance.", "The setting brings together familiar house forms and contemporary finishes. Consider how the entrance, parking and garden areas relate to the interior layout and the everyday needs of a household."], "facts": [{ "label": "Architectural character", "items": ["Pitched roof architecture", "Open front lawns", "Integrated garage frontage"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }, { "path": "/neighborhoods/greater-hartford/glastonbury", "name": "Canopy Lane", "region": "Garden Neighborhoods", "area": "Garden Neighborhoods", "tagline": "A leafy residential setting with a traditional home beneath mature trees.", "image": "/assets/photography/front-porch.jpg", "paragraphs": ["Large shade trees frame a traditional house with pale exterior detailing and a sheltered front porch. The layered planting gives the home a quiet, established presence within its surroundings.", "The character comes from the balance of architecture and landscape. Pay attention to the entrance approach, the cover provided by trees and the way a garden can define the feel of a home before you step inside."], "facts": [{ "label": "Architectural character", "items": ["Mature tree canopy", "Sheltered front porch", "A layered garden setting"], "text": "" }, { "label": "What to look for", "items": ["The relationship between interior and exterior space", "Natural light, outlook and orientation", "The entrance, frontage and surrounding landscape"], "text": "" }, { "label": "A considered perspective", "items": [], "text": "Use the architectural setting as a starting point, then compare the individual property with your own priorities for layout, comfort and everyday use." }] }];
    const regions = ["All places", "Urban Living", "Residential Streets", "Garden Neighborhoods"];
    function Arrow({ down = false }) {
      return /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", style: down ? { transform: "rotate(90deg)" } : void 0 }, /* @__PURE__ */ React.createElement("path", { d: "M4 12h15m-6-6 6 6-6 6" }));
    }
    function Title({ children }) {
      return /* @__PURE__ */ React.createElement("h1", { "aria-label": children }, children.split(" ").map((word, i) => /* @__PURE__ */ React.createElement(React.Fragment, { key: i }, /* @__PURE__ */ React.createElement("span", { className: "darna-places-word" }, /* @__PURE__ */ React.createElement("span", null, word)), " ")));
    }
    function Hero({ guide }) {
      return /* @__PURE__ */ React.createElement("section", { className: "darna-places-hero", "data-darna-header-tone": "dark" }, /* @__PURE__ */ React.createElement("img", { className: "darna-places-hero-photo", src: guide ? guide.image : "/assets/photography/city-river.jpg", alt: "Illustrative neighborhood architecture", fetchPriority: "high" }), /* @__PURE__ */ React.createElement("div", { className: "darna-places-hero-copy" }, guide ? /* @__PURE__ */ React.createElement("a", { className: "darna-places-back", href: "/neighborhoods" }, "\u2190 All neighborhoods") : /* @__PURE__ */ React.createElement("p", { className: "darna-places-eyebrow" }, "Neighborhood journal"), /* @__PURE__ */ React.createElement(Title, null, guide ? guide.name : "Places to call home."), /* @__PURE__ */ React.createElement("p", { className: "darna-places-hero-description" }, guide ? guide.tagline : "Find the everyday surroundings that feel like you."), guide ? /* @__PURE__ */ React.createElement("p", { className: "darna-places-hero-area" }, guide.area) : /* @__PURE__ */ React.createElement("a", { className: "darna-places-pill", href: "#darna-explore-places" }, "Explore the guides ", /* @__PURE__ */ React.createElement(Arrow, { down: true }))));
    }
    function GuideCard({ guide }) {
      return /* @__PURE__ */ React.createElement("article", { className: "darna-places-card", "data-darna-place-card": true }, /* @__PURE__ */ React.createElement("a", { href: guide.path, className: "darna-places-card-image", "aria-label": "Explore " + guide.name }, /* @__PURE__ */ React.createElement("img", { src: guide.image, alt: "Illustrative neighborhood architecture", loading: "lazy", decoding: "async" }), /* @__PURE__ */ React.createElement("span", { className: "darna-places-photo-label" }, "Explore the guide ", /* @__PURE__ */ React.createElement(Arrow, null))), /* @__PURE__ */ React.createElement("div", { className: "darna-places-card-copy" }, /* @__PURE__ */ React.createElement("p", { className: "darna-places-eyebrow" }, guide.area), /* @__PURE__ */ React.createElement("h3", null, /* @__PURE__ */ React.createElement("a", { href: guide.path }, guide.name, /* @__PURE__ */ React.createElement(Arrow, null))), /* @__PURE__ */ React.createElement("p", null, guide.tagline)));
    }
    function Directory() {
      const [query, setQuery] = useState(""), [region, setRegion] = useState("All places");
      const grid = useRef(null);
      const visible = useMemo(() => guides.filter((g) => (region === "All places" || g.region === region) && [g.name, g.area, g.region, g.tagline].join(" ").toLowerCase().includes(query.trim().toLowerCase())), [query, region]);
      const reset = () => {
        setQuery("");
        setRegion("All places");
      };
      useLayoutEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const gsap = runtime(47605).Ay, Scroll = runtime(55580).u;
        const ctx = gsap.context(() => {
          for (const card of grid.current.querySelectorAll("[data-darna-place-card]")) {
            const image = card.querySelector("img"), reveal = gsap.timeline({ paused: true }).fromTo(card, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity", ease: "power3.out" }).fromTo(image, { scale: 1.08 }, { scale: 1, duration: 0.85, clearProps: "transform", ease: "power2.out" }, 0);
            Scroll.create({ trigger: card, start: "top bottom", onEnter: () => reveal.play(), onEnterBack: () => reveal.restart() });
          }
        }, grid);
        return () => ctx.revert();
      }, [query, region]);
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Hero, null), /* @__PURE__ */ React.createElement("section", { id: "darna-explore-places", className: "darna-places-directory" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-container" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-intro" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "darna-places-eyebrow" }, "Explore your surroundings"), /* @__PURE__ */ React.createElement("h2", null, "Every place has", /* @__PURE__ */ React.createElement("br", null), "a different rhythm.")), /* @__PURE__ */ React.createElement("p", null, "Explore ", guides.length, " architectural settings, from contemporary skylines to established garden streets. Discover the details that give each place its character.")), /* @__PURE__ */ React.createElement("div", { className: "darna-places-tools" }, /* @__PURE__ */ React.createElement("form", { className: "darna-places-find", role: "search", onSubmit: (e) => e.preventDefault() }, /* @__PURE__ */ React.createElement("label", { htmlFor: "darna-places-search", className: "darna-places-sr" }, "Search neighborhood guides"), /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("circle", { cx: "10.5", cy: "10.5", r: "6.5" }), /* @__PURE__ */ React.createElement("path", { d: "m16 16 5 5" })), /* @__PURE__ */ React.createElement("input", { id: "darna-places-search", type: "search", placeholder: "Search a neighborhood or area", value: query, onChange: (e) => setQuery(e.target.value) }), query && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => setQuery(""), "aria-label": "Clear neighborhood search" }, "\xD7")), /* @__PURE__ */ React.createElement("div", { className: "darna-places-filters", role: "group", "aria-label": "Filter neighborhood guides by collection" }, regions.map((r) => /* @__PURE__ */ React.createElement("button", { type: "button", key: r, "aria-pressed": region === r, onClick: () => setRegion(r) }, r)))), /* @__PURE__ */ React.createElement("div", { className: "darna-places-results" }, /* @__PURE__ */ React.createElement("p", { role: "status", "aria-live": "polite" }, visible.length, " ", visible.length === 1 ? "guide" : "guides", region !== "All places" ? " in " + region : ""), (query || region !== "All places") && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: reset }, "Clear filters ", /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u21BA"))), /* @__PURE__ */ React.createElement("div", { className: "darna-places-grid", ref: grid }, visible.map((g) => /* @__PURE__ */ React.createElement(GuideCard, { guide: g, key: g.path }))), !visible.length && /* @__PURE__ */ React.createElement("div", { className: "darna-places-empty" }, /* @__PURE__ */ React.createElement("h3", null, "No matching guides"), /* @__PURE__ */ React.createElement("p", null, "Try another place name or explore all the guides."), /* @__PURE__ */ React.createElement("button", { className: "darna-places-pill", onClick: reset }, "Show all guides ", /* @__PURE__ */ React.createElement(Arrow, null))))), /* @__PURE__ */ React.createElement(Planning, null));
    }
    function Planning() {
      return /* @__PURE__ */ React.createElement("section", { className: "darna-places-planning" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-container" }, /* @__PURE__ */ React.createElement("p", { className: "darna-places-eyebrow" }, "Make room for your next chapter"), /* @__PURE__ */ React.createElement("h2", null, "Picture your everyday life", /* @__PURE__ */ React.createElement("br", null), "before you make a move."), /* @__PURE__ */ React.createElement("a", { className: "darna-places-pill", href: "/blog/compare-neighbourhoods-for-your-daily-life" }, "Build your neighborhood checklist ", /* @__PURE__ */ React.createElement(Arrow, null))));
    }
    function Detail({ guide }) {
      const related = [...guides.filter((g) => g.region === guide.region && g.path !== guide.path), ...guides.filter((g) => g.region !== guide.region)].slice(0, 3);
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Hero, { guide }), /* @__PURE__ */ React.createElement("section", { className: "darna-places-overview" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-container" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-overview-grid" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-story" }, /* @__PURE__ */ React.createElement("p", { className: "darna-places-eyebrow" }, "A closer look"), /* @__PURE__ */ React.createElement("h2", null, "Life in ", guide.name), guide.paragraphs.map((p) => /* @__PURE__ */ React.createElement("p", { key: p }, p)), /* @__PURE__ */ React.createElement("a", { href: "/blog/make-the-most-of-a-property-viewing", className: "darna-places-text-link" }, "Plan a thoughtful viewing ", /* @__PURE__ */ React.createElement(Arrow, null))), /* @__PURE__ */ React.createElement("dl", { className: "darna-places-facts" }, guide.facts.map((f) => /* @__PURE__ */ React.createElement("div", { key: f.label }, /* @__PURE__ */ React.createElement("dt", null, f.label), /* @__PURE__ */ React.createElement("dd", null, f.items.length ? /* @__PURE__ */ React.createElement("ul", null, f.items.map((t) => /* @__PURE__ */ React.createElement("li", { key: t }, t))) : f.text))))))), /* @__PURE__ */ React.createElement("section", { className: "darna-places-related" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-container" }, /* @__PURE__ */ React.createElement("div", { className: "darna-places-section-title" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "darna-places-eyebrow" }, "Keep exploring"), /* @__PURE__ */ React.createElement("h2", null, "Another place, a new perspective.")), /* @__PURE__ */ React.createElement("a", { className: "darna-places-text-link", href: "/neighborhoods" }, "All neighborhoods ", /* @__PURE__ */ React.createElement(Arrow, null))), /* @__PURE__ */ React.createElement("div", { className: "darna-places-grid" }, related.map((g) => /* @__PURE__ */ React.createElement(GuideCard, { key: g.path, guide: g }))))), /* @__PURE__ */ React.createElement(Planning, null));
    }
    return function Neighborhoods({ guidePath = "/neighborhoods" }) {
      const root = useRef(null), guide = guides.find((g) => g.path === guidePath);
      useLayoutEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const gsap = runtime(47605).Ay, Scroll = runtime(55580).u;
        const ctx = gsap.context(() => {
          gsap.fromTo(".darna-places-word>span", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity" });
          gsap.fromTo(".darna-places-hero-description,.darna-places-hero-area,.darna-places-hero-copy>.darna-places-pill", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, delay: 0.15, clearProps: "transform,opacity" });
          for (const section of root.current.querySelectorAll(".darna-places-overview-grid,.darna-places-planning   h2,.darna-places-related   [data-darna-place-card]")) {
            const timeline = gsap.fromTo(section, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, paused: true, ease: "power3.out", clearProps: "transform,opacity" });
            Scroll.create({ trigger: section, start: "top bottom", onEnter: () => timeline.play(), onEnterBack: () => timeline.restart() });
          }
        }, root);
        return () => ctx.revert();
      }, [guidePath]);
      return /* @__PURE__ */ React.createElement("div", { className: "darna-places-page", ref: root }, guide ? /* @__PURE__ */ React.createElement(Detail, { guide }) : /* @__PURE__ */ React.createElement(Directory, null));
    };
  }
  return __toCommonJS(stdin_exports);
})();
;const Page=DarnaNeighborhoodsSource.createNeighborhoods(n);n.d(t,{Neighborhoods:()=>Page})},90919:(e,t,n)=>{var DarnaDemoSource = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var stdin_exports = {};
  __export(stdin_exports, {
    createDemo: () => createDemo
  });
  function createDemo(runtime) {
    const React = runtime(12115), { useRef, useLayoutEffect, useState, useEffect } = React, properties = [
      {
        "IDX": 3343837,
        "ADDRESS": "12 Palm Avenue, Courtyard District",
        "EXTERNAL_ID": "DARNA-DEMO-001",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 795e3,
        "BEDROOMS": 4,
        "BATHROOMS": 3,
        "SQUARE_FOOTAGE": 2850,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/hero-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/kitchen-island.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Courtyard District",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Courtyard District",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Detached House",
        "AGENT_ID": 425008,
        "AGENT_NAME": "Adam Faris",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-01.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "The Linear Residence",
        "DESCRIPTION": "A contemporary two-storey residence with clean horizontal lines, large windows and an integrated garage. A planted front garden softens the dark masonry and natural timber detailing.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "xsYGG8-V4hWoqMvTowMW2w"
      },
      {
        "IDX": 3342284,
        "ADDRESS": "19 Cedar Lane, Cedar Park",
        "EXTERNAL_ID": "DARNA-DEMO-002",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 615e3,
        "BEDROOMS": 4,
        "BATHROOMS": 3,
        "SQUARE_FOOTAGE": 2400,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/brick-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/daylight-living.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Cedar Park",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Cedar Park",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Detached House",
        "AGENT_ID": 426733,
        "AGENT_NAME": "Sara Nadeem",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-02.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "Cedar Brick House",
        "DESCRIPTION": "A substantial red-brick home with a covered entrance, pitched roof and double garage. The formal frontage and generous driveway create a confident arrival.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "EUJxrRU6y_ETlkc5HlP-9A"
      },
      {
        "IDX": 3345534,
        "ADDRESS": "26 Lantern Street, Heritage Gardens",
        "EXTERNAL_ID": "DARNA-DEMO-003",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 725e3,
        "BEDROOMS": 4,
        "BATHROOMS": 3,
        "SQUARE_FOOTAGE": 3100,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/garden-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/living-dining.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Heritage Gardens",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Heritage Gardens",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Character Home",
        "AGENT_ID": 429260,
        "AGENT_NAME": "Omar Haleem",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-03.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "The Veranda House",
        "DESCRIPTION": "A characterful home framed by mature trees and a broad lawn. Its deep covered veranda, gabled roof and traditional proportions give the exterior a welcoming presence.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "ggGqqRhc-fYCl_EHWaCqQg"
      },
      {
        "IDX": 3344157,
        "ADDRESS": "33 Courtyard Mews, Courtyard District",
        "EXTERNAL_ID": "DARNA-DEMO-004",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 485e3,
        "BEDROOMS": 3,
        "BATHROOMS": 2,
        "SQUARE_FOOTAGE": 1850,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/timber-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/kitchen-island.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Courtyard District",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Courtyard District",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Bungalow",
        "AGENT_ID": 426733,
        "AGENT_NAME": "Lina Kareem",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-04.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "Courtyard Bungalow",
        "DESCRIPTION": "A low-profile contemporary home with a sheltered entrance, crisp white walls and dark-framed glazing. The single-storey form opens onto a wide, practical forecourt.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "fsmC8i67-jvX9xV2S7hdDw"
      },
      {
        "IDX": 3341534,
        "ADDRESS": "40 Palm Avenue, Maple Grove",
        "EXTERNAL_ID": "DARNA-DEMO-005",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 535e3,
        "BEDROOMS": 3,
        "BATHROOMS": 2,
        "SQUARE_FOOTAGE": 2100,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/suburban-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/home-interior.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Maple Grove",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Maple Grove",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Detached House",
        "AGENT_ID": 440905,
        "AGENT_NAME": "Zain Rafiq",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-05.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "Maple Avenue Home",
        "DESCRIPTION": "A red-fronted residential home with white trim, a covered porch and a neatly defined front garden. A direct path from the street gives the entrance a clear, welcoming focus.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "61j_uedzITtmaSjwOaMpQw"
      },
      {
        "IDX": 3345601,
        "ADDRESS": "47 Cedar Lane, Willow Park",
        "EXTERNAL_ID": "DARNA-DEMO-006",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 645e3,
        "BEDROOMS": 4,
        "BATHROOMS": 3,
        "SQUARE_FOOTAGE": 2600,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/family-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/daylight-living.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Willow Park",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Willow Park",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Detached House",
        "AGENT_ID": 475426,
        "AGENT_NAME": "Noor Amari",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-06.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "Willow Park Residence",
        "DESCRIPTION": "A polished suburban residence with a pitched roof, integrated garage and open front lawn. Pale stonework and darker upper cladding give the frontage a balanced contemporary finish.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "IbNY4RWQEQJs4KqLAFj5Bw"
      },
      {
        "IDX": 3345300,
        "ADDRESS": "54 Lantern Street, Heritage Avenue",
        "EXTERNAL_ID": "DARNA-DEMO-007",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 685e3,
        "BEDROOMS": 4,
        "BATHROOMS": 3,
        "SQUARE_FOOTAGE": 2900,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/coastal-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/living-dining.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Heritage Avenue",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Heritage Avenue",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Character Home",
        "AGENT_ID": 426724,
        "AGENT_NAME": "Rayan Hassan",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-07.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "The Gables Residence",
        "DESCRIPTION": "A distinctive gabled residence with a wraparound veranda and traditional exterior detailing. Deep rooflines and mature landscaping create a strong architectural character.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "F7tNCF8lrcaZjbYWEbbLFA"
      },
      {
        "IDX": 3345140,
        "ADDRESS": "61 Courtyard Mews, Canopy Lane",
        "EXTERNAL_ID": "DARNA-DEMO-008",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 85e4,
        "BEDROOMS": 5,
        "BATHROOMS": 3,
        "SQUARE_FOOTAGE": 3200,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/white-home.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/living-kitchen.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Sale",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Canopy Lane",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Canopy Lane",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Garden Home",
        "AGENT_ID": 433422,
        "AGENT_NAME": "Maya Saleem",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-08.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "Greenfield Garden House",
        "DESCRIPTION": "A classic green-clad home set behind a generous lawn and mature shade trees. A long covered porch connects the house with its garden setting.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "yPjuQOL1vulFHpSt2Aiz3g"
      },
      {
        "IDX": 3345685,
        "ADDRESS": "68 Palm Avenue, Riverside Skyline",
        "EXTERNAL_ID": "DARNA-DEMO-009",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 2850,
        "BEDROOMS": 2,
        "BATHROOMS": 2,
        "SQUARE_FOOTAGE": 1250,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/living-dining.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/kitchen-light.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Rent",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Riverside Skyline",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Riverside Skyline",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Apartment",
        "AGENT_ID": 421394,
        "AGENT_NAME": "Idris Malik",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-09.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "The Daylight Apartment",
        "DESCRIPTION": "An airy living and dining interior with warm timber flooring, tall windows and a clearly defined seating area. Daylight and indoor planting bring softness to the open arrangement.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "KwiGfEmzqNCuT0Q7vq5ymA"
      },
      {
        "IDX": 3345684,
        "ADDRESS": "75 Cedar Lane, Central Skyline",
        "EXTERNAL_ID": "DARNA-DEMO-010",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 1650,
        "BEDROOMS": 1,
        "BATHROOMS": 1,
        "SQUARE_FOOTAGE": 625,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/home-interior.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/kitchen.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Rent",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Central Skyline",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Central Skyline",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Studio",
        "AGENT_ID": 421141,
        "AGENT_NAME": "Hana Rahim",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-10.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "The Linen Studio",
        "DESCRIPTION": "A compact, carefully arranged living space with pale walls, a comfortable sofa and a light rug. Simple furniture and a restrained palette keep the room open and uncluttered.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "L4spFYHUyAHSockh7q0DzA"
      },
      {
        "IDX": 3345683,
        "ADDRESS": "82 Lantern Street, Metropolitan Quarter",
        "EXTERNAL_ID": "DARNA-DEMO-011",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 1950,
        "BEDROOMS": 1,
        "BATHROOMS": 1,
        "SQUARE_FOOTAGE": 810,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/apartment-living.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/living-kitchen.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Rent",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Metropolitan Quarter",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Metropolitan Quarter",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Apartment",
        "AGENT_ID": 469539,
        "AGENT_NAME": "Sami Adnan",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-11.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "The Green Corner Apartment",
        "DESCRIPTION": "A bright apartment living area with white storage, natural wood furniture and abundant indoor planting. The compact arrangement makes space for both a dining corner and relaxed seating.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "OerldQhN6m-z_UnspHGf3Q"
      },
      {
        "IDX": 3345682,
        "ADDRESS": "89 Courtyard Mews, Willow Park",
        "EXTERNAL_ID": "DARNA-DEMO-012",
        "LISTING_AGREEMENT_TYPE": "$undefined",
        "PRICE": 2350,
        "BEDROOMS": 2,
        "BATHROOMS": 1,
        "SQUARE_FOOTAGE": 1040,
        "PHOTOS": [
          {
            "PHOTO_URL": "/assets/photography/daylight-living.jpg",
            "PHOTO_TITLE": "Illustrative property photography",
            "SORT_ORDER": 0,
            "WIDTH": 1600,
            "HEIGHT": 1100
          },
          {
            "PHOTO_URL": "/assets/photography/kitchen-light.jpg",
            "PHOTO_TITLE": "Illustrative interior",
            "SORT_ORDER": 1,
            "WIDTH": 1600,
            "HEIGHT": 1100
          }
        ],
        "STATUS": "For Rent",
        "TYPE": "Active",
        "LATITUDE": null,
        "LONGITUDE": null,
        "DATA_SOURCE_ID": 0,
        "CITY": "Willow Park",
        "STATE": "Darna",
        "ZIP_CODE": "",
        "NEIGHBORHOODS": "Willow Park",
        "NEIGHBORHOOD_ID": 0,
        "PROPERTY_TYPE": "Apartment",
        "AGENT_ID": 426901,
        "AGENT_NAME": "Alya Saeed",
        "AGENT_EMAIL": "hello@darna.example",
        "AGENT_PHONE": "+1 (202) 555-0148",
        "AGENT_MOBILE": "",
        "AGENT_IMAGE": "/assets/demo/advisor-12.svg",
        "NUM_IMAGES": 2,
        "SOURCEDB": "darna-demo",
        "LISTING_TITLE": "The Parkside Apartment",
        "DESCRIPTION": "A comfortable open-plan living interior with neutral upholstery and a visible kitchen beyond. Layered lighting and warm finishes give the connected rooms a welcoming feel.",
        "DATE_LISTED": "",
        "DATE_CREATE": "",
        "DATE_UPDATE": "",
        "DATE_AVAILABLE": "",
        "STREET": "",
        "STREET_NUMBER": "",
        "UNIT_NUMBER": "",
        "NAME": "",
        "LINK": "",
        "VTOUR": "",
        "CONDITION": "Good",
        "FLOOR_NUMBER": "",
        "LISTING_CATEGORY": "OPEN",
        "HEATING_SYSTEM": "Other",
        "COOLING_SYSTEM": "",
        "PETS_POLICY": "$undefined",
        "OFFICE_ADDRESS": "",
        "MANAGEMENT_COMPANY": "",
        "MANAGEMENT_COMPANY_ID": 0,
        "CONTACTS": [],
        "LABELS": [],
        "ACRIS_ID": "",
        "ACRIS_DOC_URL": "",
        "ACRIS": [],
        "MONTHSFREEREQMINLEASE": 0,
        "CLOSING_DATE": "",
        "OPEN_HOUSE_REMARK": "",
        "MANAGEMENT_COMPANY_URL": "",
        "TOTAL_ROOMS": 0,
        "MANAGEMENT_COMPANY_PHONE": "",
        "AMENITIES": "",
        "NETRENT": 0,
        "UTILITIESINCLUDED": "",
        "EXPOSURE_REMARK": "",
        "MAINTENANCE": 0,
        "OPEN_HOUSE_START_3": "",
        "OPEN_HOUSE_START_4": "",
        "MAX_LEASE_TERM": 0,
        "OPEN_HOUSE_START_1": "",
        "OPEN_HOUSE_START_2": "",
        "OPEN_HOUSE_END_4": "",
        "MIN_LEASE_TERM": 0,
        "OPEN_HOUSE_END_2": "",
        "OPEN_HOUSE_END_3": "",
        "OPEN_HOUSE_END_1": "",
        "VOW": 0,
        "DOWN_PAYMENT": "",
        "NO_SHARES": 0,
        "CYOF": 0,
        "COMMON_CHARGES": 0,
        "HIDEADDRESS": 0,
        "MANAGEMENT_COMPANY_EMAIL": "",
        "DEDUCTIBLE": "",
        "BUILDING_ID": 0,
        "OP": "",
        "OPEN_HOUSE_REMARK_2": "",
        "FEE": "",
        "OPEN_HOUSE_REMARK_4": "",
        "OPEN_HOUSE_REMARK_3": "",
        "CUSTOMFIELDS": "",
        "CONCESSION": "",
        "CLOSING_PRICE": "",
        "CROSS_STREET": "",
        "FREEMONTH": 0,
        "DOC_URL": "",
        "YEAR_BUILT": 0,
        "STORIES": 0,
        "TAXES": 0,
        "URL_KEY": "Hjc1OklRaiG2bAwJMqdVow"
      }
    ];
    function Arrow() {
      return /* @__PURE__ */ React.createElement("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M4 12h15m-6-6 6 6-6 6" }));
    }
    function Footer() {
      return /* @__PURE__ */ React.createElement("footer", { className: "darna-end" }, /* @__PURE__ */ React.createElement("div", { className: "darna-end-top" }, /* @__PURE__ */ React.createElement("div", { className: "darna-end-newsletter" }, /* @__PURE__ */ React.createElement("h2", null, "Good homes. Fresh perspectives."), /* @__PURE__ */ React.createElement("p", null, "Property ideas and inspiration for your next chapter."), /* @__PURE__ */ React.createElement("form", null, /* @__PURE__ */ React.createElement("label", { htmlFor: "darna-end-email", className: "darna-end-sr" }, "Your email address"), /* @__PURE__ */ React.createElement("input", { id: "darna-end-email", type: "email", name: "email", placeholder: "Your email address", required: true }), /* @__PURE__ */ React.createElement("button", { type: "submit", "aria-label": "Subscribe to Darna updates" }, /* @__PURE__ */ React.createElement(Arrow, null)))), /* @__PURE__ */ React.createElement("div", { className: "darna-end-contacts" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Visit our studio"), /* @__PURE__ */ React.createElement("span", null, "18 Palm Avenue, Suite 402", /* @__PURE__ */ React.createElement("br", null), "Darna Square")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Write to Darna"), /* @__PURE__ */ React.createElement("span", null, "hello@darna.example")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", null, "Let\u2019s talk"), /* @__PURE__ */ React.createElement("span", null, "+1 (202) 555-0148"), /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("a", { href: "/contact", className: "darna-end-contact-link" }, "Contact Darna \u2197")))), /* @__PURE__ */ React.createElement("nav", { className: "darna-end-nav", "aria-label": "Footer navigation" }, [["Find a Home", "/search", "Homes"], ["Our Advisors", "/agents", "Advisors"], ["Careers", "/join", "Careers"], ["About Darna", "/about", "About"]].map(([label, url, short]) => /* @__PURE__ */ React.createElement("a", { href: url, key: url, "aria-label": label }, /* @__PURE__ */ React.createElement("span", { className: "darna-end-roll" }, /* @__PURE__ */ React.createElement("span", { "data-label": label, "data-small": short }, /* @__PURE__ */ React.createElement("span", { className: "darna-end-full-label" }, label), /* @__PURE__ */ React.createElement("span", { className: "darna-end-short-label" }, short))), /* @__PURE__ */ React.createElement(Arrow, null)))), /* @__PURE__ */ React.createElement("a", { href: "/", className: "darna-end-logo", "aria-label": "Darna home" }, /* @__PURE__ */ React.createElement("img", { src: "/assets/brand/darna-logo.svg", width: "1000", height: "200", alt: "DARNA | \u062F\u0627\u0631\u0646\u0627", loading: "lazy" })), /* @__PURE__ */ React.createElement("div", { className: "darna-end-bottom" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { href: "/terms-of-service" }, "Terms"), /* @__PURE__ */ React.createElement("a", { href: "/privacy-policy" }, "Privacy"), /* @__PURE__ */ React.createElement("a", { href: "/disabilities-disclosure" }, "Accessibility"), /* @__PURE__ */ React.createElement("a", { href: "/press-and-media" }, "Darna Stories"), /* @__PURE__ */ React.createElement("a", { href: "/contact" }, "Contact")), /* @__PURE__ */ React.createElement("p", null, "Illustrative collection \xB7 Sample property & contact details"), /* @__PURE__ */ React.createElement("p", null, "\xA9 2026 DARNA")));
    }
    function Join() {
      const root = useRef(null);
      useLayoutEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const gsap = runtime(47605).Ay, Scroll = runtime(55580).u, ctx = gsap.context(() => {
          gsap.fromTo(".darna-careers-hero h1,.darna-careers-hero p", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, clearProps: "transform,opacity" });
          for (const card of root.current.querySelectorAll(".darna-careers-card")) {
            const tween = gsap.fromTo(card, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, paused: true, clearProps: "transform,opacity" });
            Scroll.create({ trigger: card, start: "top bottom", onEnter: () => tween.play(), onEnterBack: () => tween.restart() });
          }
        }, root);
        return () => ctx.revert();
      }, []);
      return /* @__PURE__ */ React.createElement("div", { className: "darna-careers", ref: root }, /* @__PURE__ */ React.createElement("section", { className: "darna-careers-hero", "data-darna-header-tone": "dark" }, /* @__PURE__ */ React.createElement("img", { src: "/assets/photography/office-daylight.jpg", alt: "Illustrative real estate workspace" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "Grow with Darna"), /* @__PURE__ */ React.createElement("h1", null, "Build a career", /* @__PURE__ */ React.createElement("br", null), "with room to grow."), /* @__PURE__ */ React.createElement("p", null, "Thoughtful property advice starts with people who care.", /* @__PURE__ */ React.createElement("br", null), "Explore a place for your next professional chapter."), /* @__PURE__ */ React.createElement("a", { href: "#darna-career-paths", className: "darna-careers-pill" }, "Explore career paths ", /* @__PURE__ */ React.createElement(Arrow, null)))), /* @__PURE__ */ React.createElement("section", { className: "darna-careers-section", id: "darna-career-paths" }, /* @__PURE__ */ React.createElement("div", { className: "darna-careers-container" }, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "A shared ambition"), /* @__PURE__ */ React.createElement("h2", null, "Different strengths.", /* @__PURE__ */ React.createElement("br", null), "One considered approach."), /* @__PURE__ */ React.createElement("div", { className: "darna-careers-grid" }, [["Residential Advisor", "Help people compare homes, prepare for viewings and navigate a move with a clear plan.", "family-home"], ["Commercial Consultant", "Connect a business brief with spaces that support the way a team wants to work.", "office-reception"], ["Property Coordinator", "Keep the details organised, from presentation and scheduling to everyday communication.", "office-workspace"]].map(([title, copy, photo]) => /* @__PURE__ */ React.createElement("article", { className: "darna-careers-card", key: title }, /* @__PURE__ */ React.createElement("img", { src: "/assets/photography/" + photo + ".jpg", alt: "Illustrative property workspace", loading: "lazy" }), /* @__PURE__ */ React.createElement("h3", null, title), /* @__PURE__ */ React.createElement("p", null, copy)))))), /* @__PURE__ */ React.createElement("section", { className: "darna-careers-section   darna-careers-light" }, /* @__PURE__ */ React.createElement("div", { className: "darna-careers-container   darna-careers-values" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "The Darna way"), /* @__PURE__ */ React.createElement("h2", null, "Make good work", /* @__PURE__ */ React.createElement("br", null), "part of everyday life.")), /* @__PURE__ */ React.createElement("div", null, [["Learn together", "Share property knowledge, practise clear communication and keep asking useful questions."], ["Stay organised", "Give every client brief, viewing and follow-up the attention it deserves."], ["Bring your perspective", "A thoughtful team makes room for different experiences and new ideas."]].map(([t, p]) => /* @__PURE__ */ React.createElement("div", { key: t }, /* @__PURE__ */ React.createElement("h3", null, t), /* @__PURE__ */ React.createElement("p", null, p)))))), /* @__PURE__ */ React.createElement("section", { className: "darna-careers-section" }, /* @__PURE__ */ React.createElement("div", { className: "darna-careers-container   darna-careers-ending" }, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "Your next chapter"), /* @__PURE__ */ React.createElement("h2", null, "Let\u2019s start with", /* @__PURE__ */ React.createElement("br", null), "a conversation."), /* @__PURE__ */ React.createElement("p", null, "Meet the people behind a thoughtful approach to property."), /* @__PURE__ */ React.createElement("a", { className: "darna-careers-pill", href: "/agents" }, "Meet the advisors ", /* @__PURE__ */ React.createElement(Arrow, null)))));
    }
    function Search() {
      const [query, setQuery] = useState(""), [type, setType] = useState("All homes"), [beds, setBeds] = useState(""), [sort, setSort] = useState("Featured"), [selected, setSelected] = useState(null), [photo, setPhoto] = useState(0), dialog = useRef(null);
      const visible = properties.filter((p) => (!query.trim() || [p.ADDRESS, p.LISTING_TITLE, p.NEIGHBORHOODS].join(" ").toLowerCase().includes(query.trim().toLowerCase())) && (type === "All homes" || p.STATUS === type) && (!beds || p.BEDROOMS >= Number(beds))).sort((a, b) => sort === "Price: low to high" ? a.PRICE - b.PRICE : sort === "Price: high to low" ? b.PRICE - a.PRICE : 0);
      useEffect(() => {
        if (selected) {
          setPhoto(0);
          dialog.current.showModal();
          const old = document.body.style.overflow;
          document.body.style.overflow = "hidden";
          return () => {
            document.body.style.overflow = old;
          };
        } else dialog.current?.close();
      }, [selected]);
      return /* @__PURE__ */ React.createElement("div", { className: "darna-collection" }, /* @__PURE__ */ React.createElement("section", { className: "darna-careers-hero", "data-darna-header-tone": "dark" }, /* @__PURE__ */ React.createElement("img", { src: "/assets/photography/family-home.jpg", alt: "Illustrative demo home" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "The Darna collection"), /* @__PURE__ */ React.createElement("h1", null, "Find room for", /* @__PURE__ */ React.createElement("br", null), "your next chapter."), /* @__PURE__ */ React.createElement("p", null, "Contemporary homes, character residences and inviting apartments.", /* @__PURE__ */ React.createElement("br", null), "Explore spaces selected for the way you want to live."))), /* @__PURE__ */ React.createElement("section", { className: "darna-careers-section" }, /* @__PURE__ */ React.createElement("div", { className: "darna-careers-container" }, /* @__PURE__ */ React.createElement("div", { className: "darna-collection-tools" }, /* @__PURE__ */ React.createElement("label", null, "Search the collection", /* @__PURE__ */ React.createElement("input", { type: "search", "aria-label": "Search the collection", value: query, onChange: (e) => setQuery(e.target.value), placeholder: "A home, address or neighborhood" })), /* @__PURE__ */ React.createElement("label", null, "Property status", /* @__PURE__ */ React.createElement("select", { "aria-label": "Property status", value: type, onChange: (e) => setType(e.target.value) }, /* @__PURE__ */ React.createElement("option", null, "All homes"), /* @__PURE__ */ React.createElement("option", null, "For Sale"), /* @__PURE__ */ React.createElement("option", null, "For Rent"))), /* @__PURE__ */ React.createElement("label", null, "Bedrooms", /* @__PURE__ */ React.createElement("select", { "aria-label": "Bedrooms", value: beds, onChange: (e) => setBeds(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "Any bedrooms"), [1, 2, 3, 4].map((n) => /* @__PURE__ */ React.createElement("option", { key: n, value: n }, n, "+ bedrooms")))), /* @__PURE__ */ React.createElement("label", null, "Sort properties", /* @__PURE__ */ React.createElement("select", { "aria-label": "Sort properties", value: sort, onChange: (e) => setSort(e.target.value) }, /* @__PURE__ */ React.createElement("option", null, "Featured"), /* @__PURE__ */ React.createElement("option", null, "Price: low to high"), /* @__PURE__ */ React.createElement("option", null, "Price: high to low")))), /* @__PURE__ */ React.createElement("div", { className: "darna-collection-count" }, /* @__PURE__ */ React.createElement("p", { role: "status" }, visible.length, " ", visible.length === 1 ? "property" : "properties"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
        setQuery("");
        setType("All homes");
        setBeds("");
        setSort("Featured");
      } }, "Reset filters")), /* @__PURE__ */ React.createElement("div", { className: "darna-careers-grid" }, visible.map((p) => /* @__PURE__ */ React.createElement("article", { className: "darna-collection-card", key: p.IDX }, /* @__PURE__ */ React.createElement("button", { className: "darna-collection-image", onClick: () => setSelected(p), "aria-label": "View " + p.LISTING_TITLE + " at " + p.ADDRESS }, /* @__PURE__ */ React.createElement("img", { src: p.PHOTOS[0].PHOTO_URL, alt: "Illustrative property photography", loading: "lazy" }), /* @__PURE__ */ React.createElement("span", null, p.STATUS, /* @__PURE__ */ React.createElement(Arrow, null))), /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, p.NEIGHBORHOODS), /* @__PURE__ */ React.createElement("h2", null, /* @__PURE__ */ React.createElement("button", { onClick: () => setSelected(p) }, p.LISTING_TITLE)), /* @__PURE__ */ React.createElement("p", null, p.ADDRESS), /* @__PURE__ */ React.createElement("div", { className: "darna-collection-specs" }, /* @__PURE__ */ React.createElement("span", null, p.BEDROOMS, " beds \xB7 ", p.BATHROOMS, " baths"), /* @__PURE__ */ React.createElement("strong", null, "$", p.PRICE.toLocaleString("en-US"), p.STATUS === "For Rent" ? "/mo" : ""))))), !visible.length && /* @__PURE__ */ React.createElement("div", { className: "darna-collection-empty" }, /* @__PURE__ */ React.createElement("h2", null, "No matching homes"), /* @__PURE__ */ React.createElement("p", null, "Try another search or reset the filters.")))), /* @__PURE__ */ React.createElement("dialog", { ref: dialog, className: "darna-collection-dialog", "data-darna-lenis-prevent": "true", "aria-label": "Property details", onClose: () => setSelected(null), onClick: (e) => {
        if (e.target === e.currentTarget) setSelected(null);
      } }, /* @__PURE__ */ React.createElement("button", { className: "darna-collection-close", onClick: () => setSelected(null), "aria-label": "Close property details" }, "\xD7"), selected && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "darna-collection-gallery" }, /* @__PURE__ */ React.createElement("img", { key: photo, src: selected.PHOTOS[photo].PHOTO_URL, alt: "Illustrative property interior" }), /* @__PURE__ */ React.createElement("button", { onClick: () => setPhoto((i) => (i + selected.PHOTOS.length - 1) % selected.PHOTOS.length), "aria-label": "Previous property photo" }, "\u2190"), /* @__PURE__ */ React.createElement("button", { onClick: () => setPhoto((i) => (i + 1) % selected.PHOTOS.length), "aria-label": "Next property photo" }, "\u2192")), /* @__PURE__ */ React.createElement("div", { className: "darna-collection-detail-copy" }, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, selected.STATUS, " \xB7 Property overview"), /* @__PURE__ */ React.createElement("h2", null, selected.LISTING_TITLE), /* @__PURE__ */ React.createElement("p", null, selected.ADDRESS), /* @__PURE__ */ React.createElement("p", { className: "darna-collection-detail-price" }, "$", selected.PRICE.toLocaleString("en-US"), selected.STATUS === "For Rent" ? "/mo" : ""), /* @__PURE__ */ React.createElement("p", null, selected.BEDROOMS, " bedrooms \xB7 ", selected.BATHROOMS, " bathrooms \xB7 ", selected.SQUARE_FOOTAGE, " sq ft"), /* @__PURE__ */ React.createElement("p", null, selected.DESCRIPTION), /* @__PURE__ */ React.createElement("p", null, "Presented by ", selected.AGENT_NAME, /* @__PURE__ */ React.createElement("br", null), "hello@darna.example \xB7 +1 (202) 555-0148")))));
    }
    function Contact() {
      const root = useRef(null), status = useRef(null), [receipt, setReceipt] = useState(""), [error, setError] = useState("");
      useEffect(() => {
        if (receipt || error) status.current?.focus();
      }, [receipt, error]);
      useLayoutEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const gsap = runtime(47605).Ay, Scroll = runtime(55580).u, ctx = gsap.context(() => {
          gsap.fromTo(".darna-contact-hero h1,.darna-contact-hero .darna-contact-lead", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity" });
          const tween = gsap.fromTo(".darna-contact-content", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, paused: true, clearProps: "transform,opacity" });
          Scroll.create({ trigger: ".darna-contact-content", start: "top bottom", onEnter: () => tween.play(), onEnterBack: () => tween.restart() });
        }, root);
        return () => ctx.revert();
      }, []);
      function submit(e) {
        e.preventDefault();
        setError("");
        setReceipt("");
        const form = e.currentTarget, fields = Object.fromEntries(new FormData(form));
        try {
          const raw = JSON.parse(localStorage.getItem("darna.enquiries.v1") || "[]"), history = Array.isArray(raw) ? raw : [], id = "DRN-" + crypto.randomUUID().slice(0, 8).toUpperCase();
          history.unshift({ id, ...fields, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
          localStorage.setItem("darna.enquiries.v1", JSON.stringify(history.slice(0, 20)));
          setReceipt(id);
          form.reset();
        } catch {
          setError("This browser could not save your enquiry. Please keep a copy of your message and try again.");
        }
      }
      return /* @__PURE__ */ React.createElement("div", { className: "darna-careers   darna-contact", ref: root }, /* @__PURE__ */ React.createElement("section", { className: "darna-careers-hero   darna-contact-hero", "data-darna-header-tone": "dark" }, /* @__PURE__ */ React.createElement("img", { src: "/assets/photography/office-daylight.jpg", alt: "A bright, collaborative workspace", fetchPriority: "high" }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "Contact Darna"), /* @__PURE__ */ React.createElement("h1", null, "Let\u2019s talk about", /* @__PURE__ */ React.createElement("br", null), "your next move."), /* @__PURE__ */ React.createElement("p", { className: "darna-contact-lead" }, "A home to find. A property to present. A new business address.", /* @__PURE__ */ React.createElement("br", null), "Start with a conversation about what matters to you."), /* @__PURE__ */ React.createElement("a", { href: "#darna-contact-form", className: "darna-careers-pill" }, "Make an enquiry ", /* @__PURE__ */ React.createElement(Arrow, null)))), /* @__PURE__ */ React.createElement("section", { className: "darna-careers-section", id: "darna-contact-form" }, /* @__PURE__ */ React.createElement("div", { className: "darna-careers-container   darna-contact-content" }, /* @__PURE__ */ React.createElement("div", { className: "darna-contact-details" }, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "We\u2019re listening"), /* @__PURE__ */ React.createElement("h2", null, "Your plans.", /* @__PURE__ */ React.createElement("br", null), "Our starting point."), /* @__PURE__ */ React.createElement("p", null, "Tell us about the property, the space you need or the move you have in mind. A clear brief is the first step towards a more considered property journey."), /* @__PURE__ */ React.createElement("dl", null, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Visit our studio"), /* @__PURE__ */ React.createElement("dd", null, "18 Palm Avenue, Suite 402", /* @__PURE__ */ React.createElement("br", null), "Darna Square")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Write to us"), /* @__PURE__ */ React.createElement("dd", null, "hello@darna.example")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("dt", null, "Call the studio"), /* @__PURE__ */ React.createElement("dd", null, "+1 (202) 555-0148"))), /* @__PURE__ */ React.createElement("img", { src: "/assets/photography/office-studio.jpg", alt: "A considered workspace with natural materials", loading: "lazy" })), /* @__PURE__ */ React.createElement("div", { className: "darna-contact-form-panel" }, /* @__PURE__ */ React.createElement("p", { className: "darna-careers-eyebrow" }, "Make an enquiry"), /* @__PURE__ */ React.createElement("h2", null, "A little about your move."), /* @__PURE__ */ React.createElement("form", { className: "darna-contact-form", onSubmit: submit }, /* @__PURE__ */ React.createElement("div", { className: "darna-contact-fields" }, /* @__PURE__ */ React.createElement("label", null, "Full name", /* @__PURE__ */ React.createElement("input", { name: "name", autoComplete: "name", placeholder: "Your full name", required: true, maxLength: 80 })), /* @__PURE__ */ React.createElement("label", null, "Email address", /* @__PURE__ */ React.createElement("input", { name: "email", type: "email", autoComplete: "email", placeholder: "you@example.com", required: true, maxLength: 254 })), /* @__PURE__ */ React.createElement("label", null, "Phone number ", /* @__PURE__ */ React.createElement("span", null, "(optional)"), /* @__PURE__ */ React.createElement("input", { name: "phone", type: "tel", autoComplete: "tel", placeholder: "Your phone number", maxLength: 40 })), /* @__PURE__ */ React.createElement("label", null, "How can we help?", /* @__PURE__ */ React.createElement("select", { name: "interest", required: true, defaultValue: "", "aria-label": "How can we help?" }, /* @__PURE__ */ React.createElement("option", { value: "", disabled: true }, "Select your interest"), ["Buying a home", "Selling a property", "Renting a home", "Commercial property", "General enquiry"].map((x) => /* @__PURE__ */ React.createElement("option", { key: x }, x)))), /* @__PURE__ */ React.createElement("label", { className: "darna-contact-message" }, "Your message", /* @__PURE__ */ React.createElement("textarea", { name: "message", placeholder: "Share your preferred property type, timing and the details that matter to you.", required: true, minLength: 20, maxLength: 3e3, rows: 5 }))), /* @__PURE__ */ React.createElement("p", { className: "darna-contact-form-note" }, "Preview enquiries are saved on this device only. No email is sent."), /* @__PURE__ */ React.createElement("button", { className: "darna-careers-pill", type: "submit" }, "Submit enquiry ", /* @__PURE__ */ React.createElement(Arrow, null)), (receipt || error) && /* @__PURE__ */ React.createElement("p", { ref: status, tabIndex: -1, className: "darna-contact-status " + (error ? "darna-contact-error" : ""), role: error ? "alert" : "status" }, error || /* @__PURE__ */ React.createElement(React.Fragment, null, "Your enquiry is saved on this device.", /* @__PURE__ */ React.createElement("br", null), "Reference: ", /* @__PURE__ */ React.createElement("strong", null, receipt), ". No email has been sent."))), /* @__PURE__ */ React.createElement("div", { className: "darna-contact-faq" }, /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "What should I include in my enquiry?"), /* @__PURE__ */ React.createElement("p", null, "Your preferred property type, approximate timing and the features that matter most are a useful starting point.")), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "Can I enquire about a commercial space?"), /* @__PURE__ */ React.createElement("p", null, "Yes. Select Commercial property and describe your team, your intended use of the space and the kind of setting you are considering.")))))));
    }
    return { Footer, Join, Search, Contact };
  }
  return __toCommonJS(stdin_exports);
})();
;const pages=DarnaDemoSource.createDemo(n);n.d(t,{Join:()=>pages.Join,Search:()=>pages.Search,Contact:()=>pages.Contact})},48314:(e,n,t)=>{var DarnaTopSource = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var stdin_exports = {};
  __export(stdin_exports, {
    createDarnaTop: () => createDarnaTop
  });
  function createDarnaTop(runtime) {
    const React = runtime(12115), { useEffect, useLayoutEffect, useRef, useState } = React;
    const gsap = runtime(47605).Ay, ScrollTrigger = runtime(55580).u;
    if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    const asset = (name) => `/assets/darna-top/${name}`;
    function ArrowRight(props) {
      return /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M4 12h16M13 5l7 7-7 7" }));
    }
    function BrandLogo({ footer = false, onClick }) {
      return /* @__PURE__ */ React.createElement("a", { href: "/#home", onClick, className: `darna-top-logo ${footer ? "darna-top-logo-footer" : ""}`, "aria-label": "Darna home" }, /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 150 160", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "5" }, /* @__PURE__ */ React.createElement("path", { d: "M15 145V54L71 13l56 41v91H15Z" }), /* @__PURE__ */ React.createElement("path", { d: "M43 145V83a28 28 0 0 1 56 0v62", className: "darna-top-logo-accent" }), /* @__PURE__ */ React.createElement("path", { d: "M71 13v28" }), /* @__PURE__ */ React.createElement("path", { d: "m115 20 10-7 10 7-10 7Z", className: "darna-top-logo-diamond" })), /* @__PURE__ */ React.createElement("span", { className: "darna-top-wordmark" }, /* @__PURE__ */ React.createElement("strong", null, "DARNA"), /* @__PURE__ */ React.createElement("i", { className: "darna-top-logo-divider", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("bdi", { className: "darna-top-arabic", lang: "ar", dir: "rtl" }, "\u062F\u0627\u0631\u0646\u0627")));
    }
    function MenuLabel({ children }) {
      return /* @__PURE__ */ React.createElement("span", { className: "darna-top-roll-label", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { "data-label": children }, children));
    }
    function MotionButton({ children, className = "", type = "button", ...props }) {
      return /* @__PURE__ */ React.createElement("button", { type, className: `darna-top-motion-button ${className}`, "aria-label": children, ...props }, /* @__PURE__ */ React.createElement("span", { className: "darna-top-motion-button-content" }, /* @__PURE__ */ React.createElement("span", { className: "darna-top-motion-button-label" }, /* @__PURE__ */ React.createElement("span", { "data-label": children }, children)), /* @__PURE__ */ React.createElement(ArrowRight, { className: "darna-top-motion-button-arrow", size: 22, strokeWidth: 1.5, "aria-hidden": "true" })));
    }
    function DarnaHeader({ directory, request, color = "light" }) {
      const header = useRef(null), panel = useRef(null), toggle = useRef(null), animation = useRef(null);
      const [open, setOpen] = useState(false);
      useLayoutEffect(() => {
        const media = gsap.matchMedia();
        media.add({ reduced: "(prefers-reduced-motion: reduce)", normal: "(prefers-reduced-motion: no-preference)" }, (context) => {
          const compact = () => Math.min(850, innerWidth - 24);
          const expanded = () => innerWidth - (innerWidth <= 600 ? 32 : 96);
          gsap.fromTo(header.current, { width: expanded, top: innerWidth <= 600 ? 16 : 28, padding: 0, backgroundColor: color === "transparent" ? "rgba(11,19,43,0)" : "rgba(11,19,43,.85)", borderColor: "rgba(255,255,255,0)", "--header-blur": "0px", "--header-saturation": "100%", boxShadow: "0 8px 32px rgba(11,19,43,0)", color: "#ffffff", "--menu-fill": "#F3F6F4", "--menu-ink": "#0B132B" }, {
            width: compact,
            top: 12,
            padding: () => innerWidth <= 600 ? "10px 12px" : "12px 24px",
            backgroundColor: "rgba(11,19,43,.18)",
            borderColor: "rgba(255,255,255,.48)",
            "--header-blur": "14px",
            "--header-saturation": "135%",
            boxShadow: "0 8px 32px rgba(11,19,43,.12)",
            color: "#ffffff",
            "--menu-fill": "#F3F6F4",
            "--menu-ink": "#0B132B",
            ease: "none",
            scrollTrigger: { start: 45, end: 320, scrub: context.conditions.reduced ? true : 0.6, invalidateOnRefresh: true }
          });
          animation.current = gsap.timeline({ paused: true }).set(panel.current, { visibility: "visible" });
          if (context.conditions.reduced) {
            animation.current.set(panel.current.querySelectorAll(".darna-top-navigation-item,.darna-top-navigation-aside"), { y: 0, yPercent: 0, rotate: 0, opacity: 1 }).fromTo(panel.current, { clipPath: "inset(0 0 0% 0)", opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power1.out" });
          } else {
            animation.current.fromTo(panel.current, { clipPath: "inset(0 0 100% 0)", opacity: 1 }, { clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power3.inOut" }).fromTo(panel.current.querySelectorAll(".darna-top-navigation-item"), { yPercent: 110, rotate: 3, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.06, duration: 0.75, ease: "power3.out" }, 0.32).fromTo(panel.current.querySelector(".darna-top-navigation-aside"), { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.5);
          }
          animation.current.eventCallback("onReverseComplete", () => gsap.set(panel.current, { visibility: "hidden" }));
        });
        return () => media.revert();
      }, []);
      useLayoutEffect(() => {
        if (open) animation.current?.play();
        else animation.current?.reverse();
      }, [open]);
      useEffect(() => {
        if (!open) return;
        const oldOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.body.setAttribute("data-darna-darna-lenis-prevent", "true");
        const content = [...document.querySelectorAll(".darna-top-banner,main,footer")];
        content.forEach((el) => {
          el.inert = true;
        });
        const keydown = (e) => {
          if (e.key === "Escape") {
            setOpen(false);
            toggle.current.focus();
          }
          if (e.key === "Tab") {
            const focusable = [header.current.querySelector("a"), toggle.current, ...panel.current.querySelectorAll("a,button")];
            const index = focusable.indexOf(document.activeElement);
            if (e.shiftKey && index <= 0) {
              e.preventDefault();
              focusable.at(-1).focus();
            } else if (!e.shiftKey && (index === focusable.length - 1 || index === -1)) {
              e.preventDefault();
              toggle.current.focus();
            }
          }
        };
        document.addEventListener("keydown", keydown);
        return () => {
          document.body.style.overflow = oldOverflow;
          document.body.removeAttribute("data-darna-darna-lenis-prevent");
          content.forEach((el) => {
            el.inert = false;
          });
          document.removeEventListener("keydown", keydown);
        };
      }, [open]);
      useEffect(() => {
        let frame = 0;
        const update = () => {
          frame = 0;
          const box = header.current.getBoundingClientRect();
          let light = false;
          if (color === "transparent" || scrollY > 45) {
            const under = document.elementsFromPoint(innerWidth / 2, box.top + box.height / 2).find((el) => !header.current.contains(el) && !panel.current.contains(el));
            const tone = under?.closest("[data-darna-header-tone]")?.dataset.darnaHeaderTone;
            if (tone) light = tone === "light";
            else if (under && !under.closest('img,video,[class*="image"],[class*="preview"]')) {
              light = true;
              for (let node = under; node; node = node.parentElement) {
                const rgba = getComputedStyle(node).backgroundColor.match(/[\d.]+/g)?.map(Number);
                if (rgba && rgba.length >= 3 && (rgba.length === 3 || rgba[3] > 0.8)) {
                  light = rgba[0] * 0.2126 + rgba[1] * 0.7152 + rgba[2] * 0.0722 > 165;
                  break;
                }
              }
            }
          }
          header.current.classList.toggle("darna-top-header-on-paper", light);
        };
        const schedule = () => {
          if (!frame) frame = requestAnimationFrame(update);
        };
        addEventListener("scroll", schedule, { passive: true });
        addEventListener("resize", schedule);
        schedule();
        return () => {
          removeEventListener("scroll", schedule);
          removeEventListener("resize", schedule);
          cancelAnimationFrame(frame);
        };
      }, []);
      function close(action) {
        setOpen(false);
        toggle.current.focus();
        action?.();
      }
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("header", { ref: header, className: `darna-top-header ${color !== "transparent" ? "darna-top-interior-header" : ""} ${open ? "darna-top-menu-is-open" : ""}` }, /* @__PURE__ */ React.createElement(BrandLogo, { onClick: () => setOpen(false) }), /* @__PURE__ */ React.createElement("button", { ref: toggle, className: "darna-top-menu-toggle", "aria-label": open ? "Close navigation" : "Open navigation", "aria-expanded": open, "aria-controls": "main-nav", onClick: () => setOpen((v) => !v) }, /* @__PURE__ */ React.createElement("span", { className: "darna-top-menu-label" }, /* @__PURE__ */ React.createElement(MenuLabel, null, open ? "Close" : "Menu")), /* @__PURE__ */ React.createElement("span", { className: "darna-top-menu-dot", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)))), /* @__PURE__ */ React.createElement("div", { ref: panel, "data-darna-lenis-prevent": "true", className: "darna-top-navigation-panel", role: "dialog", "aria-modal": open ? "true" : void 0, "aria-label": "Site menu", "aria-hidden": !open, inert: !open }, /* @__PURE__ */ React.createElement("nav", { className: "darna-top-navigation-links", id: "main-nav", "aria-label": "Main navigation" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/", "aria-label": "Home", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Home"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/search", "aria-label": "Search", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Search"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/neighborhoods", "aria-label": "Neighborhoods", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Neighborhoods"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/agents", "aria-label": "Agents", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Agents"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/join", "aria-label": "Join", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Join"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/services", "aria-label": "Services", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Services"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/blog", "aria-label": "Blog", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Blog"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/about", "aria-label": "About Us", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "About Us"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/contact", "aria-label": "Contact", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Contact"))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { className: "darna-top-navigation-item", href: "/press-and-media", "aria-label": "Press & Media", onClick: () => close() }, /* @__PURE__ */ React.createElement(MenuLabel, null, "Press & Media")))), /* @__PURE__ */ React.createElement("div", { className: "darna-top-navigation-aside" }, /* @__PURE__ */ React.createElement("span", { className: "darna-top-eyebrow" }, "DARNA / REAL ESTATE"), /* @__PURE__ */ React.createElement("div", { className: "darna-top-legal-links" }, /* @__PURE__ */ React.createElement("a", { href: "/terms-of-service" }, "Terms of Service"), /* @__PURE__ */ React.createElement("a", { href: "/privacy-policy" }, "Privacy Policy"), /* @__PURE__ */ React.createElement("a", { href: "/disabilities-disclosure" }, "Accommodation Notice"), /* @__PURE__ */ React.createElement("a", { href: "/operating-procedure" }, "Operating Procedure")), /* @__PURE__ */ React.createElement(MotionButton, { onClick: () => close(request) }, "Make an enquiry"))));
    }
    function useHeadlineLayout(root) {
      useLayoutEffect(() => {
        let active = true;
        const banner = root.current.querySelector(".darna-top-banner"), first = banner.querySelector(".darna-top-banner-title-first"), second = banner.querySelector(".darna-top-banner-title-second"), ethos = banner.querySelector(".darna-top-banner-ethos");
        const canvas = document.createElement("canvas"), context = canvas.getContext("2d");
        const ink = (element, text, index = 0) => {
          const style = getComputedStyle(element);
          context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
          const metrics = context.measureText(text);
          const baseline = (parseFloat(style.lineHeight) - metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2 + metrics.fontBoundingBoxAscent;
          const range = document.createRange();
          range.setStart(element.firstChild, index);
          range.setEnd(element.firstChild, index + text.length);
          const offset = range.getBoundingClientRect().x - element.getBoundingClientRect().x;
          return { top: baseline - metrics.actualBoundingBoxAscent, bottom: baseline + metrics.actualBoundingBoxDescent, start: offset - metrics.actualBoundingBoxLeft, end: offset + metrics.actualBoundingBoxRight, size: parseFloat(style.fontSize) };
        };
        const update = () => {
          if (!active) return;
          first.style.removeProperty("font-size");
          first.style.removeProperty("left");
          first.style.removeProperty("top");
          second.style.removeProperty("font-size");
          for (const property of ["transform", "translate", "rotate", "scale", "opacity"]) second.style.removeProperty(property);
          for (const property of ["left", "right", "top", "translate"]) ethos.style.removeProperty(property);
          const foreground = banner.querySelector(".darna-top-banner-foreground"), photo = foreground.getBoundingClientRect();
          const polygon = getComputedStyle(foreground).clipPath.slice(8, -1).split(",").map((pair) => pair.trim().split(/\s+/).map((value, index) => parseFloat(value) / 100 * (index ? photo.height : photo.width) + (index ? photo.y : photo.x)));
          const title = first.parentElement.getBoundingClientRect();
          if (banner.clientWidth >= 1100) {
            banner.dataset.headlineLayout = "connected";
            const composition = Math.min(banner.clientWidth, 2560, banner.clientHeight * 2.5);
            const gutter = (banner.clientWidth - composition) / 2;
            const firstLeft = gutter + composition * 0.022;
            const available = composition * (0.98 - 0.022);
            first.style.fontSize = "100px";
            second.style.fontSize = "100px";
            const firstRatio = ink(first, "A", 4).end / 100;
            const livingRatio = (ink(second, "G", 5).end - ink(second, "L").start) / 100;
            const livingSize = Math.min((available - 2) / (firstRatio * 1.16 + livingRatio), banner.clientHeight * 0.33, composition * 0.132);
            second.style.fontSize = `${livingSize}px`;
            const livingWidth = ink(second, "G", 5).end - ink(second, "L").start;
            let firstSize = (available - 2 - livingWidth) / firstRatio;
            first.style.fontSize = `${firstSize}px`;
            for (let i = 0; i < 3; i++) {
              const error = ink(first, "A", 4).end + 2 + livingWidth - available;
              if (Math.abs(error) < 0.25) break;
              firstSize -= error / firstRatio;
              first.style.fontSize = `${firstSize}px`;
            }
            first.style.left = `${firstLeft}px`;
            const a2 = ink(first, "A", 4), l2 = ink(second, "L");
            const left2 = firstLeft + a2.end + 2 - l2.start;
            const roofAt = (x) => {
              const crossings = [];
              for (let i = 0; i < polygon.length; i++) {
                const [ax, ay] = polygon[i], [bx, by] = polygon[(i + 1) % polygon.length];
                if (ax !== bx && x >= Math.min(ax, bx) && x <= Math.max(ax, bx)) crossings.push(ay + (x - ax) / (bx - ax) * (by - ay));
              }
              return Math.min(...crossings);
            };
            const roof = roofAt(title.x + left2 + l2.start + livingSize * 0.02);
            const referenceHeight = Math.min(1024, Math.max(760, banner.clientWidth * 0.4));
            if (banner.clientHeight > referenceHeight + 16) {
              const n = ink(first, "N", 3);
              const edge = firstSize * 0.02;
              const firstRoof = Math.min(roofAt(title.x + firstLeft + n.end - edge), roofAt(title.x + firstLeft + a2.start + edge));
              const firstTop2 = parseFloat(getComputedStyle(first).top);
              const currentBottom = title.y + firstTop2 + a2.bottom;
              const drop = Math.max(0, firstRoof + firstSize * 0.045 - currentBottom);
              first.style.top = `${firstTop2 + drop}px`;
            }
            const footRoofs = Array.from({ length: 12 }, (_, i) => roofAt(title.x + left2 + l2.start + 3 + (l2.end - l2.start - 6) * i / 11)).sort((a3, b) => a3 - b);
            const footBottom = Math.max(footRoofs[0] + 3.8, Math.min(roof + livingSize * 0.03, footRoofs[3] + livingSize * 0.01));
            second.style.left = `${left2}px`;
            second.style.top = `${footBottom - l2.bottom - title.y}px`;
            if (banner.clientWidth >= 1800 && banner.clientWidth <= 2e3) {
              banner.dataset.headlineLayout = "manual";
              Object.assign(second.style, { left: "1226px", top: "426px", fontSize: "242.46px", transform: "translate(0px, 0px)", translate: "none", rotate: "none", scale: "none", opacity: "1" });
            }
            const g = ink(second, "G", 5), bannerBox = banner.getBoundingClientRect();
            const glyphLeft = title.x - bannerBox.x + parseFloat(getComputedStyle(second).left) + g.start;
            const glyphTop = title.y - bannerBox.y + parseFloat(getComputedStyle(second).top) + g.top;
            const labelLeft = Math.max(16, Math.min(banner.clientWidth - ethos.offsetWidth - 16, glyphLeft + (g.end - g.start - ethos.offsetWidth) / 2));
            const headerBottom = document.querySelector(".darna-top-header").getBoundingClientRect().bottom - bannerBox.y;
            Object.assign(ethos.style, { left: `${labelLeft}px`, right: "auto", top: `${Math.max(headerBottom + 24, glyphTop - ethos.offsetHeight - 36)}px`, translate: "none" });
            return;
          }
          banner.dataset.headlineLayout = "stacked";
          const a = ink(first, "A"), firstTop = parseFloat(getComputedStyle(first).top);
          const l = ink(second, "L"), top = firstTop + a.bottom + 2 - l.top;
          second.style.top = `${top}px`;
          if (banner.clientWidth >= 650 && banner.clientHeight <= 600) {
            second.style.left = `${Math.min(banner.clientWidth * 0.74, banner.clientWidth - second.offsetWidth - banner.clientWidth * 0.04)}px`;
            return;
          }
          const left = Math.min(first.offsetLeft + first.offsetWidth - l.size * 0.6, banner.clientWidth - second.offsetWidth - banner.clientWidth * 0.05);
          let placement = Math.max(banner.clientWidth * 0.05, left);
          const inside = (x, y) => {
            let hit = false;
            for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
              const [xi, yi] = polygon[i], [xj, yj] = polygon[j];
              if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit;
            }
            return hit;
          };
          const obscured = () => {
            const foot = title.y + top + l.bottom - 3;
            return inside(title.x + placement + l.start + 3, foot) || inside(title.x + placement + l.end - 3, foot);
          };
          while (placement > banner.clientWidth * 0.05 && obscured()) placement -= 2;
          second.style.left = `${placement}px`;
        };
        const observer = new ResizeObserver(update);
        document.fonts.ready.then(() => {
          if (active) {
            update();
            observer.observe(banner);
          }
        });
        return () => {
          active = false;
          observer.disconnect();
        };
      }, [root]);
    }
    function EnquiryButton() {
      const [mounted, setMounted] = useState(false);
      useEffect(() => setMounted(true), []);
      const button = /* @__PURE__ */ React.createElement(MotionButton, { className: "darna-top-banner-explore", "data-darna-enquiry-trigger": "true" }, "Explore real estate");
      if (!mounted) return button;
      const Enquiry = runtime(85644).s;
      return /* @__PURE__ */ React.createElement(Enquiry, { page: "home", title: "Your next move starts here." }, button);
    }
    function Banner() {
      const root = useRef(null);
      useHeadlineLayout(root);
      useLayoutEffect(() => {
        const ctx = gsap.context(() => {
          if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const lines = root.current.querySelectorAll(".darna-top-banner-title-line");
          gsap.fromTo(lines, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", stagger: 0.16, duration: 1.05, ease: "power3.inOut", clearProps: "clipPath" });
          gsap.fromTo(root.current.querySelectorAll(".darna-top-banner-reveal"), { opacity: 0, y: 22, clipPath: "inset(100% 0% 0% 0%)" }, { opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", stagger: 0.1, duration: 0.85, delay: 0.12, ease: "power3.out", clearProps: "clipPath" });
        }, root);
        return () => ctx.revert();
      }, []);
      return /* @__PURE__ */ React.createElement("div", { ref: root, className: "darna-top-top-root" }, /* @__PURE__ */ React.createElement("section", { className: "darna-top-banner", id: "home", "aria-labelledby": "hero-title" }, /* @__PURE__ */ React.createElement("div", { className: "darna-top-banner-scene   darna-top-banner-background" }, /* @__PURE__ */ React.createElement("picture", null, /* @__PURE__ */ React.createElement("source", { media: "(min-width: 901px)", srcSet: asset("banner-architecture-wide.webp") }), /* @__PURE__ */ React.createElement("img", { src: asset("banner-architecture.webp"), alt: "Modern white villa with glass balconies, a landscaped driveway and warmly lit windows at blue hour", fetchPriority: "high" }))), /* @__PURE__ */ React.createElement("h1", { className: "darna-top-banner-title", id: "hero-title", "aria-label": "Darna Living" }, /* @__PURE__ */ React.createElement("span", { className: "darna-top-banner-title-line   darna-top-banner-title-first", "aria-hidden": "true" }, "DARNA"), /* @__PURE__ */ React.createElement("span", { className: "darna-top-banner-title-line   darna-top-banner-title-second", "aria-hidden": "true" }, "LIVING")), /* @__PURE__ */ React.createElement("div", { className: "darna-top-banner-scene   darna-top-banner-foreground", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("picture", null, /* @__PURE__ */ React.createElement("source", { media: "(min-width: 901px)", srcSet: asset("banner-architecture-wide.webp") }), /* @__PURE__ */ React.createElement("img", { src: asset("banner-architecture.webp"), alt: "" }))), /* @__PURE__ */ React.createElement("div", { className: "darna-top-banner-ground-shade", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("div", { className: "darna-top-banner-ethos   darna-top-banner-reveal" }, /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2733"), /* @__PURE__ */ React.createElement("p", null, "Spaces for", /* @__PURE__ */ React.createElement("br", null), "your next", /* @__PURE__ */ React.createElement("br", null), "chapter")), /* @__PURE__ */ React.createElement("div", { className: "darna-top-banner-pitch   darna-top-banner-reveal" }, /* @__PURE__ */ React.createElement("span", { className: "darna-top-banner-pitch-label" }, "A place for your next chapter"), /* @__PURE__ */ React.createElement("p", null, "Find your space.", /* @__PURE__ */ React.createElement("br", null), "Make it yours.", /* @__PURE__ */ React.createElement("br", null), "Begin again."), /* @__PURE__ */ React.createElement(EnquiryButton, null))));
    }
    function Header(props) {
      const directory = () => location.assign("/search");
      const request = () => location.assign("/contact");
      const about = typeof location !== "darna-legal-notice" && (location.pathname.startsWith("/neighborhoods") || location.pathname.startsWith("/blog/") || ["/contact", "/search", "/join", "/about", "/services", "/agents", "/press-and-media", "/blog"].includes(location.pathname.replace(/\/$/, "")));
      return /* @__PURE__ */ React.createElement(DarnaHeader, { ...props, ...about ? { color: "transparent" } : {}, directory, request });
    }
    return { Header, Banner };
  }
  return __toCommonJS(stdin_exports);
})();
;const {Header}=DarnaTopSource.createDarnaTop(t);t.d(n,{Header:()=>Header})},53863:e=>{e.exports={em:"darna-burger-menu-em",invisible:"darna-burger-menu-invisible","desktop-only":"darna-burger-menu-desktop-only","mobile-only":"darna-burger-menu-mobile-only",underline:"darna-burger-menu-underline","dropdown-item":"darna-burger-menu-dropdown-item","dropdown-content":"darna-burger-menu-dropdown-content","dropdown-trigger":"darna-burger-menu-dropdown-trigger",underlined:"darna-burger-menu-underlined",outlined:"darna-burger-menu-outlined",wrapper:"darna-burger-menu-wrapper",backdrop:"darna-burger-menu-backdrop",content:"darna-burger-menu-content",nav:"darna-burger-menu-nav","nav-item":"darna-burger-menu-nav-item","nav-sub-item":"darna-burger-menu-nav-sub-item","-disabled":"darna-burger-menu--disabled","nav-item-content":"darna-burger-menu-nav-item-content","nav-item-content-inner":"darna-burger-menu-nav-item-content-inner",slideDown:"burger-menu_slideDown__ReXzg",slideUp:"burger-menu_slideUp__L9EMs",actions:"darna-burger-menu-actions",beta:"darna-burger-menu-beta"}},57259:(e,n,t)=>{"use strict";t.r(n),t.d(n,{Collapsible:()=>g,CollapsibleContent:()=>y,CollapsibleTrigger:()=>x,Content:()=>R,Root:()=>k,Trigger:()=>C,createCollapsibleScope:()=>h});var r=t(12115),o=t(92556),i=t(3468),a=t(23558),d=t(4129),l=t(94446),s=t(97602),u=t(76842),c=t(68946),_=t(95155),m="Collapsible",[p,h]=(0,i.A)(m),[b,f]=p(m),g=r.forwardRef((e,n)=>{let{__scopeCollapsible:t,open:o,defaultOpen:i,disabled:d,onOpenChange:l,...u}=e,[p,h]=(0,a.i)({prop:o,defaultProp:i??!1,onChange:l,caller:m});return(0,_.jsx)(b,{scope:t,disabled:d,contentId:(0,c.B)(),open:p,onOpenToggle:r.useCallback(()=>h(e=>!e),[h]),children:(0,_.jsx)(s.sG.div,{"data-state":N(p),"data-disabled":d?"":void 0,...u,ref:n})})});g.displayName=m;var v="CollapsibleTrigger",x=r.forwardRef((e,n)=>{let{__scopeCollapsible:t,...r}=e,i=f(v,t);return(0,_.jsx)(s.sG.button,{type:"button","aria-controls":i.contentId,"aria-expanded":i.open||!1,"data-state":N(i.open),"data-disabled":i.disabled?"":void 0,disabled:i.disabled,...r,ref:n,onClick:(0,o.m)(e.onClick,i.onOpenToggle)})});x.displayName=v;var w="CollapsibleContent",y=r.forwardRef((e,n)=>{let{forceMount:t,...r}=e,o=f(w,e.__scopeCollapsible);return(0,_.jsx)(u.C,{present:t||o.open,children:({present:e})=>(0,_.jsx)(j,{...r,ref:n,present:e})})});y.displayName=w;var j=r.forwardRef((e,n)=>{let{__scopeCollapsible:t,present:o,children:i,...a}=e,u=f(w,t),[c,m]=r.useState(o),p=r.useRef(null),h=(0,l.s)(n,p),b=r.useRef(0),g=b.current,v=r.useRef(0),x=v.current,y=u.open||c,j=r.useRef(y),k=r.useRef(void 0);return r.useEffect(()=>{let e=requestAnimationFrame(()=>j.current=!1);return()=>cancelAnimationFrame(e)},[]),(0,d.N)(()=>{let e=p.current;if(e){k.current=k.current||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration="0s",e.style.animationName="none";let n=e.getBoundingClientRect();b.current=n.height,v.current=n.width,j.current||(e.style.transitionDuration=k.current.transitionDuration,e.style.animationName=k.current.animationName),m(o)}},[u.open,o]),(0,_.jsx)(s.sG.div,{"data-state":N(u.open),"data-disabled":u.disabled?"":void 0,id:u.contentId,hidden:!y,...a,ref:h,style:{"--radix-collapsible-content-height":g?`${g}px`:void 0,"--radix-collapsible-content-width":x?`${x}px`:void 0,...e.style},children:y&&i})});function N(e){return e?"open":"closed"}var k=g,C=x,R=y},58742:e=>{e.exports={em:"darna-burger-btn-em",invisible:"darna-burger-btn-invisible","desktop-only":"darna-burger-btn-desktop-only","mobile-only":"darna-burger-btn-mobile-only",underline:"darna-burger-btn-underline","dropdown-item":"darna-burger-btn-dropdown-item","dropdown-content":"darna-burger-btn-dropdown-content","dropdown-trigger":"darna-burger-btn-dropdown-trigger",underlined:"darna-burger-btn-underlined",outlined:"darna-burger-btn-outlined",btn:"darna-burger-btn-btn","-active":"darna-burger-btn--active"}},65169:(e,n,t)=>{"use strict";t.d(n,{h:()=>a});var r,o=t(12115);function i(){return(i=Object.assign?Object.assign.bind():function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var r in t)({}).hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e}).apply(null,arguments)}let a=e=>o.createElement("svg",i({xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24"},e),r||(r=o.createElement("path",{fill:"currentColor",fillRule:"evenodd",d:"M17.566 9.431a.8.8 0 0 1 .005 1.131l-1.78 1.797c-.669.674-1.218 1.229-1.708 1.622-.51.41-1.034.712-1.665.792a3.3 3.3 0 0 1-.83 0c-.63-.08-1.154-.382-1.665-.792-.49-.393-1.04-.948-1.707-1.622l-1.781-1.797A.8.8 0 0 1 7.57 9.436L9.32 11.2c.71.716 1.195 1.205 1.606 1.535.398.32.648.424.866.452q.211.027.424 0c.219-.028.468-.133.866-.452.41-.33.897-.819 1.607-1.535l1.747-1.763a.8.8 0 0 1 1.131-.005",clipRule:"evenodd"})))},81591:e=>{e.exports={em:"darna-drop-menu-em",invisible:"darna-drop-menu-invisible","desktop-only":"darna-drop-menu-desktop-only","mobile-only":"darna-drop-menu-mobile-only",underline:"darna-drop-menu-underline","dropdown-item":"darna-drop-menu-dropdown-item","dropdown-content":"darna-drop-menu-dropdown-content","dropdown-trigger":"darna-drop-menu-dropdown-trigger",underlined:"darna-drop-menu-underlined",outlined:"darna-drop-menu-outlined","drop-menu":"darna-drop-menu-drop-menu",appear:"drop-menu_appear__iEaKs","drop-menu-item":"darna-drop-menu-drop-menu-item","-disabled":"darna-drop-menu--disabled"}}}]);