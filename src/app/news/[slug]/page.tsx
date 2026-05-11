'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, User, ArrowLeft, Send, Loader2, MessageSquare, CheckCircle } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Navbar from '@/components/public/Navbar'
import Footer from '@/components/public/Footer'

interface Comment {
  id: string
  name: string
  content: string
  createdAt: string
}

interface NewsPost {
  id: string
  title: string
  slug: string
  content: string
  coverImage: string | null
  author: string
  publishedAt: string
  comments: Comment[]
}

export default function NewsArticlePage() {
  const params = useParams()
  const slug = params.slug as string
  const [post, setPost] = useState<NewsPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [commentForm, setCommentForm] = useState({ name: '', email: '', content: '' })
  const [commenting, setCommenting] = useState(false)
  const [commentSuccess, setCommentSuccess] = useState(false)
  const [commentError, setCommentError] = useState('')
  const { ref: contentRef, inView: contentInView } = useInView({ triggerOnce: true, threshold: 0.05 })
  const { ref: commentRef, inView: commentInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    fetch(`/api/news/${slug}`)
      .then(r => r.ok ? r.json() : null)
      .then(setPost)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [slug])

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentForm.name || !commentForm.email || !commentForm.content) {
      setCommentError('All fields are required.')
      return
    }
    setCommenting(true)
    setCommentError('')
    try {
      const res = await fetch(`/api/news/${slug}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(commentForm),
      })
      if (!res.ok) throw new Error()
      setCommentSuccess(true)
      setCommentForm({ name: '', email: '', content: '' })
    } catch {
      setCommentError('Failed to submit comment. Please try again.')
    } finally {
      setCommenting(false)
    }
  }

  if (loading) {
    return (
      <main>
        <Navbar />
        <div className="pt-28 pb-20 bg-cream min-h-screen">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse" />
            <div className="h-12 bg-gray-200 rounded w-3/4 animate-pulse" />
            <div className="h-80 bg-gray-200 rounded-2xl animate-pulse" />
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  if (!post) {
    return (
      <main>
        <Navbar />
        <div className="pt-28 pb-20 bg-cream min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold text-charcoal mb-4">Article Not Found</h1>
            <Link href="/news" className="text-forest font-label font-semibold hover:underline">Back to News</Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const paragraphs = post.content.split('\n\n').filter(Boolean)

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-0 overflow-hidden">
        <div className="relative h-[45vh] min-h-[350px] max-h-[500px]">
          {post.coverImage ? (
            <Image src={post.coverImage} alt={post.title} fill sizes="100vw" className="object-cover" priority />
          ) : (
            <div className="w-full h-full bg-forest" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />
          <div className="relative h-full flex items-end">
            <div className="mx-auto max-w-4xl w-full px-4 sm:px-6 lg:px-8 pb-10">
              <Link href="/news" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-label mb-4 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to News
              </Link>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {post.title}
              </motion.h1>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-4 mt-4 text-white/60 text-sm">
                <span className="flex items-center gap-1.5"><User className="h-4 w-4" />{post.author}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20 bg-cream">
        <div ref={contentRef} className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.article initial={{ opacity: 0, y: 20 }} animate={contentInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              {paragraphs.map((p, i) => {
                if (p.startsWith('- ')) {
                  const items = p.split('\n').filter(l => l.startsWith('- '))
                  return (
                    <ul key={i} className="space-y-2 my-6">
                      {items.map((item, j) => (
                        <li key={j} className="text-graphite leading-relaxed flex gap-2">
                          <span className="text-sage mt-1 shrink-0">&bull;</span>
                          <span>{item.replace(/^- /, '')}</span>
                        </li>
                      ))}
                    </ul>
                  )
                }
                if (p.startsWith('Step ') || p.startsWith('**Step')) {
                  const parts = p.split(' — ')
                  return (
                    <div key={i} className="my-6 rounded-xl bg-mint/30 p-5 border-l-4 border-sage">
                      <p className="font-display font-bold text-forest">{parts[0]}</p>
                      {parts[1] && <p className="text-graphite mt-1">{parts[1]}</p>}
                    </div>
                  )
                }
                return <p key={i} className="text-graphite leading-relaxed mb-4">{p}</p>
              })}
            </div>
          </motion.article>
        </div>
      </section>

      {/* Comments */}
      <section className="py-16 md:py-20 bg-white">
        <div ref={commentRef} className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={commentInView ? { opacity: 1, y: 0 } : {}}>
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-white">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-charcoal">Comments</h2>
                <p className="text-sm text-stone">{post.comments.length} comment{post.comments.length !== 1 ? 's' : ''}</p>
              </div>
            </div>

            {/* Existing comments */}
            {post.comments.length > 0 && (
              <div className="space-y-4 mb-10">
                <AnimatePresence>
                  {post.comments.map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-cream rounded-2xl p-6 border border-gray-100"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-white text-sm font-bold uppercase">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-label font-semibold text-charcoal text-sm">{c.name}</p>
                          <p className="text-xs text-stone">{new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                      </div>
                      <p className="text-graphite text-sm leading-relaxed pl-12">{c.content}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Comment form */}
            <div className="bg-cream rounded-2xl p-8 border border-gray-100">
              <h3 className="font-display text-lg font-bold text-charcoal mb-1">Leave a Comment</h3>
              <p className="text-sm text-stone mb-6">Your comment will appear after approval.</p>

              {commentSuccess ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                  <CheckCircle className="mx-auto h-12 w-12 text-sage mb-3" />
                  <p className="font-label font-semibold text-charcoal">Comment submitted!</p>
                  <p className="text-sm text-stone mt-1">It will appear once approved by our team.</p>
                  <button onClick={() => setCommentSuccess(false)} className="mt-4 text-sm text-forest font-label font-medium hover:underline cursor-pointer">
                    Write another comment
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleComment} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Name *</label>
                      <input value={commentForm.name} onChange={e => setCommentForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" className="w-full rounded-lg border border-pebble bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Email *</label>
                      <input type="email" value={commentForm.email} onChange={e => setCommentForm(p => ({ ...p, email: e.target.value }))} placeholder="you@email.com" className="w-full rounded-lg border border-pebble bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-label font-semibold text-graphite mb-1.5 uppercase tracking-wider">Comment *</label>
                    <textarea rows={4} value={commentForm.content} onChange={e => setCommentForm(p => ({ ...p, content: e.target.value }))} placeholder="Share your thoughts..." className="w-full rounded-lg border border-pebble bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 focus:border-sage transition-all" />
                  </div>
                  {commentError && <p className="text-sm text-red-500 bg-red-50 rounded-lg p-3">{commentError}</p>}
                  <button type="submit" disabled={commenting} className="inline-flex items-center gap-2 rounded-lg bg-forest px-6 py-3 text-sm font-label font-semibold text-white hover:bg-pine disabled:opacity-60 transition-colors cursor-pointer">
                    {commenting ? <><Loader2 className="h-4 w-4 animate-spin" /> Posting...</> : <><Send className="h-4 w-4" /> Post Comment</>}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
