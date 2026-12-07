import { useState } from 'react'
import { LANGUAGES } from '../data/dictionary.js'

export default function LanguageSelect({ onContinue }) {
  const [selected, setSelected] = useState(LANGUAGES[0].code)

  function handleSubmit(e) {
    e.preventDefault()
    onContinue(LANGUAGES.find((l) => l.code === selected))
  }

  return (
    <form className="screen select-screen" onSubmit={handleSubmit}>
      <div className="mark">
        <div className="mark-glyph" aria-hidden="true">é</div>
        <div>
          <h1 className="wordmark">Polyglot</h1>
          <p className="tagline">One word, three tongues.</p>
        </div>
      </div>

      <fieldset className="lang-fieldset">
        <legend className="select-heading">CHOOSE A LANGUAGE</legend>

        <div className="lang-list">
          {LANGUAGES.map((lang) => (
            <div className="lang-option" key={lang.code}>
              <input
                type="radio"
                name="language"
                id={`lang-${lang.code}`}
                value={lang.code}
                checked={selected === lang.code}
                onChange={() => setSelected(lang.code)}
              />
              <label htmlFor={`lang-${lang.code}`}>
                <span className="lang-glyph" aria-hidden="true">{lang.glyph}</span>
                <span className="lang-names">
                  <span className="lang-native">{lang.native}</span>
                  <span className="lang-english">{lang.english}</span>
                </span>
                <span className="radio-dot" />
              </label>
            </div>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="continue-btn">Continue</button>
    </form>
  )
}
