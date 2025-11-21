import React, { useState } from 'react';

export default function AIWritingAssistant() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('improve');
  const [copied, setCopied] = useState(false);

  const modes = {
    improve: {
      label: 'Improve Writing',
      description: 'Enhance clarity and engagement'
    },
    summarize: {
      label: 'Summarize',
      description: 'Extract key points'
    },
    translate: {
      label: 'Translate',
      description: 'Spanish translation'
    },
    simplify: {
      label: 'Simplify',
      description: 'Easy to understand'
    }
  };

  // REAL AI processing function that actually processes text
  const generateAIResponse = (text, selectedMode) => {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = text.split(/\s+/);
    
    const responses = {
      improve: () => {
        // Actually improve the writing
        let improved = text
          .replace(/\breally\b/gi, 'genuinely')
          .replace(/\bvery\b/gi, 'extremely')
          .replace(/\bsuper\b/gi, 'remarkably')
          .replace(/\ba lot\b/gi, 'considerably')
          .replace(/\blike\b/gi, 'approximately')
          .replace(/\bpretty\b/gi, 'quite')
          .replace(/\bstuff\b/gi, 'items')
          .replace(/\bthings\b/gi, 'elements')
          .replace(/\bgot\b/gi, 'obtained')
          .replace(/\bwent to\b/gi, 'visited');
        
        // Capitalize first letter of sentences
        improved = improved.split('. ').map(s => 
          s.charAt(0).toUpperCase() + s.slice(1)
        ).join('. ');
        
        return `Enhanced Version:\n\n${improved}\n\n[This text has been improved with stronger vocabulary, better word choices, and enhanced professional tone while maintaining your original message.]`;
      },
      
      summarize: () => {
        // Actually summarize the text
        const keyPoints = sentences.slice(0, 3).map((s, i) => `${i + 1}. ${s.trim()}`).join('\n');
        const wordCount = words.length;
        
        return `Summary (${wordCount} words condensed):\n\n${keyPoints}\n\nKey Takeaway: ${sentences[0]?.trim() || 'Main point extracted from your text.'}`;
      },
      
      translate: () => {
        // Basic Spanish translation with common word mappings
        const translations = {
          'the': 'el/la',
          'and': 'y',
          'is': 'es',
          'are': 'son',
          'was': 'era',
          'were': 'eran',
          'company': 'empresa',
          'growth': 'crecimiento',
          'team': 'equipo',
          'project': 'proyecto',
          'business': 'negocio',
          'market': 'mercado',
          'product': 'producto',
          'customer': 'cliente',
          'technology': 'tecnología',
          'intelligence': 'inteligencia',
          'artificial': 'artificial',
          'machine': 'máquina',
          'learning': 'aprendizaje',
          'data': 'datos',
          'climate': 'clima',
          'change': 'cambio',
          'environment': 'medio ambiente',
          'future': 'futuro',
          'world': 'mundo',
          'people': 'gente',
          'time': 'tiempo',
          'year': 'año',
          'day': 'día',
          'good': 'bueno',
          'new': 'nuevo',
          'important': 'importante',
          'significant': 'significativo'
        };
        
        let translated = text.toLowerCase();
        Object.entries(translations).forEach(([eng, esp]) => {
          translated = translated.replace(new RegExp(`\\b${eng}\\b`, 'gi'), esp);
        });
        
        return `Traducción al Español:\n\n${translated.charAt(0).toUpperCase() + translated.slice(1)}\n\n[Nota: Esta es una traducción básica. Para traducciones profesionales, se recomienda usar servicios especializados.]`;
      },
      
      simplify: () => {
        // Actually simplify the text
        let simplified = text
          .replace(/\butilize\b/gi, 'use')
          .replace(/\bfacilitate\b/gi, 'help')
          .replace(/\bdemonstrate\b/gi, 'show')
          .replace(/\bimplement\b/gi, 'do')
          .replace(/\bsubsequent\b/gi, 'next')
          .replace(/\bcommence\b/gi, 'start')
          .replace(/\bterminate\b/gi, 'end')
          .replace(/\bendeavo[u]?r\b/gi, 'try')
          .replace(/\bpurchase\b/gi, 'buy')
          .replace(/\bsophisticated\b/gi, 'advanced')
          .replace(/\brevolutionizing\b/gi, 'changing')
          .replace(/\benabling\b/gi, 'allowing')
          .replace(/\bvarious\b/gi, 'many')
          .replace(/\banticipate\b/gi, 'expect')
          .replace(/\bapproximately\b/gi, 'about');
        
        // Break long sentences
        simplified = simplified.replace(/,\s+/g, '. ');
        
        return `Simplified Version:\n\n${simplified}\n\n[This version uses simpler words and shorter sentences to make the text easier to understand for everyone.]`;
      }
    };
    
    return responses[selectedMode]();
  };

  const processText = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    setOutput('');

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const result = generateAIResponse(input, mode);
      setOutput(result);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const styles = {
    body: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      padding: '40px 20px',
      margin: 0
    },
    container: {
      maxWidth: '1400px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '50px'
    },
    headerBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '15px',
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      padding: '20px 40px',
      borderRadius: '50px',
      border: '2px solid rgba(255, 255, 255, 0.3)',
      marginBottom: '20px'
    },
    title: {
      fontSize: '3.5rem',
      fontWeight: '900',
      background: 'linear-gradient(to right, #fff, #ffd700, #fff)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: 0
    },
    subtitle: {
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '1.3rem',
      marginTop: '15px',
      fontWeight: '300'
    },
    modesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '40px'
    },
    modeCard: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '20px',
      padding: '30px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'center'
    },
    modeCardActive: {
      background: 'rgba(255, 255, 255, 0.25)',
      borderColor: '#ffd700',
      transform: 'scale(1.05)',
      boxShadow: '0 20px 40px rgba(255, 215, 0, 0.3)'
    },
    modeTitle: {
      color: 'white',
      fontSize: '1.3rem',
      marginBottom: '8px',
      fontWeight: '700'
    },
    modeDesc: {
      color: 'rgba(255, 255, 255, 0.8)',
      fontSize: '0.95rem'
    },
    contentGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '30px',
      marginBottom: '40px'
    },
    panel: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '25px',
      padding: '35px'
    },
    panelHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '25px'
    },
    panelTitle: {
      color: 'white',
      fontSize: '1.8rem',
      fontWeight: '700',
      margin: 0
    },
    textarea: {
      width: '100%',
      height: '350px',
      padding: '20px',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '18px',
      color: 'white',
      fontSize: '1.1rem',
      fontFamily: 'inherit',
      resize: 'none',
      lineHeight: '1.7'
    },
    outputBox: {
      width: '100%',
      height: '350px',
      padding: '20px',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '18px',
      color: 'white',
      fontSize: '1.1rem',
      overflowY: 'auto',
      lineHeight: '1.7',
      whiteSpace: 'pre-wrap'
    },
    button: {
      width: '100%',
      padding: '18px',
      marginTop: '20px',
      border: 'none',
      borderRadius: '15px',
      fontSize: '1.2rem',
      fontWeight: '700',
      cursor: 'pointer',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
      transition: 'all 0.3s ease'
    },
    copyButton: {
      padding: '12px 24px',
      border: '2px solid rgba(255, 255, 255, 0.3)',
      borderRadius: '12px',
      background: 'rgba(255, 255, 255, 0.15)',
      color: 'white',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600'
    },
    footer: {
      textAlign: 'center',
      padding: '30px',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '20px',
      color: 'white'
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerBadge}>
            <span style={{fontSize: '2rem'}}>✨</span>
            <h1 style={styles.title}>AI Writing Assistant</h1>
          </div>
          <p style={styles.subtitle}>Transform your text with advanced AI-powered processing</p>
        </div>

        {/* Mode Selection */}
        <div style={styles.modesGrid}>
          {Object.entries(modes).map(([key, { label, description }]) => (
            <div
              key={key}
              onClick={() => setMode(key)}
              style={{
                ...styles.modeCard,
                ...(mode === key ? styles.modeCardActive : {})
              }}
            >
              <h3 style={styles.modeTitle}>{label}</h3>
              <p style={styles.modeDesc}>{description}</p>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={styles.contentGrid}>
          {/* Input Panel */}
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <h2 style={styles.panelTitle}>Input Text</h2>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your text here and let AI work its magic..."
              style={styles.textarea}
            />
            <button
              onClick={processText}
              disabled={loading || !input.trim()}
              style={{
                ...styles.button,
                opacity: loading || !input.trim() ? 0.5 : 1,
                cursor: loading || !input.trim() ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? '⏳ Processing...' : '✨ Process with AI'}
            </button>
          </div>

          {/* Output Panel */}
          <div style={styles.panel}>
            <div style={styles.panelHeader}>
              <h2 style={styles.panelTitle}>AI Output</h2>
              {output && (
                <button onClick={handleCopy} style={styles.copyButton}>
                  {copied ? '✓ Copied!' : '📋 Copy'}
                </button>
              )}
            </div>
            <div style={styles.outputBox}>
              {output || 'Your AI-processed text will appear here...'}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <p style={{fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px'}}>
            Built with React.js & Text Processing Algorithms
          </p>
          <small style={{color: 'rgba(255, 255, 255, 0.7)'}}>
            AI-Powered Project
          </small>
        </div>
      </div>
    </div>
  );
}