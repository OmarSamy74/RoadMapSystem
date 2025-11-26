import React, { useState, useEffect, useRef } from 'react';

interface Section {
  id: string;
  title: string;
  level: number;
  element?: HTMLElement;
}

const UserManual: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [sections, setSections] = useState<Section[]>([]);
  const [activeSection, setActiveSection] = useState<string>('');
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fileName = language === 'ar' ? '/USER_MANUAL_AR.md' : '/USER_MANUAL.md';
    setLoading(true);
    fetch(fileName)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.text();
      })
      .then(text => {
        setContent(text);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load user manual:', err);
        setContent(language === 'ar' 
          ? '# دليل المستخدم\n\nغير قادر على تحميل دليل المستخدم.' 
          : '# User Manual\n\nUnable to load the user manual.');
        setLoading(false);
      });
  }, [language]);

  useEffect(() => {
    if (content && contentRef.current) {
      const headings = contentRef.current.querySelectorAll('h1, h2, h3');
      const sectionList: Section[] = [];
      headings.forEach((heading, index) => {
        const id = `section-${index}`;
        heading.id = id;
        sectionList.push({
          id,
          title: heading.textContent || '',
          level: parseInt(heading.tagName.charAt(1))
        });
      });
      setSections(sectionList);
      if (sectionList.length > 0) {
        setActiveSection(sectionList[0].id);
      }
    }
  }, [content]);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const headings = contentRef.current.querySelectorAll('h1, h2, h3');
      let currentSection = '';
      
      headings.forEach((heading) => {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 150) {
          currentSection = heading.id;
        }
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [content]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  const removeEmojis = (text: string): string => {
    const emojiRegex = /[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu;
    return text.replace(emojiRegex, '').trim();
  };

  const renderMarkdown = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let inCodeBlock = false;
    let codeBlockContent: string[] = [];
    let listItems: string[] = [];
    let numberedListItems: string[] = [];
    let inList = false;
    let inNumberedList = false;
    let sectionIndex = 0;

    lines.forEach((line, index) => {
      // Remove emojis from all text
      line = removeEmojis(line);

      // Code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <pre key={index} className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto my-6 font-mono text-sm border-l-4 border-red-600">
              <code>{codeBlockContent.join('\n')}</code>
            </pre>
          );
          codeBlockContent = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        return;
      }

      // Horizontal rules
      if (line.trim() === '---') {
        elements.push(
          <div key={index} className="my-8 border-t-2 border-gray-300"></div>
        );
        return;
      }

      // Headers - clean all markdown syntax
      if (line.startsWith('# ')) {
        if (inList) {
          elements.push(
            <ul key={`list-${index}`} className="list-none mb-6 space-y-2 ml-4">
              {listItems.map((item, i) => {
                const cleanItem = removeEmojis(item.replace(/^[-*]\s*/, '').replace(/\*\*/g, ''));
                return (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="text-red-600 mr-3 mt-1.5 font-bold">•</span>
                    <span>{cleanItem}</span>
                  </li>
                );
              })}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        const id = `section-${sectionIndex++}`;
        let title = removeEmojis(line.replace(/^#+\s*/, ''));
        title = title.replace(/\*\*/g, '').trim();
        elements.push(
          <h1 
            id={id}
            key={index} 
            className="text-4xl font-bold text-gray-900 mt-12 mb-6 pb-4 border-b-2 border-gray-800"
          >
            {title}
          </h1>
        );
        return;
      }

      if (line.startsWith('## ')) {
        if (inList) {
          elements.push(
            <ul key={`list-${index}`} className="list-none mb-6 space-y-2 ml-4">
              {listItems.map((item, i) => {
                const cleanItem = removeEmojis(item.replace(/^[-*]\s*/, '').replace(/\*\*/g, ''));
                return (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="text-red-600 mr-3 mt-1.5 font-bold">•</span>
                    <span>{cleanItem}</span>
                  </li>
                );
              })}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        const id = `section-${sectionIndex++}`;
        let title = removeEmojis(line.replace(/^##+\s*/, ''));
        title = title.replace(/\*\*/g, '').trim();
        elements.push(
          <h2 
            id={id}
            key={index} 
            className="text-3xl font-bold text-gray-800 mt-10 mb-5 border-l-4 border-red-600 pl-4"
          >
            {title}
          </h2>
        );
        return;
      }

      if (line.startsWith('### ')) {
        if (inList) {
          elements.push(
            <ul key={`list-${index}`} className="list-none mb-6 space-y-2 ml-4">
              {listItems.map((item, i) => {
                const cleanItem = removeEmojis(item.replace(/^[-*]\s*/, '').replace(/\*\*/g, ''));
                return (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="text-red-600 mr-3 mt-1.5 font-bold">•</span>
                    <span>{cleanItem}</span>
                  </li>
                );
              })}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        const id = `section-${sectionIndex++}`;
        let title = removeEmojis(line.replace(/^###+\s*/, ''));
        title = title.replace(/\*\*/g, '').trim();
        elements.push(
          <h3 
            id={id}
            key={index} 
            className="text-2xl font-semibold text-gray-800 mt-8 mb-4 bg-gray-50 px-4 py-2 rounded border-r-4 border-red-600"
          >
            {title}
          </h3>
        );
        return;
      }

      if (line.startsWith('#### ')) {
        if (inList) {
          elements.push(
            <ul key={`list-${index}`} className="list-none mb-6 space-y-2 ml-4">
              {listItems.map((item, i) => {
                const cleanItem = removeEmojis(item.replace(/^[-*]\s*/, '').replace(/\*\*/g, ''));
                return (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="text-red-600 mr-3 mt-1.5 font-bold">•</span>
                    <span>{cleanItem}</span>
                  </li>
                );
              })}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        const id = `section-${sectionIndex++}`;
        let title = removeEmojis(line.replace(/^####+\s*/, ''));
        title = title.replace(/\*\*/g, '').trim();
        elements.push(
          <h4 
            id={id}
            key={index} 
            className="text-xl font-semibold text-gray-700 mt-6 mb-3"
          >
            {title}
          </h4>
        );
        return;
      }

      // Numbered lists - clean markdown syntax
      if (line.trim().match(/^\d+\.\s+/)) {
        if (inList) {
          elements.push(
            <ul key={`list-${index}`} className="list-none mb-6 space-y-2 ml-4">
              {listItems.map((item, i) => {
                let cleanItem = removeEmojis(item.replace(/^[-*]\s*/, ''));
                const parts = cleanItem.split(/(\*\*[^*]+\*\*)/g);
                const formattedItem: (string | JSX.Element)[] = [];
                parts.forEach((part, pi) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    formattedItem.push(
                      <strong key={pi} className="font-bold text-gray-900">
                        {part.slice(2, -2)}
                      </strong>
                    );
                  } else if (part.trim() !== '') {
                    formattedItem.push(part);
                  }
                });
                return (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="text-red-600 mr-3 mt-1.5 font-bold">•</span>
                    <span>{formattedItem.length > 0 ? formattedItem : cleanItem}</span>
                  </li>
                );
              })}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        if (!inNumberedList) {
          inNumberedList = true;
        }
        numberedListItems.push(line.trim());
        return;
      }

      // Bullet lists - clean markdown syntax
      if (line.trim().match(/^[-*]\s+/)) {
        if (inNumberedList) {
          elements.push(
            <ol key={`numbered-${index}`} className="list-decimal list-inside mb-6 space-y-2 text-gray-700 ml-6">
              {numberedListItems.map((item, i) => {
                const cleanItem = removeEmojis(item.replace(/^\d+\.\s*/, '').replace(/\*\*/g, ''));
                return (
                  <li key={i} className="mb-2">{cleanItem}</li>
                );
              })}
            </ol>
          );
          numberedListItems = [];
          inNumberedList = false;
        }
        if (!inList) {
          inList = true;
        }
        listItems.push(line.trim());
        return;
      }

      if ((inList || inNumberedList) && line.trim() === '') {
        if (inList && listItems.length > 0) {
          elements.push(
            <ul key={`list-${index}`} className="list-none mb-6 space-y-2 ml-4">
              {listItems.map((item, i) => {
                let cleanItem = removeEmojis(item.replace(/^[-*]\s*/, ''));
                // Process bold text in list items
                const parts = cleanItem.split(/(\*\*[^*]+\*\*)/g);
                const formattedItem: (string | JSX.Element)[] = [];
                parts.forEach((part, pi) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    formattedItem.push(
                      <strong key={pi} className="font-bold text-gray-900">
                        {part.slice(2, -2)}
                      </strong>
                    );
                  } else if (part.trim() !== '') {
                    formattedItem.push(part);
                  }
                });
                return (
                  <li key={i} className="flex items-start text-gray-700">
                    <span className="text-red-600 mr-3 mt-1.5 font-bold">•</span>
                    <span>{formattedItem.length > 0 ? formattedItem : cleanItem}</span>
                  </li>
                );
              })}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        if (inNumberedList && numberedListItems.length > 0) {
          elements.push(
            <ol key={`numbered-${index}`} className="list-decimal list-inside mb-6 space-y-2 text-gray-700 ml-6">
              {numberedListItems.map((item, i) => {
                let cleanItem = removeEmojis(item.replace(/^\d+\.\s*/, ''));
                // Process bold text in numbered list items
                const parts = cleanItem.split(/(\*\*[^*]+\*\*)/g);
                const formattedItem: (string | JSX.Element)[] = [];
                parts.forEach((part, pi) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    formattedItem.push(
                      <strong key={pi} className="font-bold text-gray-900">
                        {part.slice(2, -2)}
                      </strong>
                    );
                  } else if (part.trim() !== '') {
                    formattedItem.push(part);
                  }
                });
                return (
                  <li key={i} className="mb-2">{formattedItem.length > 0 ? formattedItem : cleanItem}</li>
                );
              })}
            </ol>
          );
          numberedListItems = [];
          inNumberedList = false;
        }
        return;
      }

      // Bold text - handle multiple bold sections in one line
      if (line.includes('**')) {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        const formattedLine: (string | JSX.Element)[] = [];
        
        parts.forEach((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            formattedLine.push(
              <strong key={i} className="font-bold text-gray-900">
                {removeEmojis(part.slice(2, -2))}
              </strong>
            );
          } else if (part.trim() !== '') {
            formattedLine.push(removeEmojis(part));
          }
        });

        if (line.trim() !== '') {
          elements.push(
            <p key={index} className="mb-4 text-gray-700 leading-relaxed text-base">
              {formattedLine}
            </p>
          );
        }
        return;
      }

      // Regular paragraphs - ensure no markdown syntax leaks through
      if (line.trim() !== '') {
        let cleanLine = removeEmojis(line);
        // Remove any remaining markdown syntax that might have been missed
        cleanLine = cleanLine.replace(/\*\*/g, '').replace(/^#+\s*/g, '').trim();
        
        if (cleanLine) {
          elements.push(
            <p key={index} className="mb-4 text-gray-700 leading-relaxed text-base">
              {cleanLine}
            </p>
          );
        }
      }
    });

    // Handle remaining list items - clean all markdown
    if (inList && listItems.length > 0) {
      elements.push(
        <ul key="list-final" className="list-none mb-6 space-y-2 ml-4">
          {listItems.map((item, i) => {
            let cleanItem = removeEmojis(item.replace(/^[-*]\s*/, ''));
            // Process bold text in list items
            const parts = cleanItem.split(/(\*\*[^*]+\*\*)/g);
            const formattedItem: (string | JSX.Element)[] = [];
            parts.forEach((part, pi) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                formattedItem.push(
                  <strong key={pi} className="font-bold text-gray-900">
                    {part.slice(2, -2)}
                  </strong>
                );
              } else if (part.trim() !== '') {
                formattedItem.push(part);
              }
            });
            return (
              <li key={i} className="flex items-start text-gray-700">
                <span className="text-red-600 mr-3 mt-1.5 font-bold">•</span>
                <span>{formattedItem.length > 0 ? formattedItem : cleanItem}</span>
              </li>
            );
          })}
        </ul>
      );
    }
    if (inNumberedList && numberedListItems.length > 0) {
      elements.push(
        <ol key="numbered-final" className="list-decimal list-inside mb-6 space-y-2 text-gray-700 ml-6">
          {numberedListItems.map((item, i) => {
            let cleanItem = removeEmojis(item.replace(/^\d+\.\s*/, ''));
            // Process bold text in numbered list items
            const parts = cleanItem.split(/(\*\*[^*]+\*\*)/g);
            const formattedItem: (string | JSX.Element)[] = [];
            parts.forEach((part, pi) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                formattedItem.push(
                  <strong key={pi} className="font-bold text-gray-900">
                    {part.slice(2, -2)}
                  </strong>
                );
              } else if (part.trim() !== '') {
                formattedItem.push(part);
              }
            });
            return (
              <li key={i} className="mb-2">{formattedItem.length > 0 ? formattedItem : cleanItem}</li>
            );
          })}
        </ol>
      );
    }

    return elements;
  };

  if (loading) {
    return (
      <div className="min-h-screen p-4 md:p-8 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading User Manual...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Language Switcher */}
        <div className="mb-6 flex justify-end">
          <div className="bg-white rounded-lg shadow-md p-2 border border-gray-200 inline-flex gap-2">
            <button
              onClick={() => setLanguage('en')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                language === 'en'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                language === 'ar'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              العربية
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 bg-white rounded-lg shadow-lg p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4 pb-3 border-b-2 border-gray-300">
                {language === 'en' ? 'Table of Contents' : 'جدول المحتويات'}
              </h3>
              <nav className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all text-sm ${
                      activeSection === section.id
                        ? 'bg-red-600 text-white shadow-md font-semibold'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-red-600'
                    } ${
                      section.level === 1 ? 'font-bold' : 
                      section.level === 2 ? 'font-semibold ml-2' : 
                      'ml-4 text-xs'
                    }`}
                  >
                    {removeEmojis(section.title)}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div 
              ref={contentRef}
              className="bg-white rounded-lg shadow-lg p-8 md:p-12 border border-gray-200"
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            >
              {/* Official Document Header */}
              <div className="mb-8 pb-6 border-b-2 border-gray-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {language === 'en' ? 'Sam Tagging System' : 'نظام Sam Tagging System'}
                </h1>
                <p className="text-lg text-gray-600">
                  {language === 'en' ? 'Official User Manual' : 'دليل المستخدم الرسمي'}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  {language === 'en' 
                    ? 'Version 1.0.0 | Document Date: 2025' 
                    : 'الإصدار 1.0.0 | تاريخ الوثيقة: 2025'}
                </p>
              </div>

              <div className="prose prose-lg max-w-none">
                {renderMarkdown(content)}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default UserManual;
