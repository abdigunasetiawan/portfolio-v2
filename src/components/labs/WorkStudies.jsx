"use client";

import { useRef, useState } from "react";
import ProjectLinks from "@/components/ProjectLinks";
import { featuredProjects as projects } from "@/components/labs/projects";
import StudyList from "./StudyList";
import { ease, Shot, Title } from "./workParts";
import { Desk, Dissolve, Follow, Peek, Scroll } from "./WorkStudiesPlay";

/** 1. A plain list; one preview beside it follows the row under the pointer. */
function List() {
  const [active, setActive] = useState(0);
  return (
    <div className="wrap">
      <Title />
      <div className="mt-8 grid gap-x-14 min-[900px]:grid-cols-[1fr_36rem]">
        <ul className="border-t border-line">
          {projects.map((project, index) => (
            <li
              key={project.slug}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={`border-b border-line py-6 transition-opacity duration-300 min-[900px]:py-5 ${index === active ? "" : "min-[900px]:opacity-55"}`}
            >
              <Shot project={project} sizes="100vw" className="relative mb-5 aspect-video min-[900px]:hidden" />
              <h4 className="text-xl tracking-[-0.02em]">{project.name}</h4>
              <p className="mt-1 text-sm text-muted">{project.kind}</p>
              <ProjectLinks project={project} className="mt-3" />
            </li>
          ))}
        </ul>
        <div className="max-[899px]:hidden">
          <div className="sticky top-24">
            <div className="relative aspect-video">
              {projects.map((project, index) => (
                <Shot
                  key={project.slug}
                  project={project}
                  sizes="36rem"
                  className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${index === active ? "z-10" : "opacity-0"}`}
                  imageClassName={`transition-transform duration-700 ${ease} ${index === active ? "" : "scale-[1.05]"}`}
                />
              ))}
            </div>
            <p className="mt-5 max-w-[58ch] text-[0.9375rem] leading-relaxed text-pretty">{projects[active].summary}</p>
            <p className="mt-2 text-sm text-muted">{projects[active].stack.join(", ")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 2. Wide sheets that stay put while the next one slides over them. */
function Stack() {
  return (
    <div className="wrap">
      <Title />
      <ol className="mt-8 grid gap-6">
        {projects.map((project, index) => (
          <li
            key={project.slug}
            style={{ top: `${5.25 + index * 0.875}rem` }}
            className="card grid gap-x-10 p-2 shadow-[0_-0.5rem_1.5rem_rgb(0_0_0/0.05)] dark:shadow-[0_-1rem_2.5rem_rgb(0_0_0/0.16)] min-[820px]:grid-cols-[5fr_8fr] [@media(min-height:44rem)]:sticky"
          >
            <div className="flex flex-col px-3 pt-5 pb-4 max-[819px]:order-last min-[820px]:p-7 min-[820px]:pr-0">
              <h4 className="text-2xl tracking-[-0.03em]">{project.name}</h4>
              <p className="mt-1.5 text-sm text-muted">{project.kind}</p>
              <p className="mt-5 leading-relaxed text-pretty">{project.summary}</p>
              <p className="mt-3 mb-6 text-sm text-muted">{project.stack.join(", ")}</p>
              <ProjectLinks project={project} className="mt-auto" />
            </div>
            <Shot project={project} sizes="(min-width: 820px) 40rem, 100vw" className="relative aspect-video" />
          </li>
        ))}
      </ol>
    </div>
  );
}

/** 3. An unframed gallery in two uneven columns; the pictures do the talking. */
function Gallery() {
  const column = (items, sizes) =>
    items.map((project) => (
      <article key={project.slug} className="group/shot">
        <Shot
          project={project}
          sizes={sizes}
          className="relative aspect-video"
          imageClassName={`transition-transform duration-700 ${ease} group-hover/shot:scale-[1.03]`}
        />
        <div className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-2">
          <div>
            <h4 className="text-lg tracking-[-0.02em]">{project.name}</h4>
            <p className="mt-0.5 text-sm text-muted">{project.kind}</p>
          </div>
          <ProjectLinks project={project} />
        </div>
      </article>
    ));
  return (
    <div className="wrap">
      <div className="grid gap-x-12 gap-y-12 min-[720px]:grid-cols-[7fr_5fr]">
        <div className="grid content-start gap-12 min-[720px]:gap-20">
          <Title />
          {column([projects[0], projects[3]], "(min-width: 720px) 37rem, 100vw")}
        </div>
        <div className="grid content-start gap-12 min-[720px]:gap-20 min-[720px]:pt-60">{column([projects[1], projects[2]], "(min-width: 720px) 27rem, 100vw")}</div>
      </div>
    </div>
  );
}

/** 4. One large picture with the four projects as tabs above it. */
function Stage() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const project = projects[active];

  function move(event) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + projects.length) % projects.length;
    setActive(next);
    tabs.current[next].focus();
  }

  return (
    <div className="wrap">
      <Title />
      <div role="tablist" aria-label="Selected work" onKeyDown={move} className="mt-8 grid grid-cols-2 gap-x-6 min-[820px]:grid-cols-4">
        {projects.map((item, index) => (
          <button
            key={item.slug}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`stage-tab-${index}`}
            aria-selected={index === active}
            aria-controls="stage-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={`relative border-t border-line py-3.5 text-left text-[0.9375rem] font-medium transition-colors before:absolute before:inset-x-0 before:-top-px before:h-px before:origin-left before:bg-text before:transition-transform before:duration-500 motion-reduce:before:transition-none ${
              index === active ? "text-text" : "text-muted before:scale-x-0 hover:text-text"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="stage-panel" aria-labelledby={`stage-tab-${active}`}>
        <div className="relative mt-3 aspect-video min-[640px]:aspect-[2/1]">
          {projects.map((item, index) => (
            <div key={item.slug} aria-hidden={index !== active}>
              <Shot
                project={item}
                sizes="(min-width: 71rem) 66rem, 100vw"
                className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${index === active ? "z-10" : "opacity-0"}`}
                imageClassName={`transition-transform duration-700 ${ease} ${index === active ? "" : "scale-[1.04]"}`}
              />
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-x-12 gap-y-4 min-[820px]:grid-cols-[1fr_2fr_auto]">
          <p className="text-sm leading-relaxed text-muted">{project.kind}</p>
          <div className="max-w-[58ch]">
            <p className="text-[0.9375rem] leading-relaxed text-pretty">{project.summary}</p>
            <p className="mt-2 text-sm text-muted">{project.stack.join(", ")}</p>
          </div>
          <ProjectLinks project={project} className="self-start" />
        </div>
      </div>
    </div>
  );
}

/** 5. Four panels side by side; the one being pointed at opens and the others close to a strip. */
function Panels() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  return (
    <div className="wrap">
      <Title />
      <ul className="mt-8 flex gap-2 max-[819px]:flex-col min-[820px]:h-[27rem]">
        {projects.map((item, index) => {
          const open = index === active;
          return (
            <li
              key={item.slug}
              className={`relative min-w-0 basis-0 transition-[flex-grow,height] duration-700 ${ease} max-[819px]:flex-none ${open ? "grow-[11] max-[819px]:h-[13.5rem]" : "grow max-[819px]:h-16"}`}
            >
              <button
                type="button"
                aria-pressed={open}
                onClick={() => setActive(index)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setActive(index)}
                onFocus={() => setActive(index)}
                className="relative block size-full overflow-hidden rounded-xl"
              >
                {/* The picture keeps its full width, so opening a panel uncovers it instead of stretching it. */}
                <Shot
                  project={item}
                  sizes="(min-width: 820px) 54rem, 100vw"
                  className="absolute inset-y-0 left-1/2 w-full -translate-x-1/2 min-[820px]:w-[54rem] after:hidden"
                  imageClassName={`transition-[filter] duration-700 motion-reduce:transition-none ${open ? "" : "brightness-[0.35]"}`}
                />
                <span
                  className={`absolute inset-0 flex items-center justify-center text-[0.9375rem] font-medium whitespace-nowrap text-white transition-opacity duration-300 ${open ? "opacity-0" : "delay-200"}`}
                >
                  <span className="min-[820px]:rotate-180 min-[820px]:[writing-mode:vertical-rl]">{item.name}</span>
                </span>
                <span className="pointer-events-none absolute inset-0 rounded-xl border border-line" />
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 grid gap-x-12 gap-y-4 min-[820px]:grid-cols-[1fr_2fr_auto]">
        <div>
          <h4 className="text-lg tracking-[-0.02em]">{project.name}</h4>
          <p className="mt-0.5 text-sm text-muted">{project.kind}</p>
        </div>
        <p className="max-w-[58ch] text-[0.9375rem] leading-relaxed text-pretty min-[820px]:min-h-[4.6rem]">{project.summary}</p>
        <ProjectLinks project={project} className="self-start" />
      </div>
    </div>
  );
}

const studies = [
  { name: "Daftar", note: "Daftar sederhana. Gambar di kanan berganti mengikuti baris yang kamu tunjuk.", content: <List /> },
  { name: "Tumpukan", note: "Lembar lebar yang berhenti di tempat, lalu tertutup lembar berikutnya saat di-scroll.", content: <Stack /> },
  { name: "Galeri", note: "Tanpa kartu, dua kolom tidak sejajar. Gambar besar, tulisan sedikit.", content: <Gallery /> },
  { name: "Panggung", note: "Satu gambar besar. Klik nama proyek di atasnya untuk mengganti.", content: <Stage /> },
  { name: "Panel", note: "Empat panel berdampingan. Yang kamu tunjuk melebar, yang lain menyempit.", content: <Panels /> },
  { name: "Larut", note: "Gambar pecah jadi butiran seperti heromu, lalu menyusun proyek berikutnya. Klik gambar atau panahnya.", content: <Dissolve /> },
  { name: "Kursor", note: "Hanya nama proyek. Gambarnya muncul di samping kursor dan mengikutinya.", content: <Follow /> },
  { name: "Meja", note: "Proyek sebagai jendela di atas meja. Geser lewat judulnya, tekan untuk membawanya ke depan.", content: <Desk /> },
  { name: "Gulir", note: "Tulisan diam di kiri dan berganti mengikuti gambar yang lewat. Empat batang logomu jadi penandanya.", content: <Scroll /> },
  { name: "Intip", note: "Kotak abu-abu dengan gambar yang mengintip. Saat ditunjuk, warna proyeknya menyebar.", content: <Peek /> },
];

export default function WorkStudies() {
  return <StudyList prefix="work" label="Pilih desain Selected work" studies={studies} />;
}
