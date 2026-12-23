import Image from "next/image";

const EMAIL = "siddharthnayak889@gmail.com";
const GITHUB = "https://github.com/suket-7";
const LINKEDIN = "https://www.linkedin.com/in/suket-Nayak";

type Project = {
  name: string;
  summary: string;
  points: string[];
  stack: string;
  live?: string;
  code: string;
  image?: string;
  alt?: string;
};

const projects: Project[] = [
  {
    name: "OrbitWatch",
    summary: "A live 3D tracker for more than 11,000 satellites, from the ISS and ISRO’s fleet to Starlink.",
    points: [
      "Works out every satellite’s position in the browser with the SGP4 orbit model.",
      "Predicts passes over your location for the next 48 hours, and which ones you can see by eye.",
      "Compacts orbit data to about 120 bytes per satellite through a cached API.",
    ],
    stack: "Next.js, React, TypeScript, Three.js, Tailwind CSS",
    live: "https://orbitwatch-psi.vercel.app",
    code: `${GITHUB}/orbitwatch`,
    image: "/orbitwatch.png",
    alt: "OrbitWatch showing the ISS orbit around a 3D globe, with its altitude and speed",
  },
  {
    name: "Thriftverse",
    summary: "A marketplace for second-hand clothes, where there is only one of each piece.",
    points: [
      "Search, filters, guest checkout, order history and seller listings.",
      "Express and MongoDB API with secure sign-in, input validation and 19 automated tests.",
      "Built with the help of AI coding tools.",
    ],
    stack: "React, Node.js, Express, MongoDB, Bootstrap",
    live: "https://thriftverse.vercel.app",
    code: `${GITHUB}/thriftverse`,
    image: "/thriftverse.png",
    alt: "The Thriftverse shop with filters and a grid of clothes",
  },
];

const more: Project[] = [
  {
    name: "Thrive",
    summary: "A fitness app for Indian lifters: workouts, an AI coach, meal logging by photo, voice or barcode, and run, sleep and step tracking.",
    points: [],
    stack: "React Native, Expo, TypeScript, Node.js, MongoDB",
    live: "https://movewiththrive.com",
    code: `${GITHUB}/thrive`,
  },
  {
    name: "AlgoRace",
    summary: "Watch sorting and pathfinding algorithms step by step, forwards or backwards, or race them on the same input.",
    points: [],
    stack: "React, JavaScript, Canvas, Tailwind CSS",
    code: `${GITHUB}/algorace`,
  },
];

const skills = [
  ["Frontend", "React, Next.js, React Native, Angular, Three.js, Tailwind CSS, Bootstrap"],
  ["Backend", "Node.js, Express, REST APIs, WebSockets, JWT authentication"],
  ["Databases", "MongoDB, MySQL, SQLite"],
  ["Languages", "TypeScript, JavaScript, C++, C"],
];

function Out({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`inline-block py-1.5 font-semibold underline decoration-2 underline-offset-4 hover:decoration-4 ${className}`}>
      {children}
    </a>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-6 text-link">
      {project.live && <Out href={project.live}>Open {project.name}</Out>}
      <Out href={project.code}>{project.name} code</Out>
    </div>
  );
}

const heading = "text-3xl font-bold sm:text-4xl";

