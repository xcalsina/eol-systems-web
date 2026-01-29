export const useServices = () => {
    const { locale } = useI18n()

    const fetchServices = async () => {
        return await queryCollection('services').where('locale', '=', locale.value).all()
    }

    const fetchServiceBySlug = async (slug: string) => {
        return await queryCollection('services')
            .where('locale', '=', locale.value)
            .where('slug', '=', slug)
            .first()
    }

    return {
        fetchServices,
        fetchServiceBySlug
    }
}
