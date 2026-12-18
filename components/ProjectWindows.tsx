"use client";

import PixelIcon from "@/components/PixelIcon";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";

export default function ProjectWindows({ projects }: { projects: Project[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const project = projects[index];

  const rail = useRef<HTMLDivElement>(null);
  const jump = useRef<((position: number) => void) | null>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const list = rail.current;
    const section = list?.closest<HTMLElement>(".desk-work");
    if (!list || !section) return;
    if (!projects.length) return;
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (min-height: 660px) and (min-width: 1050px)");

    function animateGallery(section: HTMLElement, list: HTMLDivElement) {
      const cards = Array.from(list.querySelectorAll<HTMLButtonElement>(".desk-project"));
      section.classList.add("work-moving");
      list.scrollLeft = 0;
      const middle = (cards.length - 1) / 2;
      let frame = 0;
      let visible = false;
      function update() {
        frame = 0;
        const distance = Math.max(1, section.offsetHeight - list.parentElement!.offsetHeight);
        const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / distance));
        const open = Math.min(1, progress / .38);
        const sweep = Math.max(0, (progress - .38) / .62);
        const spacing = cards[0].offsetWidth * (.30 + .86 * open);
        const selected = Math.round(sweep * (cards.length - 1));
        setActive(selected);
        cards.forEach((card, index) => {
          const offset = index - middle;
          const x = offset * spacing + middle * spacing * (1 - 2 * sweep);
          const y = Math.abs(offset) * 19 * (1-open) + (index % 2 ? 1 : -1) * open * 24;
          card.style.transform = `translate(-50%, -50%) translate3d(${x}px,${y}px,0) rotate(${offset * (12 - 10 * open)}deg)`;
          card.style.zIndex = String(cards.length - Math.abs(index - selected));
        });
      }
      function queue() {
        if (visible && !frame) frame = requestAnimationFrame(update);
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        queue();
      });
      observer.observe(section);
      window.addEventListener("scroll", queue, {passive:true});
      window.addEventListener("resize", queue);
      update();
      jump.current = index => {
        const progress = .38 + .62 * index / Math.max(1, cards.length - 1);
        const top = window.scrollY + section.getBoundingClientRect().top + progress * (section.offsetHeight - list.parentElement!.offsetHeight);
        if (window.smoothScroll) window.smoothScroll.scrollTo(top, { immediate: true });
        else window.scrollTo(0, top);
      };
      function focusCard(event: FocusEvent) {
        const card = event.target as HTMLButtonElement;
        const index = cards.indexOf(card);
        if (index < 0 || !card.matches(":focus-visible")) return;
        jump.current?.(index);
      }
      section.addEventListener("focusin", focusCard);
      return () => {
        jump.current = null;
        section.classList.remove("work-moving");
        section.removeEventListener("focusin", focusCard);
        observer.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", queue);
        window.removeEventListener("resize", queue);
        for (const card of cards) {
          card.style.transform = "";
          card.style.zIndex = "";
        }
        setActive(0);
      };
    }
    let cleanup: (() => void) | undefined;
    const changeLayout = () => {
      cleanup?.();
      cleanup = media.matches ? animateGallery(section, list) : undefined;
    };
    changeLayout();
    media.addEventListener("change", changeLayout);
    return () => {
      media.removeEventListener("change", changeLayout);
      cleanup?.();
    };
  }, [projects.length]);

  function browse(position: number) {
    if (jump.current) return jump.current(position);
    const list = rail.current;
    const card = list?.children[position] as HTMLElement | undefined;
    if (list && card) list.scrollTo({ left: card.offsetLeft - list.clientLeft, behavior: "instant" });
    setActive(position);
  }

  function change(step: number) {
    setIndex((current) => (current + step + projects.length) % projects.length);
  }

  return (
    <>
      <div className="desk-projects" id="portfolio-projects" ref={rail} onScroll={event => {
        if (jump.current) return;
        const list = event.currentTarget;
        if (list.children.length < 2) return;
        const width = (list.children[1] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft;
        if (width > 0) setActive(Math.min(projects.length - 1, Math.round(list.scrollLeft / width)));
      }}>
        {projects.map((item, position) => (
          <button key={item.title} className="desk-project" type="button" onClick={(event) => {
            opener.current = event.currentTarget;
            setIndex(position);
            dialog.current?.showModal();
          }}>
            <span className="desk-project-chrome" aria-hidden="true"><i /><i /><i /><span>{item.tags[0]}</span></span>
            <span className={`desk-cover desk-cover-${position}`} aria-hidden="true">{item.cover ? <Image src={item.cover} width={1440} height={900} alt="" /> : <span>{item.title}</span>}</span>
            <span className="desk-project-label"><strong>{item.title}</strong><span>View project</span></span>
          </button>
        ))}
      </div>
      <div className="project-controls" aria-label="Browse projects" role="group">
        <button type="button" aria-label="Previous project card" aria-controls="portfolio-projects" disabled={active === 0} onClick={() => browse(active - 1)}><PixelIcon name="left" /></button>
        <span aria-live="polite">{active + 1} of {projects.length}</span>
        <button type="button" aria-label="Next project card" aria-controls="portfolio-projects" disabled={active === projects.length - 1} onClick={() => browse(active + 1)}><PixelIcon name="arrow" /></button>
      </div>
      <dialog ref={dialog} className="desk-dialog" data-lenis-prevent="" aria-labelledby="project-title" onClose={() => opener.current?.focus()} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div className="desk-dialog-inner">
          <div className="desk-windowbar">
            <button type="button" className="desk-close" onClick={() => dialog.current?.close()} aria-label="Close project"><PixelIcon name="close" /></button>
            <span>Project details</span>
          </div>
          <div className="desk-dialog-body" aria-live="polite">
            <p className="desk-meta">{project.year} / {project.tags.join(" / ")}</p>
            <h3 id="project-title">{project.title}</h3>
            {project.cover && <Image src={project.cover} width={1440} height={900} alt={project.coverAlt ?? project.title} />}
            <p>{project.story}</p>
            {project.decision && <p className="project-decision">{project.decision}</p>}
            {project.title === "Groove" && <p><a href="/groove/">Read the full case study</a></p>}
            {project.title === "Simonfolio" && <p><a href="/archive/">See the first LCD design</a></p>}
            {project.link && <a href={project.link} target="_blank" rel="noreferrer">View source on GitHub</a>}
          </div>
          <div className="desk-dialog-nav">
            <button type="button" onClick={() => change(-1)}>Previous project</button>
            <span>{index + 1} / {projects.length}</span>
            <button type="button" onClick={() => change(1)}>Next project</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
