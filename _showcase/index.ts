interface SC {
    id:number|string;
    name:string;
    description:string;
    s:string;
    e:string;
    live_site?:string;
    dribbble?:string;
    code?:string;
    imgs?: string[]
};

const showcase: SC[] = [
    {
        id: 1798589317,
        name: 'JINA',
        description: 'A mobile anime streaming app concept with a dark, artwork-first interface, featuring a floating glass navigation bar, profile management, episode browsing and a full-screen player.',
        s: 'Dec 2026',
        e: 'Dec 2026',
        dribbble: 'https://dribbble.com/shots/28023019-JINA-Anime-Streaming-App?utm_source=Clipboard_Shot&utm_campaign=kkento&utm_content=JINA%20%E2%80%93%20Anime%20Streaming%20App&utm_medium=Social_Share&utm_source=Clipboard_Shot&utm_campaign=kkento&utm_content=JINA%20%E2%80%93%20Anime%20Streaming%20App&utm_medium=Social_Share'
    },
     {
        id: 1796018422,
        name: 'Personal Portfolio',
        description: 'A responsive portfolio built with React and Tailwind CSS to present my skills and projects, featuring a dark interface and smooth animations.',
        s: 'May 2024',
        e: 'May 2024',
        code: 'https://github.com/kentoivan/portfolio',
        live_site: 'https://kentoivan.github.io/portfolio'
    }
];

export {type SC, showcase};