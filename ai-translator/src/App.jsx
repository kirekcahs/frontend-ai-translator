import { useState } from 'react'
import LanguageSelect from './components/LanguageSelect.jsx'
import ChatScreen from './components/ChatScreen.jsx'

export default function App() {
  // null = still on the first page; otherwise the chosen language object
  const [language, setLanguage] = useState(null)

  return (
    <main className="stage">
      {language ? (
        <ChatScreen
          key={language.code}
          language={language}
          onBack={() => setLanguage(null)}
        />
      ) : (
        <LanguageSelect onContinue={setLanguage} />
      )}
    </main>
  )
}
