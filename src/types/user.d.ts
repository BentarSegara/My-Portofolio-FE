import type { project } from "./project"

export interface User {
  id: number
  name: string,
  photo: string,
  shortDesc: string,
  desc1: string,
  desc2: string,
  email: string,
  linkedIn?: string,
  github?: string,
  instagram?: string,
  projects: Array<project>,
  techStack: Array<Object<String>>
}

