// "use client"

// import { useState, useMemo } from "react"
// import { motion } from "framer-motion"
// import { Menu, X } from "lucide-react"
// import { SidebarNav } from "@/components/sidebar-nav"
// import { SearchBar } from "@/components/search-bar"
// import { TopicDisplay } from "@/components/topic-display"
// import { PunkRecordsGlobe } from "@/components/punk-records-globe"
// import { Footer } from "@/components/footer"
// import { buildHierarchy, knowledgebaseTopics, type Topic, type SearchResult } from "@/lib/knowledgebase"
// import { cn } from "@/lib/utils"

// export function KnowledgeBase() {
//   const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)
//   const [searchResults, setSearchResults] = useState<SearchResult[] | null>(null)
//   const [sidebarOpen, setSidebarOpen] = useState(true)

//   const hierarchy = useMemo(() => buildHierarchy(), [])

//   const displayTopic = useMemo(() => {
//     if (searchResults) return null
//     return selectedTopic
//   }, [selectedTopic, searchResults])

//   const displayResults = searchResults && searchResults.length > 0

//   return (
//     <div className="flex h-screen bg-background text-foreground overflow-hidden">
//       {/* Sidebar */}
//       <motion.div
//         initial={{ x: -300 }}
//         animate={{ x: 0 }}
//         transition={{ duration: 0.3 }}
//         className={cn("hidden md:flex flex-col w-64 border-r border-border bg-sidebar", "transition-all duration-300")}
//       >
//         <div className="border-b border-border p-4 flex justify-between items-center">
//           <div>
//             <h1 className="text-lg font-bold text-foreground cursor-pointer" onClick={() => setSelectedTopic(null)}>Punk Records</h1>
//             <p className="text-xs text-muted-foreground mt-1">Knowledge Base</p>
//           </div>
//         </div>
//         <SidebarNav
//           hierarchy={hierarchy}
//           onSelectTopic={(topic) => {
//             setSelectedTopic(topic)
//             setSearchResults(null)
//           }}
//           selectedTopicId={selectedTopic?.id}
//         />
//       </motion.div>

//       {/* Mobile Sidebar Overlay */}
//       {sidebarOpen && (
//         <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
//       )}

//       <motion.div
//         initial={{ x: -300 }}
//         animate={{ x: sidebarOpen ? 0 : -300 }}
//         transition={{ duration: 0.3 }}
//         style={{ willChange: "transform", transform: "translateZ(0)" }}
//         className={cn(
//           "fixed top-0 left-0 z-[105] h-full w-64 border-r border-border bg-sidebar  md:hidden",
//           "flex flex-col",
//         )}
//       >
//         <div className="border-b border-border p-4 flex items-center justify-between">
//           <div>
//             <h1 className="text-lg font-bold text-foreground" onClick={() => { setSelectedTopic(null); setSidebarOpen(false); }}>Punk Records</h1>
//             <p className="text-xs text-muted-foreground mt-1">Knowledge Base</p>
//           </div>
//           <button onClick={() => setSidebarOpen(false)} className="md:hidden p-1 hover:bg-sidebar-accent rounded">
//             <X className="w-5 h-5" />
//           </button>
//         </div>
//         <SidebarNav
//           hierarchy={hierarchy}
//           onSelectTopic={(topic) => {
//             setSelectedTopic(topic)
//             setSearchResults(null)
//             setSidebarOpen(false)
//           }}
//           selectedTopicId={selectedTopic?.id}
//         />
//       </motion.div>

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Top Bar */}
//         <div className="border-b border-border bg-card p-4 flex items-center gap-4">
//           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-2 hover:bg-secondary rounded">
//             <Menu className="w-5 h-5" />
//           </button>
//           <div className="flex-1 max-w-md">
//             <SearchBar onSearch={setSearchResults} onClear={() => setSearchResults(null)} />
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="flex-1 overflow-y-auto flex flex-col">
//           <div className="flex-1 p-6 md:p-8">
//             {displayResults ? (
//               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
//                 <h2 className="text-2xl font-bold text-foreground mb-6">Search Results ({searchResults.length})</h2>
//                 <div className="grid gap-3">
//                   {searchResults.map((result, idx) => (
//                     <button
//                       key={idx}
//                       onClick={() => {
//                         setSelectedTopic(result.topic)
//                         setSearchResults(null)
//                         if (result.section) {
//                           setTimeout(() => {
//                             const sectionId = result.section!.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
//                             const element = document.getElementById(sectionId)
//                             if (element) {
//                               element.scrollIntoView({ behavior: "smooth" })
//                             }
//                           }, 100)
//                         }
//                       }}
//                       className="text-left p-4 rounded border border-border bg-card hover:bg-secondary hover:border-primary transition-colors"
//                     >
//                       <h3 className="font-semibold text-foreground">
//                         {result.topic.title}
//                         {result.section && <span className="opacity-75"> &gt; {result.section.title}</span>}
//                       </h3>
//                       <p className="text-sm text-muted-foreground mt-1">
//                         {result.section ? result.section.description : result.topic.description}
//                       </p>
//                       <div className="flex gap-2 mt-2">
//                         {result.topic.tags.map((tag) => (
//                           <span key={tag} className="text-xs bg-secondary px-2 py-1 rounded text-muted-foreground">
//                             {tag}
//                           </span>
//                         ))}
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </motion.div>
//             ) : displayTopic ? (
//               <TopicDisplay topic={displayTopic} />
//             ) : (
//               <div className="flex flex-col items-center justify-center min-h-[600px]">
//                 <div className="text-center mb-8">
//                   <h2 className="text-4xl font-black tracking-tighter text-foreground mb-2 uppercase">Punk Records</h2>
//                   <p className="text-muted-foreground max-w-md mx-auto">
//                     Welcome to Punk Record library. Select a node from the records below to access deep knowledge.
//                   </p>
//                 </div>
//                 <PunkRecordsGlobe
//                   topics={knowledgebaseTopics}
//                   onSelectTopic={(topic) => setSelectedTopic(topic)}
//                 />
//               </div>
//             )}
//           </div>

