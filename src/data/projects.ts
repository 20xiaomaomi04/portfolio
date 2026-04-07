/**
 * 项目展示用类型（数据仅来自 localStorage，无静态 mock）
 * @see loadManagedProjects / managedToProject
 */
export type Project = {
  id: string
  title: string
  description: string
  image: string
  link: string
  tags: string[]
}
