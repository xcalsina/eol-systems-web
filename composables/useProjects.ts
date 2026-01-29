export const useProjects = () => {
    const { locale } = useI18n()

    const fetchProjects = async () => {
        // Query content based on current locale and 'projects' directory
        return await queryCollection('projects').where('locale', '=', locale.value).all()
    }

    const fetchProjectBySlug = async (slug: string) => {
        return await queryCollection('projects')
            .where('locale', '=', locale.value)
            .where('slug', '=', slug)
            .first()
    }

    const fetchRelatedProjects = async (currentSlug: string, limit = 3) => {
        return await queryCollection('projects')
            .where('locale', '=', locale.value)
            .where('slug', '<>', currentSlug)
            .limit(limit)
            .all()
    }

    return {
        fetchProjects,
        fetchProjectBySlug,
        fetchRelatedProjects
    }
}
