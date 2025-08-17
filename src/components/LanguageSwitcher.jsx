import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { useLanguage } from '../contexts/LanguageContext.jsx'
import { Globe } from 'lucide-react'

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage()

  const languages = {
    en: { name: 'English', flag: '🇺🇸' },
    bn: { name: 'বাংলা', flag: '🇧🇩' }
  }

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-gray-600" />
      <Select value={language} onValueChange={changeLanguage}>
        <SelectTrigger className="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(languages).map(([key, lang]) => (
            <SelectItem key={key} value={key}>
              <span className="flex items-center gap-2">
                <span>{lang.flag}</span>
                {lang.name}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default LanguageSwitcher

