/** Site-wide copy, links and project data. Copy is taken verbatim from the live site. */

export const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`

export const LINKS = {
    email: "mailto:bhavika.rathore175@gmail.com",
    linkedin: "https://www.linkedin.com/in/bhavika-rathore-bh4v1k4/",
    behance: "https://www.behance.net/bhavikarathore",
    resume: "https://drive.google.com/file/d/1sJP7hzCwSzRk9RaClSENRd0o0TWRFrei/view?usp=drive_link",
} as const

export const NAV_LINKS = [
    { label: "Home", to: "/home" },
    { label: "About", to: "/about" },
    { label: "Work", to: "/home#work" },
    { label: "Contact", to: "/home#contact" },
] as const

/** Left-bar tags, two per row; `width` is each tag's share of the row (from the Framer layout). */
export const DETAIL_TAGS = [
    [
        { label: "Storyteller", width: "42%" },
        { label: "experimental", width: "52%" },
    ],
    [
        { label: "Systems Thinker", width: "55%" },
        { label: "Meticulous", width: "39%" },
    ],
] as const

export const FAQS = [
    {
        q: "Why should you hire me?",
        a: "I can hold the details without losing sight of the bigger picture and ship it, fast.",
    },
    { q: "What's a useless talent?", a: "This, if you don't hire me." },
    { q: "What hill will you die on?", a: "No hill is worth dying on before user testing." },
] as const

export type PreviewMedia = { type: "image" | "video"; src: string }

export type Project = {
    id: string
    number: string
    title: string
    /** Shorter title used on phones (the Framer phone variant of the card). */
    titleMobile?: string
    description: string
    href: string
    cta: string
    /** false = plain label with no arrow ("Coming Soon"). */
    ctaArrow: boolean
    /** Phones show a different CTA on the last card. */
    ctaMobile?: { label: string; arrow: boolean }
    cover: {
        src: string
        /** How the cover sits inside the 1.7357:1 frame — mirrors each Framer variant. */
        fit: "fill" | "contain" | "cover"
        /** "center" = vertically centred, "top" = pinned 6px above the frame. */
        anchor: "center" | "center52" | "top"
        background: string
        /** Border colour of the cover frame when it is not the default red. */
        border?: string
        /** Extra art layered on the Stylforge cover. */
        overlay?: boolean
    }
    /** The three tiles shown in the right-hand PREVIEW column while the card is hovered. */
    preview: PreviewMedia[]
}

const FIGMA_STYLFORGE =
    "https://www.figma.com/proto/QPurmYWdVfrHe37IzG6LpR/Stylforge-Case-Study?node-id=0-13&p=f&viewport=619%2C163%2C0.03&t=ImZoMBdyZelUsp8y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1"

const img = (file: string): PreviewMedia => ({ type: "image", src: asset(file) })

export const PROJECTS: Project[] = [
    {
        id: "stylforge",
        number: "01",
        title: "Stylforge | UX | Branding",
        description:
            "Stylforge is a B2B fashion platform connecting designers, retailers, and influencers through AI-powered tools.",
        href: FIGMA_STYLFORGE,
        cta: "See more",
        ctaArrow: true,
        cover: {
            src: asset("FfHDuOvdF9tEdNfvR3hB71NZ99k.png"),
            fit: "fill",
            anchor: "center",
            background: "rgb(244, 241, 237)",
            overlay: true,
        },
        preview: [
            img("8N46gCUcbePfGEEhrVUQ7xbzw.png"),
            img("dCHmfgFLuh6rHwLIU8MOKrjw66U.gif"),
            img("KJoJiXjkcl9Ge1Co8DEjSBWVPo.png"),
        ],
    },
    {
        id: "tacobell",
        number: "02",
        title: "Taco Bell | App Redesign",
        description:
            "Case Study redesigning the Mexican fast food app on the basis of Heuristic Analysis and Heirarchical Task Analysis.",
        href: "https://www.figma.com/proto/yJVXk6MAP0MomFqN5kwxaD/Untitled?node-id=1-1560&viewport=550%2C179%2C0.21&t=TAxdq9gObdi8Unql-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
        cta: "See more",
        ctaArrow: true,
        cover: {
            src: asset("VRzNC8OZQC1NgreOiO2eua20.png"),
            fit: "contain",
            anchor: "center",
            background: "rgb(98, 27, 154)",
        },
        preview: [
            img("VYCPLitLVpr96lSVdHXhGhN7cfM.png"),
            img("SmSU424ecUHnpEp2EG6h90SCwY.png"),
            { type: "video", src: asset("MG5SQ4Ih1DNCRsXNbAQKt8iovA.mp4") },
        ],
    },
    {
        id: "vle",
        number: "03",
        title: "VLE Playbook | UX | Research",
        description:
            "A research backed digital marketing playbook that translated complex marketing concepts for Village Level Entrepreneurs across India.",
        href: "https://www.figma.com/proto/qW3dnwd64i19jgVKqWIvTR/VLE-Playbook?node-id=1-2&viewport=501%2C155%2C0.08&t=o8DIonieNhJFFeEf-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
        cta: "See more",
        ctaArrow: true,
        cover: {
            src: asset("O0aAqYWd2QixAGJyu4in0vIrFw.png"),
            fit: "contain",
            anchor: "center52",
            background: "rgb(98, 27, 154)",
        },
        preview: [
            img("3yHXmuvR9dH8O18mMVCwkYkNdo.png"),
            img("wmJNzzlS7GirbpcstXsinAshY.png"),
            img("3W1dMq2pEKyMuEM9v5xdH9GqOEE.png"),
        ],
    },
    {
        id: "suave",
        number: "04",
        title: "Suave | Product | Visual",
        description:
            "Designed daily use earbuds to improve comfort, hygiene, and overall usability based on user experience research.",
        href: "https://www.figma.com/proto/M0lOD2kB3iZZgKPz1E8Z7X/Suave?node-id=1-17&viewport=-229%2C1427%2C0.21&t=wfGnjEWbORrhShS8-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
        cta: "See more",
        ctaArrow: true,
        cover: {
            src: asset("jPCIa1KoLZnuyQh0QWoACBKcY2M.png"),
            fit: "cover",
            anchor: "top",
            background: "rgb(98, 27, 154)",
            border: "rgb(16, 16, 16)",
        },
        preview: [
            img("X9nmXfYfZ3IZzN76ag1xCRaCPY.png"),
            img("et3mkuR0kYqNLddLSDMQesEl4s.gif"),
            img("2irfLJ0KJB5o5jN2fnuAEKXOM.png"),
        ],
    },
    {
        id: "dtu",
        number: "05",
        title: "DTU Portfolios | Live Site",
        description:
            "A placement portal for DTU's Department of Design that lets recruiters browse and shortlist B.Des and M.Des student portfolios.",
        href: "https://doddtu-studentportfolio.framer.website/",
        cta: "Visit site",
        ctaArrow: true,
        cover: {
            src: asset("6WDGbNKsMKWbp23eeMsbPYSeVw.png"),
            fit: "cover",
            anchor: "top",
            background: "rgb(98, 27, 154)",
            border: "rgb(16, 16, 16)",
        },
        preview: [
            img("BH8pOvuMRaSRAzUjwGBciyPwQ.png"),
            img("uJDI0JXQtIv95X8CpsFqB26SJDw.png"),
            img("rqxHuqURSZ5QG1Db2STVYS6lJw.png"),
        ],
    },
    {
        id: "vihaan",
        number: "06",
        title: "Shop@Vihaan | E-Commerce",
        titleMobile: "Shop@Vihaan | E-Com",
        description:
            "Creating a platform to digitize and scale sales for Vihaan’s handcrafted products made by women survivors.",
        // The live card still points at the Stylforge prototype while this case study is "Coming Soon".
        // TODO(owner): swap in the Shop@Vihaan link when it is ready.
        href: FIGMA_STYLFORGE,
        cta: "Coming Soon",
        ctaArrow: false,
        ctaMobile: { label: "See more", arrow: true },
        cover: {
            src: asset("hd1yhQMlJorwBQRygPsNUPLI40.png"),
            fit: "contain",
            anchor: "top",
            background: "rgb(98, 27, 154)",
        },
        preview: [
            img("4nkbvor3pPuPZL83n9L73Z9j9I.png"),
            img("fimhSbo7opLa87oxLkBUeKc5S8.png"),
            img("7d1K2dFgAtZwJoCYiEsMQLnuKG4.png"),
        ],
    },
]

/**
 * "/home" is a slightly older copy of the homepage on the live site: it has no
 * VLE Playbook card and its last card has no phone-specific variant.
 * TODO(owner): to make both pages identical, export PROJECTS here instead.
 */
export const PROJECTS_HOME: Project[] = PROJECTS.filter((p) => p.id !== "vle").map(
    ({ titleMobile: _t, ctaMobile: _c, ...rest }) => rest
)

export const HERO = {
    caption1: "Hey! I'm Bhavika",
    caption2: "Product designer and note collector figuring out how to make everything work better",
    marqueeText: "making things click",
    portrait: asset("29tba6hriCBzzJgyp4jezqBIrU.png"),
    rows: [
        ["PART DESIGNER", "PART DETECTIVE"],
        ["OBSERVE", "LEARN", "ITERATE", "CREATE"],
    ],
    scrollText: "Scroll to see",
    /** Scroll tiles in template order: portrait 1, landscape 1, portrait 2, landscape 2, portrait XL, portrait 4, landscape 3, portrait 5. */
    tiles: [
        "LaRNgML0EDGub3ePNnatiaNrSsI.png",
        "biujzCFdqGlYge2QOPe3GDo24.png",
        "RJGal9YUwehvVtkCESdnBmApt0.png",
        "3W1dMq2pEKyMuEM9v5xdH9GqOEE.png",
        "kTjVNWey9bzmjNJA1T4mZmmGVg.png",
        "JFEQ1Vz3VVCSDoTYfIXUAX0mY5o.png",
        "QzvlfePzvNGa63ssuG24CtyntC4.png",
        "9N9VqbbdbxFyeWwiZ9lJWhus.png",
    ],
    /** /home swaps the second tile for a different image. */
    tile2Home: "Ee7w4Ja4XSeDalV5LX5QdWFhDo.png",
} as const
