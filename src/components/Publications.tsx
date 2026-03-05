'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Feather, ExternalLink, BookOpen, X, ScrollText, Loader2 } from 'lucide-react'

type PubSource = 'SunStar Superbalita' | 'KABISDAK' | 'Literary Yard'
type PubType = 'BALAK' | 'SUGILANON' | 'POEM'

type Publication = {
  id: number
  file: string
  type: PubType
  title: string
  date: string
  source: PubSource
  link: string | null
  excerpt: string
  hasContent?: boolean  // false = no full text stored, omit Read button
}

const publications: Publication[] = [
  // ── 2021 ────────────────────────────────────────────────────────────────────
  { id: 23, file: 'kabisdak-1', type: 'BALAK',     title: 'Pagkahanaw, Pagkabanhaw',                                 date: 'Jan 13, 2021', source: 'KABISDAK',            link: 'https://balaybalakasoy.blogspot.com/search/label/Jessabele%20Bentazal?m=0',                                                                         excerpt: 'Susama ra ang padulngan / Sa langgam ug tawo nga naniba sa susamang kahoy...' },
  { id: 24, file: 'kabisdak-2', type: 'BALAK',     title: 'Akong pamalihog sa atong panagkita',                      date: 'Feb 2, 2021',  source: 'KABISDAK',            link: 'https://balaybalakasoy.blogspot.com/search/label/Jessabele%20Bentazal?m=0',                                                                         excerpt: "Utang buot sa imong pag-abot unya, / Ayaw'g pasalipod sa mga hinalad / nga rosas diha sa akong lamesa." },
  { id: 1,  file: 'sunstar-1',  type: 'BALAK',     title: 'Wala nay Pagkabanhaw',                                    date: 'Feb 24, 2021', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/superbalita-cebu/kalingawan/balak-wala-nay-pagkabanhaw',                                                                  excerpt: 'Tuktoka kining dughan / Kon buot mo akong hangyuon / Sudla kining ganghaan / Sa pagbating gilumotan.' },
  { id: 25, file: 'kabisdak-3', type: 'BALAK',     title: 'Ang Baba',                                                date: 'Feb 26, 2021', source: 'KABISDAK',            link: 'https://balaybalakasoy.blogspot.com/search/label/Jessabele%20Bentazal?m=0',                                                                         excerpt: 'Langob, puy-anan sa bitin. Diin mobugwak ang hilo sa kasilag...' },
  { id: 26, file: 'kabisdak-4', type: 'BALAK',     title: 'Sa lalaking gaguyod og kabaw',                            date: 'Mar 29, 2021', source: 'KABISDAK',            link: 'https://balaybalakasoy.blogspot.com/search/label/Jessabele%20Bentazal?m=0',                                                                         excerpt: 'Mitudling diha sa imong mga palad / ang agi sa imong daro. / Ay, pasagdi lang / kon molugnot ang imong kabaw!' },
  { id: 2,  file: 'sunstar-2',  type: 'BALAK',     title: 'Alang kaninyo kansang paghinanok gidalikyat sa urom',     date: 'Apr 8, 2021',  source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/article/1893054',                                                                                                        excerpt: 'Hibaw-i nga sa matag paghikatulog, / Wala kitay kasiguradohan kon magdamgo ba ta og nindot / O mas mopatim-aw ang makalilisang nga daman...' },
  { id: 27, file: 'kabisdak-5', type: 'BALAK',     title: 'Latagaw',                                                 date: 'Apr 27, 2021', source: 'KABISDAK',            link: 'https://balaybalakasoy.blogspot.com/search/label/Jessabele%20Bentazal?m=0',                                                                         excerpt: 'Dahon nga naglutaw sa katin-aw. / Panganod nga nagsambol sa wanang. / Amorseko sa tul-id nga sidsid.' },
  { id: 3,  file: 'sunstar-3',  type: 'SUGILANON', title: 'Si Kokoy ug ang Sibuyas',                                 date: 'May 20, 2021', source: 'SunStar Superbalita', link: 'https://www.pressreader.com/philippines/superbalita-cebu/20210520/281736977350063', hasContent: false,                                                 excerpt: 'A short story published in SunStar Superbalita Cebu.' },
  { id: 4,  file: 'sunstar-4',  type: 'BALAK',     title: 'Sa Bukid sa Boljoon',                                     date: 'May 26, 2021', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/article/1895810',                                                                                                        excerpt: 'Ang suga nga nag-inusarang nagdan-ag / sa ilaha kang Joseng Felisa / midaghan, / Mikatag sa kabungtoran...' },
  { id: 5,  file: 'sunstar-5',  type: 'BALAK',     title: 'Giunsa nako pagpadayon human sa imong pagbiya',           date: 'Jun 2, 2021',  source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/article/1896510',                                                                                                        excerpt: 'Ang imong pagbiya sama lamang / sa pagkaibot sa tunok nga mitaroy / sa akong dughan apan nagbilin / og kahapdos hangtod karon...' },
  { id: 6,  file: 'sunstar-6',  type: 'BALAK',     title: 'Ang Pagbati Ko Kanimo',                                   date: 'Jun 23, 2021', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/article/1898643',                                                                                                        excerpt: 'Ikaw kanako / Bulan sa nagkadaiyang aspeto / Nga gusto kong maangkon / Apan lisod kab-uton...' },
  { id: 7,  file: 'sunstar-7',  type: 'SUGILANON', title: 'Kadtong higayon nga didto ko sa paraiso',                 date: 'Jul 10, 2021', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/article/1900056',                                                                                                        excerpt: 'Gipukaw ako sa madanihong alimyon nga misakdap sa akong pagkahinanok. Nasingo ko ang kahumot sa palibot...' },
  { id: 8,  file: 'sunstar-8',  type: 'BALAK',     title: 'Inig kanaas sa mga dahon',                                date: 'Aug 16, 2021', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/article/1907404',                                                                                                        excerpt: 'Gibitad ko sa mga gangis paingon sa punoan sa dakong Mahogany... Apan mga migo, hain man mo?' },
  { id: 28, file: 'kabisdak-6', type: 'BALAK',     title: 'Sa pagkahisalaag',                                        date: 'Aug 28, 2021', source: 'KABISDAK',            link: 'https://balaybalakasoy.blogspot.com/search/label/Jessabele%20Bentazal?m=0',                                                                         excerpt: 'Nagdilaab unta ang sulo nga akong gihuptan / Apan gitultol lang gihapon ko sa kangitngit...' },
  { id: 9,  file: 'sunstar-9',  type: 'BALAK',     title: 'Kon mobisita nako ang kagabhion',                         date: 'Oct 21, 2021', source: 'SunStar Superbalita', link: 'https://www.pressreader.com/philippines/superbalita-cebu/20211021/281724092748791',                                                             excerpt: 'Inig-abot niya, / Dili ko dayon manumbaling. / Hinungdan nga kuhiton niya / Ang akong hinayhay nga kalipay...' },
  { id: 10, file: 'sunstar-10', type: 'SUGILANON', title: 'Ang Gasa nga Kamatuoran',                                 date: 'Dec 19, 2021', source: 'SunStar Superbalita', link: 'https://www.pressreader.com/philippines/superbalita-cebu/20211219/281569474044750', hasContent: false,                                                 excerpt: 'A short story published in SunStar Superbalita Cebu.' },
  // ── 2022 ────────────────────────────────────────────────────────────────────
  { id: 30, file: 'literary-1', type: 'POEM',      title: 'Creation',                                                date: 'Feb 10, 2022', source: 'Literary Yard',       link: 'https://literaryyard.com/2022/02/10/footprints-on-water',                                                                                          excerpt: 'Covering is darkness, / Then here comes the greatest artist. / Well done, the ambience has transformed...' },
  { id: 31, file: 'literary-2', type: 'POEM',      title: 'A Sacrifice',                                             date: 'Feb 10, 2022', source: 'Literary Yard',       link: 'https://literaryyard.com/2022/02/10/footprints-on-water',                                                                                          excerpt: 'Punished but innocent, / Nailed without a sin, / Alone, he welcomes death / To give life to my soul.' },
  { id: 32, file: 'literary-3', type: 'POEM',      title: 'The Voice In the Light',                                  date: 'Feb 10, 2022', source: 'Literary Yard',       link: 'https://literaryyard.com/2022/02/10/footprints-on-water',                                                                                          excerpt: 'Everything was hooked and weird / Until a bright light shines upon his cage. / A voice laments / And he vows to be wiser...' },
  { id: 33, file: 'literary-4', type: 'POEM',      title: 'A New World',                                             date: 'Feb 10, 2022', source: 'Literary Yard',       link: 'https://literaryyard.com/2022/02/10/footprints-on-water',                                                                                          excerpt: 'If I can build a new world / I will build a smaller one / No longer on the shaking ground...' },
  { id: 34, file: 'literary-5', type: 'POEM',      title: 'Live like a tree',                                        date: 'Feb 10, 2022', source: 'Literary Yard',       link: 'https://literaryyard.com/2022/02/10/footprints-on-water',                                                                                          excerpt: 'Live like a tree / That has the courage to hold its roots / So you will not be pulled out...' },
  { id: 11, file: 'sunstar-11', type: 'BALAK',     title: 'Ang Terminal usa ka Panimalay',                           date: 'Feb 10, 2022', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/superbalita-cebu/kalingawan/balak-ang-terminal-usa-ka-panimalay',                                                    excerpt: 'Ang terminal usa ka panimalay / Nga andam kanunayng mohangop sa katawhan / Kinsa nag-iyahay lag pas-an og bantal...' },
  { id: 29, file: 'kabisdak-7', type: 'BALAK',     title: 'Daklit nga pahulay sa kusgan nga gikapuyan',              date: 'Mar 5, 2022',  source: 'KABISDAK',            link: 'https://balaybalakasoy.blogspot.com/search/label/Jessabele%20Bentazal?m=0',                                                                         excerpt: 'Madutlan baya gihapon ang lig-on. / Tan-awa ra nang puthaw, napahak gyod sa taya...' },
  { id: 15, file: 'sunstar-15', type: 'BALAK',     title: 'Paglaom (Alang kang Jeziel)',                             date: 'Mar 9, 2022',  source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/superbalita-cebu/kalingawan/balak-paglaom-alang-kang-jeziel',                                                     excerpt: 'Gihangop mo lagi, Inday ang mingaw nga kagabhion. / Apan timan-i nga bangon baya dayon inig bagting sa takna...' },
  { id: 12, file: 'sunstar-12', type: 'BALAK',     title: 'Pagpakabuhi sama sa kahoy',                               date: 'Mar 23, 2022', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/article/1924443/superbalita-cebu/kalingawan/balak-pagpakabuhi-sama-sa-kahoy',                                       excerpt: 'Pagpakabuhi sama sa kahoy / Kinsa may katakos sa pagpanalingsing human mabanggi...' },
  { id: 13, file: 'sunstar-13', type: 'SUGILANON', title: 'Ang Hukom ni Jonas',                                      date: 'Jun 29, 2022', source: 'SunStar Superbalita', link: null,                                                                                                                                                  excerpt: '"Nak, ugma na ka mogikan, ha! Ayawg kalimti ang akong tugon," matod ni Noy Pablo, amahan ni Jonas...' },
  // ── 2023 ────────────────────────────────────────────────────────────────────
  { id: 14, file: 'sunstar-14', type: 'BALAK',     title: 'Esnatser sa Colon',                                       date: 'Oct 25, 2023', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/amp/story/superbalita-cebu/balak-esnatser-sa-colon',                                                                  excerpt: 'Naglagot kong nagtan-aw sa mga jeep / Walay preno-preno gikan sa Capitol / Misagirit lahos sa Carbon...' },
  // ── 2024 ────────────────────────────────────────────────────────────────────
  { id: 16, file: 'sunstar-16', type: 'BALAK',     title: 'Sa Binuhat nga Gihigugma Ko Pag-ayo',                    date: 'Aug 7, 2024',  source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/amp/story/superbalita-cebu/balak-sa-binuhat-nga-gihigugma-ko-pag-ayo',                                             excerpt: 'Migilaw sa imong mga mata ang kahago / Apan kon matambalan man kana og usa ka gakos / Ihalad ko kanimo ang gakos nga dili matapos...' },
  { id: 17, file: 'sunstar-17', type: 'BALAK',     title: 'Amibala',                                                 date: 'Oct 30, 2024', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/amp/story/superbalita-cebu/balak-amibala',                                                                             excerpt: 'Nahuman ko nag bahig ang mga sulat / Gikan sa tinipigan kong mga pulong / Nahipos ko na ang mga litrato...' },
  { id: 18, file: 'sunstar-18', type: 'BALAK',     title: 'Ang Bulan ug Ako sa Kagabhiong Mamingaw',                 date: 'Dec 18, 2024', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/amp/story/superbalita-cebu/balak-ang-bulan-ug-ako-sa-kagabhiong-mamingaw',                                          excerpt: 'Inig butang nako sa akong mga mata / Tutok sa imong hulagway / Makita ko dayon ang mga pangandoy...' },
  // ── 2025 ────────────────────────────────────────────────────────────────────
  { id: 19, file: 'sunstar-19', type: 'BALAK',     title: 'Unsaon Paglingkawas Kanimo',                              date: 'Feb 12, 2025', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/amp/story/superbalita-cebu/balak-unsaon-paglingkawas-kanimo',                                                       excerpt: 'Daghang pulong ang buot isaysay kanimo / Kining kasingkasing nga ulipon / Apan ang di nako hisabtan kon ngano...' },
  { id: 20, file: 'sunstar-20', type: 'BALAK',     title: 'Kon Mangutana Ka sa Akong Gibati',                        date: 'Feb 26, 2025', source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/amp/story/superbalita-cebu/balak-kon-mangutana-ka-sa-akong-gibati',                                               excerpt: 'Kon pakan-on ka og pagkaon apan / Supak sa imong dila ang lasa niini / Dili gyod kini nimo kuhilon...' },
  { id: 21, file: 'sunstar-21', type: 'BALAK',     title: 'Walay Laing Nanag-iya Ning Akong Pagpaabot',              date: 'Jul 9, 2025',  source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/superbalita-cebu/balak-walay-laing-nanag-iya-ning-akong-pagpaabot',                                               excerpt: 'Matag huyop sa hangin sa akong buhok / Nasinati ko ang kainit sa imong hapuhap...' },
  { id: 22, file: 'sunstar-22', type: 'SUGILANON', title: 'Sardinas',                                                date: '2025',         source: 'SunStar Superbalita', link: 'https://www.sunstar.com.ph/amp/story/superbalita-cebu/sugilanon-sardinas',                                                                       excerpt: 'Usa ka bundak sa kinaiyahan ang mibitad sa akong mga tiil paingon sa Santo Rosario...' },
]

type ContentData = {
  title: string
  subtitle?: string
  epigraph?: string
  content: string
}

const sources = ['All', 'SunStar Superbalita', 'KABISDAK', 'Literary Yard'] as const

const typeColors: Record<PubType, string> = {
  BALAK:     'bg-green-100 text-green-800 border-green-200',
  SUGILANON: 'bg-earth-100 text-earth-800 border-earth-200',
  POEM:      'bg-green-800 text-white border-green-900',
}

const typeLabels: Record<PubType, string> = {
  BALAK:     '📜 Balak',
  SUGILANON: '📖 Sugilanon',
  POEM:      '✒️ Poem',
}

const sourceAccent: Record<PubSource, string> = {
  'SunStar Superbalita': 'text-green-700',
  'KABISDAK':            'text-earth-700',
  'Literary Yard':       'text-green-800',
}

// ─── Modal ──────────────────────────────────────────────────────────────────
function ReadModal({ pub, onClose }: { pub: Publication; onClose: () => void }) {
  const [data, setData] = useState<ContentData | null>(null)
  const [loading, setLoading] = useState(true)

  // Fetch JSON on first render
  useState(() => {
    fetch(`/publications/${pub.file}.json`)
      .then(r => r.json())
      .then((d: ContentData) => { setData(d); setLoading(false) })
      .catch(() => { setData({ title: pub.title, content: '(Content could not be loaded.)' }); setLoading(false) })
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        className="relative bg-earth-50 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="bg-gradient-to-r from-green-800 to-earth-800 px-8 py-6 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full mb-3 inline-block bg-white/20 text-white`}>
                {typeLabels[pub.type]} · {pub.source}
              </span>
              <h2 className="text-xl font-black font-display uppercase tracking-tight text-white leading-tight">
                {pub.title}
              </h2>
              <p className="text-green-200 text-sm mt-1">{pub.date}</p>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal body */}
        <div className="overflow-y-auto flex-1 px-8 py-7">
          {loading ? (
            <div className="flex items-center justify-center h-32 text-earth-500">
              <Loader2 size={28} className="animate-spin" />
            </div>
          ) : data ? (
            <div className="space-y-4">
              {data.epigraph && (
                <blockquote className="border-l-4 border-green-300 pl-4 italic text-earth-600 text-sm leading-relaxed whitespace-pre-line">
                  {data.epigraph}
                </blockquote>
              )}
              {data.subtitle && (
                <p className="text-green-700 text-sm font-semibold italic whitespace-pre-line">{data.subtitle}</p>
              )}
              <div className="text-foreground leading-loose whitespace-pre-line font-serif text-base">
                {data.content}
              </div>
            </div>
          ) : null}
        </div>

        {/* Modal footer */}
        <div className="border-t border-earth-200 px-8 py-4 bg-earth-50 shrink-0 flex items-center justify-between gap-4">
          <p className="text-xs text-earth-500 italic">Jessabele G. Bentazal</p>
          {pub.link && (
            <a
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-green-800 hover:text-green-600 transition-colors"
            >
              View online <ExternalLink size={13} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function Publications() {
  const [activeSource, setActiveSource] = useState<typeof sources[number]>('All')
  const [modalPub, setModalPub] = useState<Publication | null>(null)

  const filtered = activeSource === 'All'
    ? publications
    : publications.filter(p => p.source === activeSource)

  return (
    <section id="publications" className="py-24 bg-gradient-to-b from-earth-50 via-earth-100/50 to-earth-50">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-green-100 text-green-800 rounded-xl mb-6 ring-1 ring-green-200">
            <Feather size={28} />
          </div>
          <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter uppercase text-foreground mb-4">
            Published <span className="text-green-700">Works</span>
          </h2>
          <p className="text-earth-700 max-w-2xl mx-auto text-lg">
            Poems and short stories in Bisaya and English — published across literary platforms from 2021 to the present.
          </p>
        </div>

        {/* Source Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {sources.map(source => {
            const count = source === 'All' ? publications.length : publications.filter(p => p.source === source).length
            return (
              <button
                key={source}
                onClick={() => setActiveSource(source)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  activeSource === source
                    ? 'bg-green-800 text-white border-green-800 shadow-lg shadow-green-800/20'
                    : 'bg-white text-earth-700 border-earth-200 hover:border-green-500 hover:text-green-700'
                }`}
              >
                {source}
                <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${activeSource === source ? 'bg-white/20' : 'bg-earth-100'}`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map(pub => (
              <motion.div
                key={pub.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group bg-white rounded-2xl border border-earth-200 shadow-sm hover:shadow-lg hover:border-green-300 transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="h-1 bg-gradient-to-r from-green-700 to-earth-500 opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="p-6 flex flex-col flex-1">
                  {/* Badge row */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${typeColors[pub.type]}`}>
                      {typeLabels[pub.type]}
                    </span>
                    <span className="text-xs text-earth-500 font-medium">{pub.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-black font-display text-lg tracking-tight text-foreground uppercase leading-tight mb-2 group-hover:text-green-800 transition-colors">
                    {pub.title}
                  </h3>

                  {/* Source */}
                  <p className={`text-xs font-bold mb-3 uppercase tracking-wider flex items-center gap-1.5 ${sourceAccent[pub.source]}`}>
                    <ScrollText size={12} />
                    {pub.source}
                  </p>

                  {/* Excerpt */}
                  <p className="text-gray-500 text-sm leading-relaxed italic flex-1 line-clamp-3">
                    &ldquo;{pub.excerpt}&rdquo;
                  </p>

                  {/* Action buttons */}
                  <div className="mt-5 flex items-center gap-3 flex-wrap">
                    {pub.hasContent !== false && (
                      <button
                        onClick={() => setModalPub(pub)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-white bg-green-800 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors"
                      >
                        <BookOpen size={14} />
                        Read
                      </button>
                    )}
                    {pub.link && (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-green-800 hover:text-green-600 transition-colors border border-green-200 hover:border-green-400 px-4 py-2 rounded-lg"
                      >
                        <ExternalLink size={14} />
                        View Online
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Summary */}
        <div className="text-center mt-12">
          <p className="text-earth-500 text-sm font-medium">
            <span className="font-bold text-green-800">{publications.length}</span> published works listed · additional works exist
          </p>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalPub && <ReadModal pub={modalPub} onClose={() => setModalPub(null)} />}
      </AnimatePresence>
    </section>
  )
}
