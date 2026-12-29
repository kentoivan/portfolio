interface SC {
    id:number|string;
    name:string;
    description:string;
    s:string;
    e:string;
    live_site?:string;
    code?:string;
    imgs?: string[]
};

const showcase: SC[] = [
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