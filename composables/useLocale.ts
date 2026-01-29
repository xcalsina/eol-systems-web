export const useLocale = () => {
    const { locale, setLocale, locales, t } = useI18n()

    return {
        locale,
        setLocale,
        locales,
        t
    }
}
