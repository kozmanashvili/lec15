import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { motion, AnimatePresence } from 'motion/react'
import './App.css'

const schema = z.object({
  word: z.string().min(1, 'Whoops, can\'t be empty…'),
})

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [darkMode, setDarkMode] = useState(false)
  const [font, setFont] = useState('sans')
  const [showFontMenu, setShowFontMenu] = useState(false)

  const { register, handleSubmit, formState: { errors }, setValue } = useForm()

  useEffect(() => {
    document.body.className = `font-${font} ${darkMode ? 'dark' : ''}`
  }, [darkMode, font])

  const onSubmit = async (formData) => {
    if (!formData.word || formData.word.trim() === '') {
      return
    }
    
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${formData.word.trim()}`)
      if (!response.ok) throw new Error('No Definitions Found')
      const result = await response.json()
      setData(result[0])
    } catch (err) {
      setError(err.message)
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  const playAudio = (phonetics) => {
    const audioPhonetic = phonetics.find(p => p.audio)
    if (audioPhonetic && audioPhonetic.audio) {
      const audio = new Audio(audioPhonetic.audio)
      audio.play()
    }
  }

  const searchWord = (word) => {
    setValue('word', word)
    onSubmit({ word })
  }

  const getFontLabel = () => {
    switch(font) {
      case 'sans': return 'Sans Serif'
      case 'serif': return 'Serif'
      case 'mono': return 'Mono'
      default: return 'Sans Serif'
    }
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <svg className="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
          <g fill="none" fillRule="evenodd">
            <path fill="currentColor" d="M2 0h28a2 2 0 0 1 2 2v28a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z"/>
            <path stroke="#FFF" strokeLinecap="round" strokeWidth="1.5" d="M7 11h8M7 15h11M7 19h6"/>
          </g>
        </svg>

        <div className="controls">
          <div className="font-selector">
            <button 
              className="font-button"
              onClick={() => setShowFontMenu(!showFontMenu)}
            >
              {getFontLabel()}
              <svg width="14" height="8" viewBox="0 0 14 8" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1l6 6 6-6" stroke="currentColor" strokeWidth="1.5" fill="none" fillRule="evenodd"/>
              </svg>
            </button>
            
            {showFontMenu && (
              <motion.div 
                className="font-dropdown"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <button className="font-option sans" onClick={() => { setFont('sans'); setShowFontMenu(false) }}>
                  Sans Serif
                </button>
                <button className="font-option serif" onClick={() => { setFont('serif'); setShowFontMenu(false) }}>
                  Serif
                </button>
                <button className="font-option mono" onClick={() => { setFont('mono'); setShowFontMenu(false) }}>
                  Mono
                </button>
              </motion.div>
            )}
          </div>

          <div className="divider"></div>

          <div className={`theme-toggle ${darkMode ? 'dark' : ''}`}>
            <div 
              className={`toggle-switch ${darkMode ? 'active' : ''}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <div className="toggle-slider"></div>
            </div>
            <svg className="moon-icon" width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 0c5.523 0 10 4.477 10 10s-4.477 10-10 10S0 15.523 0 10 4.477 0 10 0Zm0 1.395a8.605 8.605 0 1 0 0 17.21 8.605 8.605 0 0 0 0-17.21Z" fill="currentColor" fillRule="nonzero"/>
            </svg>
          </div>
        </div>
      </header>

      
      <section className="search-section">
        <form className="search-form" onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            className={`search-input ${errors.word ? 'error' : ''}`}
            placeholder="Search for any word…"
            {...register('word', { required: 'Whoops, can\'t be empty…' })}
          />
          <button type="submit" className="search-icon" style={{ background: 'none', border: 'none', padding: 0 }}>
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.864 11.32a7.5 7.5 0 1 0-1.545 1.545l4.658 4.658a1.092 1.092 0 0 0 1.545-1.545l-4.658-4.658ZM7.5 13.5a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z" fill="currentColor" fillRule="nonzero"/>
            </svg>
          </button>
        </form>
        {errors.word && <p className="error-message">{errors.word.message}</p>}
      </section>

      
      {loading && (
        <motion.div 
          className="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Loading...
        </motion.div>
      )}

      
      {error && !loading && (
        <motion.div 
          className="error-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="error-emoji">😕</div>
          <h2>{error}</h2>
          <p>
            Sorry pal, we couldn't find definitions for the word you were looking for. 
            You can try the search again at later time or head to the web instead.
          </p>
        </motion.div>
      )}

      
      <AnimatePresence mode="wait">
        {data && !loading && (
          <motion.div
            key={data.word}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            
            <section className="word-section">
              <div className="word-header">
                <div className="word-info">
                  <h1>{data.word}</h1>
                  {data.phonetic && <p className="phonetic">{data.phonetic}</p>}
                </div>
                {data.phonetics && data.phonetics.some(p => p.audio) && (
                  <button 
                    className="play-button"
                    onClick={() => playAudio(data.phonetics)}
                  >
                    <svg className="play-icon" width="21" height="21" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 0v21l21-10.5L0 0z" fill="currentColor" fillRule="evenodd"/>
                    </svg>
                  </button>
                )}
              </div>
            </section>

            
            {data.meanings && data.meanings.map((meaning, index) => (
              <motion.section 
                key={index} 
                className="meaning-section"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="meaning-header">
                  <h2 className="meaning-title">{meaning.partOfSpeech}</h2>
                  <div className="meaning-line"></div>
                </div>

                <p className="meaning-label">Meaning</p>
                <ul className="definition-list">
                  {meaning.definitions.slice(0, 3).map((def, defIndex) => (
                    <li key={defIndex} className="definition-item">
                      {def.definition}
                      {def.example && (
                        <p className="example">"{def.example}"</p>
                      )}
                    </li>
                  ))}
                </ul>

                {meaning.synonyms && meaning.synonyms.length > 0 && (
                  <div className="synonyms">
                    <span className="synonyms-label">Synonyms</span>
                    <div className="synonym-links">
                      {meaning.synonyms.slice(0, 5).map((synonym, synIndex) => (
                        <a 
                          key={synIndex}
                          className="synonym-link"
                          onClick={() => searchWord(synonym)}
                        >
                          {synonym}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.section>
            ))}

            
            {data.sourceUrls && data.sourceUrls.length > 0 && (
              <section className="source-section">
                <div className="source-content">
                  <span className="source-label">Source</span>
                  <a 
                    href={data.sourceUrls[0]} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="source-link"
                  >
                    {data.sourceUrls[0]}
                    <svg className="external-icon" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6.09 3.545H2.456A1.455 1.455 0 0 0 1 5v6.545A1.455 1.455 0 0 0 2.455 13H9a1.455 1.455 0 0 0 1.455-1.455V7.91m-5.091.727 7.272-7.272m0 0H9m3.636 0V4.364" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  </a>
                </div>
              </section>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