//           <Footer />
//         </div>
//       </div>
//     </div>
//   )
// }


"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { SidebarNav } from "@/components/sidebar-nav"
import { SearchBar } from "@/components/search-bar"
import { TopicDisplay } from "@/components/topic-display"
import { PunkRecordsGlobe } from "@/components/punk-records-globe"
import { Footer } from "@/components/footer"
import {
  buildHierarchy,
  knowledgebaseTopics,
  type Topic,
  type SearchResult,
} from "@/lib/knowledgebase"
import { cn } from "@/lib/utils"

export function KnowledgeBase() {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)
  const [searchResults, setSearchResults] = useState<SearchResult[] | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const hierarchy = useMemo(() => buildHierarchy(), [])

  const displayTopic = useMemo(() => {
    if (searchResults) return null
    return selectedTopic
  }, [selectedTopic, searchResults])

  const displayResults = !!searchResults && searchResults.length > 0

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* ===================== */}
      {/* Desktop Sidebar (STATIC) */}
      {/* ===================== */}
      <div className="hidden md:flex flex-col w-64 border-r border-border bg-sidebar">
        <div className="border-b border-border p-4">
          <h1
            className="text-lg font-bold cursor-pointer"
            onClick={() => setSelectedTopic(null)}
          >
            Punk Records
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Knowledge Base</p>
        </div>

        <SidebarNav
          hierarchy={hierarchy}
          selectedTopicId={selectedTopic?.id}
          onSelectTopic={(topic) => {
            setSelectedTopic(topic)
            setSearchResults(null)
          }}
        />
      </div>

      {/* ===================== */}
      {/* Mobile Sidebar Overlay */}
      {/* ===================== */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              key="mobile-sidebar"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed top-0 left-0 z-50 h-full w-64 bg-sidebar border-r border-border flex flex-col md:hidden"
            >
              <div className="border-b border-border p-4 flex justify-between items-center">
                <div>
                  <h1
                    className="text-lg font-bold cursor-pointer"
                    onClick={() => {
                      setSelectedTopic(null)
                      setSidebarOpen(false)
                    }}
                  >
                    Punk Records
                  </h1>
                  <p className="text-xs text-muted-foreground mt-1">
                    Knowledge Base
                  </p>
                </div>

                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1 rounded hover:bg-secondary"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <SidebarNav
                hierarchy={hierarchy}
                selectedTopicId={selectedTopic?.id}
                onSelectTopic={(topic) => {
                  setSelectedTopic(topic)
                  setSearchResults(null)
                  setSidebarOpen(false)
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ===================== */}
      {/* Main Content */}
      {/* ===================== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="border-b border-border bg-card p-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 rounded hover:bg-secondary"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex-1 max-w-md">
            <SearchBar
              onSearch={setSearchResults}
              onClear={() => setSearchResults(null)}
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 md:p-8">
            {displayResults ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-6">
                  Search Results ({searchResults!.length})
                </h2>

                <div className="grid gap-3">
                  {searchResults!.map((result, idx) => (
                    <button
                      key={idx}
                      className="text-left p-4 rounded border bg-card hover:bg-secondary transition-colors"
                      onClick={() => {
                        setSelectedTopic(result.topic)
                        setSearchResults(null)
                      }}
                    >
                      <h3 className="font-semibold">
                        {result.topic.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {result.section
                          ? result.section.description
                          : result.topic.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : displayTopic ? (
              <TopicDisplay topic={displayTopic} />
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[600px]">
                <h2 className="text-4xl font-black uppercase mb-2">
                  Punk Records
                </h2>
                <p className="text-muted-foreground max-w-md text-center mb-8">
                  Select a node to explore deep knowledge.
                </p>

                <PunkRecordsGlobe
                  topics={knowledgebaseTopics}
                  onSelectTopic={setSelectedTopic}
                />
              </div>
            )}
          </div>

          <Footer />
        </div>
      </div>
    </div>
  )
}
