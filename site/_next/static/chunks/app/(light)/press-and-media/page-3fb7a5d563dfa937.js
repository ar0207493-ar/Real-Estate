(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[5651],{6699:e=>{e.exports={em:"darna-card-em-3",invisible:"darna-card-invisible-3","desktop-only":"darna-card-desktop-only-3","mobile-only":"darna-card-mobile-only-3",underline:"darna-card-underline-3","dropdown-item":"darna-card-dropdown-item-3","dropdown-content":"darna-card-dropdown-content-3","dropdown-trigger":"darna-card-dropdown-trigger-3",underlined:"darna-card-underlined-3",outlined:"darna-card-outlined-3",wrapper:"darna-card-wrapper",image:"darna-card-image-3",date:"darna-card-date",title:"darna-card-title-3",controls:"darna-card-controls"}},15239:(e,r,t)=>{"use strict";t.d(r,{default:()=>s.a});var a=t(54652),s=t.n(a)},20063:(e,r,t)=>{"use strict";var a=t(47260);t.o(a,"usePathname")&&t.d(r,{usePathname:function(){return a.usePathname}}),t.o(a,"useRouter")&&t.d(r,{useRouter:function(){return a.useRouter}}),t.o(a,"useSearchParams")&&t.d(r,{useSearchParams:function(){return a.useSearchParams}})},40880:(e,r,t)=>{Promise.resolve().then(t.bind(t,67491))},54652:(e,r,t)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),!function(e,r){for(var t in r)Object.defineProperty(e,t,{enumerable:!0,get:r[t]})}(r,{default:function(){return l},getImageProps:function(){return i}});let a=t(28140),s=t(75040),n=t(81356),d=a._(t(71124));function i(e){let{props:r}=(0,s.getImgProps)(e,{defaultLoader:d.default,imgConf:{deviceSizes:[375,768,1024,1200,1400,1600,1920],imageSizes:[375,768,1024,1200,1400,1600,1920],path:"/_next/image",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!1}});for(let[e,t]of Object.entries(r))void 0===t&&delete r[e];return{props:r}}let l=n.Image},62899:(e,r,t)=>{"use strict";t.d(r,{WordsAppearText:()=>l});var a=t(95155),s=t(12115),n=t(39957),d=t(26039),i=t(47605);let l=({children:e,className:r,magic:t=!0})=>{let l=(0,s.useRef)(null);return(0,n.L)(()=>{if(l.current)if(l.current.style.visibility="visible",t)(0,d.yw)(l.current);else{let e=i.Ay.timeline({paused:!0});e.add((0,d.z4)(l.current)),requestAnimationFrame(()=>{window.matchMedia("(prefers-reduced-motion: reduce)").matches?e.progress(1):e.play()})}}),(0,a.jsx)("div",{style:{visibility:"hidden"},className:r,ref:l,children:e})}},67491:(e,t,n)=>{var DarnaPressSource = (() => {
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
    createPress: () => createPress
  });
  function createPress(runtime) {
    const React = runtime(12115), { useState, useRef, useEffect, useLayoutEffect } = React, posts = [{ "id": "darna-studio-01", "slug": "a-considered-property-studio", "title": "Considered spaces. A more personal property perspective.", "brief": "A closer look at the approach behind Darna: architectural character, practical details and the people making the move.", "image": "/assets/photography/office-daylight.jpg", "date": "28 November 2026", "body": "<p>A property search begins with more than a list of rooms. It begins with an idea of how you want to live or work, and the qualities a space needs to support that.</p><h2>Character you can see</h2><p>The Darna collection brings together contemporary homes, traditional garden residences and light-filled interiors. Each presentation gives attention to the features visible in the photography: proportion, materials, natural light and the relationship between a building and its surroundings.</p><h2>Details that support a decision</h2><p>Clear property descriptions help turn an initial impression into a useful conversation. A welcoming entrance, a well-connected living area or a sheltered veranda can mean something different to every person. Our approach is to make those qualities easier to notice and compare.</p><h2>A personal starting point</h2><p>Whether you are considering an apartment, a larger home or a workplace, begin with your own priorities. The Darna journal and neighborhood collections offer a considered perspective on spaces, surroundings and the practical details behind a move.</p>" }];
    return function Press() {
      const root = useRef(null), dialog = useRef(null), [selected, setSelected] = useState(null);
      useLayoutEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const gsap = runtime(47605).Ay, Scroll = runtime(55580).u, ctx = gsap.context(() => {
          gsap.fromTo(".darna-press-word>span", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity" });
          gsap.fromTo(".darna-press-hero-copy>p", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.15, clearProps: "transform,opacity" });
          const cards = root.current.querySelectorAll(".darna-press-feature");
          const timeline = gsap.fromTo(cards, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, paused: true, clearProps: "transform,opacity" });
          Scroll.create({ trigger: ".darna-press-stories", start: "top bottom", onEnter: () => timeline.play(), onEnterBack: () => timeline.restart() });
        }, root);
        return () => ctx.revert();
      }, []);
      useEffect(() => {
        if (selected && !dialog.current.open) dialog.current.showModal();
        else if (!selected && dialog.current.open) dialog.current.close();
      }, [selected]);
      useEffect(() => {
        if (!selected) return;
        const previous = document.body.style.overflow, prevent = document.body.getAttribute("data-darna-darna-lenis-prevent");
        document.body.style.overflow = "hidden";
        document.body.setAttribute("data-darna-darna-lenis-prevent", "true");
        return () => {
          document.body.style.overflow = previous;
          if (prevent === null) document.body.removeAttribute("data-darna-darna-lenis-prevent");
          else document.body.setAttribute("data-darna-darna-lenis-prevent", prevent);
        };
      }, [selected]);
      return /* @__PURE__ */ React.createElement("div", { className: "darna-press-page", ref: root }, /* @__PURE__ */ React.createElement("section", { className: "darna-press-hero", "data-darna-header-tone": "dark" }, /* @__PURE__ */ React.createElement("img", { src: "/assets/photography/city-buildings.jpg", alt: "City architecture", className: "darna-press-hero-photo", fetchPriority: "high" }), /* @__PURE__ */ React.createElement("div", { className: "darna-press-hero-copy" }, /* @__PURE__ */ React.createElement("h1", { "aria-label": "Press & Media" }, ["Press", "&", "Media"].map((word) => /* @__PURE__ */ React.createElement("span", { key: word, className: "darna-press-word" }, /* @__PURE__ */ React.createElement("span", null, word), " "))), /* @__PURE__ */ React.createElement("p", null, "Stories, perspectives and news", /* @__PURE__ */ React.createElement("br", null), "from the world of real estate."), /* @__PURE__ */ React.createElement("a", { href: "#darna-media-stories", className: "darna-press-browse" }, "Browse stories ", /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2193")))), /* @__PURE__ */ React.createElement("section", { className: "darna-press-stories", id: "darna-media-stories" }, /* @__PURE__ */ React.createElement("div", { className: "darna-press-container" }, /* @__PURE__ */ React.createElement("div", { className: "darna-press-section-heading" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "darna-press-eyebrow" }, "Darna Studio"), /* @__PURE__ */ React.createElement("h2", null, "From our studio")), /* @__PURE__ */ React.createElement("p", null, posts.length, " ", posts.length === 1 ? "story" : "stories")), posts.map((post) => /* @__PURE__ */ React.createElement("article", { className: "darna-press-feature", key: post.id }, /* @__PURE__ */ React.createElement("button", { className: "darna-press-feature-image", onClick: () => setSelected(post), "aria-label": "Read " + post.title }, /* @__PURE__ */ React.createElement("img", { src: post.image, alt: "Illustrative property photography", loading: "lazy", decoding: "async" }), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "Read story \u2197")), /* @__PURE__ */ React.createElement("div", { className: "darna-press-feature-copy" }, /* @__PURE__ */ React.createElement("time", null, post.date), /* @__PURE__ */ React.createElement("h3", null, /* @__PURE__ */ React.createElement("button", { onClick: () => setSelected(post) }, post.title)), /* @__PURE__ */ React.createElement("p", null, post.brief), /* @__PURE__ */ React.createElement("button", { className: "darna-press-read", onClick: () => setSelected(post) }, "Read story ", /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2192"))))))), /* @__PURE__ */ React.createElement("dialog", { "data-darna-lenis-prevent": "true", ref: dialog, className: "darna-press-article", "aria-label": selected ? selected.title : "Media article", onClose: () => setSelected(null), onClick: (e) => {
        if (e.target === e.currentTarget) setSelected(null);
      } }, /* @__PURE__ */ React.createElement("button", { className: "darna-press-article-close", onClick: () => setSelected(null), "aria-label": "Close article" }, "\xD7"), selected && /* @__PURE__ */ React.createElement("article", null, /* @__PURE__ */ React.createElement("p", { className: "darna-press-eyebrow" }, "Darna Studio"), /* @__PURE__ */ React.createElement("time", null, selected.date), /* @__PURE__ */ React.createElement("h2", null, selected.title), /* @__PURE__ */ React.createElement("div", { className: "darna-press-article-body", dangerouslySetInnerHTML: { __html: selected.body } }))));
    };
  }
  return __toCommonJS(stdin_exports);
})();
;const Page=DarnaPressSource.createPress(n);n.d(t,{PressAndMediaPageWrapper:()=>Page})},77114:e=>{e.exports={em:"darna-press-and-media-page-em",invisible:"darna-press-and-media-page-invisible","desktop-only":"darna-press-and-media-page-desktop-only","mobile-only":"darna-press-and-media-page-mobile-only",underline:"darna-press-and-media-page-underline","dropdown-item":"darna-press-and-media-page-dropdown-item","dropdown-content":"darna-press-and-media-page-dropdown-content","dropdown-trigger":"darna-press-and-media-page-dropdown-trigger",underlined:"darna-press-and-media-page-underlined",outlined:"darna-press-and-media-page-outlined",wrapper:"darna-press-and-media-page-wrapper",title:"darna-press-and-media-page-title",subtitle:"darna-press-and-media-page-subtitle",cards:"darna-press-and-media-page-cards"}},92221:(offlineModule,t,r)=>{r.d(t,{p:()=>OfflineEnd});const React=r(12115);function OfflineEnd(){return React.createElement('div')}}},e=>{e.O(0,[6504,7733,6052,5592,4674,2619,6125,1356,2952,5269,8441,7631,7358],()=>e(e.s=40880)),_N_E=e.O()}]);