export default function Home() {
  return (
    <>
      <header className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-space text-white">
        <Image
          src="/globe.jpg" alt="" width={2200} height={2200} loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 1100px, 150vw"
          className="absolute -z-10 max-w-none max-lg:bottom-[-34%] max-lg:left-1/2 max-lg:w-[max(150vw,640px)] max-lg:-translate-x-1/2 lg:right-[-14%] lg:top-1/2 lg:h-[135%] lg:w-auto lg:-translate-y-1/2"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-space via-space/60 via-45% to-transparent lg:bg-linear-to-r lg:via-space/70 lg:via-40% lg:to-65%" />
        <nav aria-label="Main" className="mx-auto flex w-full max-w-6xl justify-end gap-6 px-5 py-5 font-medium sm:px-8">
          <a className="py-1.5 hover:underline" href="#work">Work</a>
          <a className="py-1.5 hover:underline" href="#experience">Experience</a>
          <a className="py-1.5 hover:underline" href="#contact">Contact</a>
        </nav>
        <div className="mx-auto w-full max-w-6xl px-5 pt-8 sm:px-8 lg:my-auto lg:pb-24 lg:pt-0">
          <h1 className="text-[clamp(3.25rem,10vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">Suket<br />Nayak</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90 sm:text-xl">
            Full-stack engineer. I build web and mobile apps end to end, and spent my internship at ISRO working on live satellite data.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7">
            <a href={`mailto:${EMAIL}`} className="rounded-md bg-orbit px-4 py-3 sm:px-5 font-semibold text-space hover:bg-white">Email me</a>
            <Out href={GITHUB}>GitHub</Out>
            <Out href={LINKEDIN}>LinkedIn</Out>
          </div>
        </div>
      </header>

      <main>
        <section id="work" className="mx-auto max-w-6xl scroll-mt-4 px-5 py-20 sm:px-8 sm:py-28">
          <h2 className={heading}>Work</h2>
          <div className="mt-12 space-y-20 sm:space-y-28">
            {projects.map((project) => (
              <article key={project.name}>
                <a href={project.live} tabIndex={-1} aria-hidden className="block overflow-hidden rounded-lg border border-rule">
                  <Image src={project.image!} alt={project.alt!} width={1440} height={900} sizes="(min-width: 1152px) 1088px, 100vw" className="h-auto w-full" />
                </a>
                <div className="mt-7 grid gap-x-14 gap-y-5 lg:grid-cols-2">
                  <div>
                    <h3 className="text-2xl font-bold sm:text-3xl">{project.name}</h3>
                    <p className="mt-3 max-w-prose text-lg leading-relaxed">{project.summary}</p>
                    <Links project={project} />
                  </div>
                  <div>
                    <ul className="max-w-prose list-disc space-y-2 pl-5 leading-relaxed marker:text-muted">
                      {project.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    <p className="mt-4 text-muted">{project.stack}</p>
                  </div>
                </div>
              </article>
            ))}
            <div className="grid gap-12 border-t border-rule pt-12 md:grid-cols-2">
              {more.map((project) => (
                <article key={project.name}>
                  <h3 className="text-2xl font-bold">{project.name}</h3>
                  <p className="mt-3 max-w-prose leading-relaxed">{project.summary}</p>
                  <p className="mt-3 text-muted">{project.stack}</p>
                  <Links project={project} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-y border-rule bg-white">
          <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2">
            <div>
              <h2 className={heading}>Experience</h2>
              <h3 className="mt-8 text-xl font-bold">Software Engineering Intern</h3>
              <p className="mt-1 text-muted">ISTRAC, ISRO. November to December 2025</p>
              <p className="mt-4 max-w-prose leading-relaxed">
                Built a real-time web app for satellite operations with Next.js, Node.js, WebSocket and SQLite, streaming telemetry with low delay.
                Secured it with JWT sign-in, session limits, CAPTCHA and rate limiting.
              </p>
              <h3 className="mt-10 text-xl font-bold">B.Tech, Computer Science and Engineering</h3>
              <p className="mt-1 text-muted">Lovely Professional University, 2022 to 2026</p>
            </div>
            <div>
              <h2 className={heading}>Skills</h2>
              <dl className="mt-8">
                {skills.map(([name, list]) => (
                  <div key={name} className="grid gap-1 border-t border-rule py-4 sm:grid-cols-[8rem_1fr]">
                    <dt className="font-bold">{name}</dt>
                    <dd className="leading-relaxed">{list}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-space text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="max-w-2xl text-3xl font-bold sm:text-5xl">I’m looking for a full-time role in Bangalore or Hyderabad.</h2>
          <p className="mt-8"><Out href={`mailto:${EMAIL}`} className="break-all text-lg text-orbit sm:text-2xl">{EMAIL}</Out></p>
          <div className="mt-4 flex gap-7"><Out href={GITHUB}>GitHub</Out><Out href={LINKEDIN}>LinkedIn</Out></div>
        </div>
      </footer>
    </>
  );
}
