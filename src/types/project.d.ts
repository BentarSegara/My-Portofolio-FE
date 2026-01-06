export interface Project {
    id: number;
    name: string;
    shortDesc: string;
    projectBanner: string;
    github: string;
    category: {name:string};
    techStack: Array<{
        name:string
    }>;
}

export interface ProjectDetail {
    name: string;
    shortDesc: string;
    desc1: string;
    desc2: string;
    projectBanner: string;
    role: string;
    client: string;
    year: number;
    github: string;
    images: Array<projectImage>;
    techStack:  Array<{
        name:string
    }>;
}

interface projectImage {
    id:number;
    imageUrl:string;
    caption:string;
}

/*











 */