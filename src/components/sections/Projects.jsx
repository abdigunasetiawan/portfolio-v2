import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import projects from "@/data/projects.json";

const Projects = ({ limit, showFilter = false }) => {
  const [filterCategory, setFilterCategory] = useState("All");
  const [selectedStacks, setSelectedStacks] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const allStacks = [...new Set(projects.flatMap((p) => p.stacks))].sort();

  const filteredProjects = projects.filter((p) => {
    const matchCategory = filterCategory === "All" || p.category === filterCategory;
    const matchStack = selectedStacks.length === 0 || selectedStacks.some((s) => p.stacks.includes(s));
    return matchCategory && matchStack;
  });

  const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCardDescriptionHeight = () => {
    const cardDescriptions = [...document.querySelectorAll(".card-description")];
    const cardStacks = [...document.querySelectorAll(".card-stacks")];

    // reset description height on resized window
    if (window.innerWidth < 768) {
      cardDescriptions.forEach((card) => {
        card.style.height = `auto`;
      });
      cardStacks.forEach((stack) => {
        stack.style.height = `auto`;
      });
      return;
    }

    // reset description height
    cardDescriptions.forEach((card) => {
      card.style.height = `auto`;
    });

    // reset stack height
    cardStacks.forEach((stack) => {
      stack.style.height = `auto`;
    });

    // get description and stack height
    const descriptionHeight = cardDescriptions.map((card) => card.clientHeight);
    const stacksHeight = cardStacks.map((stack) => stack.clientHeight);

    // get highest height
    const descriptionHighest = Math.max(...descriptionHeight);
    const stackHighest = Math.max(...stacksHeight);

    // set description and stack height to highest
    cardDescriptions.forEach((card) => {
      card.style.height = `${descriptionHighest}px`;
    });
    cardStacks.forEach((stack) => {
      stack.style.height = `${stackHighest}px`;
    });
  };

  useEffect(() => {
    handleCardDescriptionHeight();
    window.addEventListener("load", handleCardDescriptionHeight);
    window.addEventListener("resize", handleCardDescriptionHeight);

    return () => {
      window.removeEventListener("load", handleCardDescriptionHeight);
      window.removeEventListener("resize", handleCardDescriptionHeight);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleCardDescriptionHeight();
    }, 50);
    return () => clearTimeout(timer);
  }, [displayedProjects]);

  return (
    <section
      id="projects"
      className="container-center-padding py-16"
    >
      <h2 className="text-center text-4xl font-extrabold">Projects</h2>

      {showFilter && (
        <div className="mt-8 mb-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilterCategory(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${filterCategory === c ? "bg-blax-950 dark:text-blax-950 text-white dark:bg-white" : "text-blax-900 dark:text-blax-300 border border-[#e5e7eb] bg-transparent transition-colors hover:bg-gray-100 dark:border-[#f1f5f91a] dark:hover:bg-[#111]"}`}
              >
                {c === "All" ? "All Types" : c}
              </button>
            ))}
          </div>
          <div
            className="relative flex items-center"
            ref={dropdownRef}
          >
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="group text-blax-900 focus:border-blax-950 dark:text-blax-300 flex cursor-pointer items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 text-sm transition-colors outline-none hover:bg-gray-50 dark:border-[#f1f5f91a] dark:bg-[#0a0a0a] dark:hover:bg-[#111] dark:focus:border-white"
            >
              <span>Technologies {selectedStacks.length > 0 && `(${selectedStacks.length})`}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
              >
                <path
                  stroke="none"
                  d="M0 0h24v24H0z"
                  fill="none"
                />
                <path d="M6 9l6 6l6 -6" />
              </svg>
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full right-0 z-50 mt-2 max-h-60 w-64 overflow-y-auto rounded-md border border-[#e5e7eb] bg-white p-1 shadow-md dark:border-[#f1f5f91a] dark:bg-[#0a0a0a]">
                {selectedStacks.length > 0 && (
                  <button
                    onClick={() => setSelectedStacks([])}
                    className="mb-1 flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-xs font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={14}
                      height={14}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path
                        stroke="none"
                        d="M0 0h24v24H0z"
                        fill="none"
                      />
                      <path d="M4 7l16 0" />
                      <path d="M10 11l0 6" />
                      <path d="M14 11l0 6" />
                      <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                      <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                    </svg>
                    Clear Filters
                  </button>
                )}
                {allStacks.map((stack) => {
                  const isChecked = selectedStacks.includes(stack);
                  return (
                    <label
                      key={stack}
                      className="dark:text-blax-300 dark:hover:text-blax-100 flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors outline-none hover:bg-gray-100 dark:hover:bg-[#1f1f1f]"
                    >
                      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${isChecked ? "border-blax-950 bg-blax-950 dark:text-blax-950 text-white dark:border-white dark:bg-white" : "border-gray-300 bg-transparent dark:border-gray-600"}`}>
                        {isChecked && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={12}
                            height={12}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={3}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path
                              stroke="none"
                              d="M0 0h24v24H0z"
                              fill="none"
                            />
                            <path d="M5 12l5 5l10 -10" />
                          </svg>
                        )}
                      </div>
                      <input
                        type="checkbox"
                        className="hidden"
                        checked={isChecked}
                        onChange={() => {
                          if (isChecked) {
                            setSelectedStacks(selectedStacks.filter((s) => s !== stack));
                          } else {
                            setSelectedStacks([...selectedStacks, stack]);
                          }
                        }}
                      />
                      <span>{stack}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {displayedProjects.length === 0 ? (
        <div className="mt-8 flex min-h-75 flex-col items-center justify-center rounded-lg border border-dashed border-[#e5e7eb] py-12 text-center dark:border-[#f1f5f91a]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={48}
            height={48}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mb-4 text-gray-400 dark:text-gray-500"
          >
            <path
              stroke="none"
              d="M0 0h24v24H0z"
              fill="none"
            />
            <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
            <path d="M9 10l.01 0" />
            <path d="M15 10l.01 0" />
            <path d="M9.5 15.25a3.5 3.5 0 0 1 5 0" />
          </svg>
          <h3 className="text-blax-950 dark:text-blax-100 mb-2 text-xl font-bold">Project Not Found</h3>
          <p className="text-blax-700 dark:text-blax-300 max-w-sm">It looks like there are no projects matching your selected category and technologies. Please try adjusting your filters.</p>
          {(filterCategory !== "All" || selectedStacks.length > 0) && (
            <button
              onClick={() => {
                setFilterCategory("All");
                setSelectedStacks([]);
              }}
              className="bg-blax-100 text-blax-900 dark:text-blax-200 mt-6 flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-200 dark:bg-[#1a1a1a] dark:hover:bg-[#2a2a2a]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  stroke="none"
                  d="M0 0h24v24H0z"
                  fill="none"
                />
                <path d="M4 7l16 0" />
                <path d="M10 11l0 6" />
                <path d="M14 11l0 6" />
                <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
              </svg>
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project, index) => (
            <div
              key={project.name}
              className="card flex flex-col overflow-hidden rounded-lg border border-[#e5e7eb] dark:border-[#f1f5f91a]"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-once="true"
            >
              <a
                href={project.link.demo || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="image block aspect-video flex-1"
                aria-label={`View preview of ${project.name}`}
              >
                <div className="relative h-full w-full">
                  <Image
                    className="object-cover"
                    src={project.image}
                    alt={`Preview of ${project.name} project`}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </a>
              <div className="flex flex-2 flex-col gap-y-3 p-4">
                <div className="body">
                  <h3 className="text-blax-950 dark:text-blax-100 text-lg font-bold">{project.name}</h3>
                  <p className="card-description text-blax-700 dark:text-blax-300">{project.description}</p>
                </div>
                <div className="mt-auto">
                  <div className="card-stacks flex flex-wrap content-start items-start gap-2">
                    {project.stacks.map((stack) => (
                      <span
                        key={stack}
                        className="bg-blax-100 text-blax-950 dark:bg-blax-950 dark:text-blax-100 rounded-md p-1 text-sm"
                      >
                        {stack}
                      </span>
                    ))}
                  </div>
                  <div className="action mt-4 flex items-center gap-x-3">
                    <a
                      className="flex items-center gap-x-1"
                      href={project.link.github || "https://github.com/abdigunasetiawan"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g id="github">
                          <g id="github_2">
                            <path
                              className="dark:fill-blax-100 fill-[#161614]"
                              id="Vector"
                              d="M50 1.00049C22.3892 1.00049 -0.000244141 23.386 -0.000244141 51.0007C-0.000244141 73.0924 14.3263 91.8345 34.1931 98.4461C36.6918 98.9088 37.6094 97.3614 37.6094 96.0406C37.6094 94.8485 37.5627 90.9095 37.5416 86.7316C23.6311 89.7562 20.6959 80.8322 20.6959 80.8322C18.4215 75.0528 15.1443 73.5163 15.1443 73.5163C10.608 70.4129 15.4863 70.4765 15.4863 70.4765C20.5073 70.8294 23.1511 75.6292 23.1511 75.6292C27.6105 83.2733 34.8479 81.0631 37.7012 79.7859C38.1498 76.5539 39.4458 74.3485 40.8756 73.0999C29.7701 71.8352 18.0952 67.5479 18.0952 48.3894C18.0952 42.9308 20.0485 38.4701 23.2472 34.9687C22.728 33.7091 21.0167 28.6238 23.7315 21.7366C23.7315 21.7366 27.9301 20.3927 37.4851 26.8619C41.4732 25.7537 45.7507 25.1985 50 25.1796C54.2492 25.1985 58.5298 25.7537 62.5258 26.8619C72.0694 20.3927 76.2622 21.7366 76.2622 21.7366C78.9836 28.6238 77.2715 33.7091 76.7523 34.9687C79.9581 38.4701 81.898 42.9304 81.898 48.3894C81.898 67.5934 70.2012 71.8223 59.0675 73.0599C60.8607 74.6116 62.4587 77.6546 62.4587 82.3192C62.4587 89.0091 62.4007 94.3936 62.4007 96.0406C62.4007 97.3712 63.3007 98.9304 65.8355 98.4394C85.6912 91.8204 99.9998 73.085 99.9998 51.0007C99.9998 23.386 77.6135 1.00049 50 1.00049Z"
                            />
                            <path
                              className="fill-[#161614]"
                              id="Vector_2"
                              d="M18.7264 72.227C18.6166 72.4752 18.2252 72.5498 17.8696 72.3796C17.5068 72.2164 17.3029 71.8776 17.4206 71.6282C17.5284 71.3725 17.9198 71.3012 18.2817 71.4729C18.6452 71.6357 18.8523 71.9776 18.7264 72.227ZM21.1859 74.4215C20.9475 74.6426 20.4812 74.5399 20.1648 74.1905C19.8377 73.8419 19.7766 73.376 20.0185 73.1513C20.2644 72.9305 20.7165 73.0337 21.0444 73.3827C21.3714 73.7352 21.4349 74.1983 21.1855 74.4218L21.1859 74.4215ZM22.8733 77.2292C22.5667 77.4421 22.0655 77.2425 21.7561 76.7978C21.4498 76.3535 21.4498 75.8202 21.7628 75.6065C22.0733 75.3928 22.5667 75.5849 22.8804 76.0261C23.1862 76.4782 23.1862 77.0116 22.8729 77.2296L22.8733 77.2292ZM25.7266 80.4812C25.4524 80.7832 24.8689 80.7024 24.4415 80.2899C24.0047 79.8868 23.8827 79.3146 24.1576 79.0123C24.4348 78.7095 25.0219 78.7946 25.4524 79.2036C25.8865 79.606 26.0191 80.1824 25.7269 80.4812H25.7266ZM29.4143 81.5792C29.2939 81.9706 28.7316 82.1486 28.1653 81.9824C27.5998 81.811 27.2296 81.3522 27.3438 80.9565C27.4614 80.5624 28.0261 80.3769 28.5967 80.555C29.1613 80.7255 29.5323 81.1808 29.4147 81.5792H29.4143ZM33.6118 82.0447C33.6259 82.4573 33.1455 82.7992 32.551 82.8067C31.953 82.8196 31.4695 82.4859 31.4632 82.0804C31.4632 81.6639 31.9326 81.3251 32.5302 81.3153C33.1247 81.3036 33.6118 81.6349 33.6118 82.0447ZM37.7348 81.8867C37.8061 82.289 37.3928 82.7023 36.8027 82.8121C36.2223 82.918 35.685 82.6698 35.6109 82.271C35.5388 81.8584 35.9599 81.4455 36.5391 81.3385C37.1305 81.2357 37.6595 81.4777 37.7348 81.8867Z"
                            />
                          </g>
                        </g>
                      </svg>

                      <span className="text-sm">View On Github</span>
                    </a>
                    <a
                      className="flex items-center gap-x-1"
                      href={project.link.demo || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="icon icon-tabler icons-tabler-outline icon-tabler-external-link"
                      >
                        <path
                          stroke="none"
                          d="M0 0h24v24H0z"
                          fill="none"
                        />
                        <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" />
                        <path d="M11 13l9 -9" />
                        <path d="M15 4h5v5" />
                      </svg>
                      <span className="text-sm">View Live</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Show More Button linking to /projects */}
      {limit && filteredProjects.length > limit && (
        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="bg-blax-950 text-blax-50 dark:text-blax-100 flex shrink-0 items-center gap-x-3 rounded-lg px-6 py-4 font-medium transition-transform duration-100 active:scale-95 active:transition-transform active:duration-100"
          >
            Show More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={20}
              height={20}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-right"
            >
              <path
                stroke="none"
                d="M0 0h24v24H0z"
                fill="none"
              />
              <path d="M5 12l14 0" />
              <path d="M13 18l6 -6" />
              <path d="M13 6l6 6" />
            </svg>
          </Link>
        </div>
      )}
    </section>
  );
};

export default Projects;
