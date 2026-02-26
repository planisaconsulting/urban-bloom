'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

type Client = {
  id: string
  name: string
  surname?: string | null
  phone: string | null
  email: string | null
  avatar_path?: string | null
}

type ArtworkJob = {
  id: string
  job_number: string | null
  client_id: string
  title: string
  description: string | null
  status: string
  received_date: string | null
  due_date: string | null
  collection_date: string | null
  internal_notes: string | null
  clients?: Client | null
}

type ArtworkJobImage = {
  id: string
  job_id: string
  type: 'before' | 'after' | 'in_progress'
  storage_path: string
  caption: string | null
  order_index: number | null
  url: string
}

type ArtworkJobEvent = {
  id: string
  job_id: string
  event_type: string
  old_status: string | null
  new_status: string | null
  message_template: string | null
  whatsapp_number: string | null
  was_sent: boolean | null
  meta: any
  created_at: string
}

const ITEM_STATUSES = [
  'received',
  'ready',
  'firing_1',
  'dipped_and_drying',
  'firing_2',
  'qc',
  'success',
  'failure',
  'ready_for_collection',
  'collected',
] as const

const CLIENT_AVATAR_BUCKET = 'client-avatars'

const PROGRESS_STEPS: { value: (typeof ITEM_STATUSES)[number]; label: string }[] = [
  { value: 'received', label: 'RECEIVED' },
  { value: 'ready', label: 'READY' },
  { value: 'firing_1', label: 'FIRING 1' },
  { value: 'dipped_and_drying', label: 'DIPPED & DRYING' },
  { value: 'firing_2', label: 'FIRING 2' },
  { value: 'qc', label: 'QC' },
  { value: 'success', label: 'SUCCESS' },
  { value: 'failure', label: 'FAILURE' },
  { value: 'ready_for_collection', label: 'READY FOR COLLECTION' },
  { value: 'collected', label: 'COLLECTED' },
]

function getStatusBadgeClasses(
  status: (typeof ITEM_STATUSES)[number] | string,
  active: boolean,
): string {
  if (status === 'failure') {
    return active
      ? 'border-red-300 bg-red-100 text-red-800'
      : 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
  }
  if (status === 'ready_for_collection') {
    return active
      ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
  }
  if (status === 'collected') {
    return active
      ? 'border-blue-600 bg-blue-600 text-white'
      : 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100'
  }

  return active
    ? 'border-sky-300 bg-sky-100 text-sky-800'
    : 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100'
}

function etaFromReceived(receivedDate: string | null, days = 42): string | null {
  if (!receivedDate) return null
  const d = new Date(receivedDate + 'T12:00:00')
  if (isNaN(d.getTime())) return null
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export default function ArtworkJobDetailPage() {
  const supabase = createClient()
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const jobId = params.id

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [job, setJob] = useState<ArtworkJob | null>(null)
  const [images, setImages] = useState<ArtworkJobImage[]>([])
  const [events, setEvents] = useState<ArtworkJobEvent[]>([])

  const [feedbackRating, setFeedbackRating] = useState<string>('')
  const [feedbackComment, setFeedbackComment] = useState<string>('')
  const [savingFeedback, setSavingFeedback] = useState(false)
  const [markingCollected, setMarkingCollected] = useState(false)
  const [editingJob, setEditingJob] = useState(false)
  const [savingJobDetails, setSavingJobDetails] = useState(false)
  const [deletingJob, setDeletingJob] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editReceivedDate, setEditReceivedDate] = useState('')
  const [editStatus, setEditStatus] = useState<string>('received')
  const [editingImages, setEditingImages] = useState(false)
  const [savingImages, setSavingImages] = useState(false)
  const [beforeToRemove, setBeforeToRemove] = useState<string[]>([])
  const [afterToRemove, setAfterToRemove] = useState<string[]>([])
  const [newBeforeFiles, setNewBeforeFiles] = useState<FileList | null>(null)
  const [newAfterFiles, setNewAfterFiles] = useState<FileList | null>(null)
  const [whatsAppMessage, setWhatsAppMessage] = useState('')
  const [notesValue, setNotesValue] = useState('')
  const [savingNotes, setSavingNotes] = useState(false)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.replace('/admin/login')
        return
      }

      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profileError || profile?.role !== 'admin') {
        router.replace('/admin/login')
        return
      }

      const [jobRes, imagesRes, eventsRes] = await Promise.all([
        supabase
          .from('artwork_jobs')
          .select('*, clients (*)')
          .eq('id', jobId)
          .single(),
        supabase
          .from('artwork_job_images')
          .select('*')
          .eq('job_id', jobId)
          .order('type', { ascending: true })
          .order('order_index', { ascending: true, nullsFirst: true }),
        supabase
          .from('artwork_job_events')
          .select('*')
          .eq('job_id', jobId)
          .order('created_at', { ascending: true }),
      ])

      if (jobRes.error) {
        setError(jobRes.error.message)
        setLoading(false)
        return
      }

      setJob(jobRes.data as unknown as ArtworkJob)

      if (!imagesRes.error && imagesRes.data) {
        const bucket = 'artwork-images'
        const withUrls: ArtworkJobImage[] = (imagesRes.data as any[]).map((img) => {
          const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(img.storage_path)
          return {
            ...img,
            url: publicData?.publicUrl || '',
          }
        })
        setImages(withUrls)
      }

      if (!eventsRes.error && eventsRes.data) {
        setEvents(eventsRes.data as unknown as ArtworkJobEvent[])
      }

      setLoading(false)
    }

    if (jobId) {
      load()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId])

  useEffect(() => {
    if (job) {
      setEditTitle(job.title || '')
      setEditDescription(job.description || '')
      setEditReceivedDate(job.received_date || '')
      setEditStatus(job.status)
      setNotesValue(job.internal_notes || '')
      setWhatsAppMessage(buildDefaultWhatsappMessage(job))
    }
  }, [job])

  const getClientAvatarUrl = (path: string | null | undefined): string | null => {
    if (!path) return null
    const { data } = supabase.storage.from(CLIENT_AVATAR_BUCKET).getPublicUrl(path)
    return data?.publicUrl || null
  }

  const buildDefaultWhatsappMessage = (currentJob: ArtworkJob): string => {
    const clientName = currentJob.clients?.name || 'there'
    const itemName = currentJob.title || 'item'

    const formatDate = (isoDate: string | null): string | null => {
      if (!isoDate) return null
      const d = new Date(isoDate + 'T12:00:00')
      if (isNaN(d.getTime())) return null
      return d.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
      })
    }

    const receivedDateText = formatDate(currentJob.received_date) || 'the day you visited us'
    const etaRaw = etaFromReceived(currentJob.received_date)
    const etaText = etaRaw ? formatDate(etaRaw) : 'TBC'
    const collectionDateText = formatDate(currentJob.collection_date)

    const status = currentJob.status

    type TemplateKey =
      | 'RECEIVED'
      | 'READY'
      | 'FIRING_1'
      | 'DIPPED_DRYING'
      | 'FIRING_2'
      | 'QC'
      | 'SUCCESS'
      | 'FAILURE'
      | 'READY_FOR_COLLECTION'
      | 'COLLECTED'

    let key: TemplateKey

    if (collectionDateText || status === 'collected') {
      key = 'COLLECTED'
    } else if (status === 'finished' || status === 'ready_for_collection') {
      key = 'READY_FOR_COLLECTION'
    } else if (status === 'second_bake' || status === 'firing_2') {
      key = 'FIRING_2'
    } else if (status === 'first_bake' || status === 'firing_1') {
      key = 'FIRING_1'
    } else if (status === 'on_way_to_oven' || status === 'dipped_and_drying') {
      key = 'DIPPED_DRYING'
    } else if (status === 'prepping_for_finish' || status === 'ready') {
      key = 'READY'
    } else if (status === 'qc') {
      key = 'QC'
    } else if (status === 'success') {
      key = 'SUCCESS'
    } else if (status === 'failure') {
      key = 'FAILURE'
    } else {
      // painted / received / any other fallback
      key = 'RECEIVED'
    }

    switch (key) {
      case 'RECEIVED':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: RECEIVED* \n` +
          `Your item has been received at our firing facility. \n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection. \n\n` +
          `Currently your ETA is ${etaText}.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'READY':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: READY FOR FIRING* \n` +
          `Your item has been prepped and is ready for it's first firing. \n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection. \n\n` +
          `Currently your ETA is ${etaText}.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'FIRING_1':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: IN KILN - FIRING 1* \n` +
          `Your item is currently in the kiln for it's first firing cycle @ 800°C - HARDENING. \n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection. \n\n` +
          `Currently your ETA is ${etaText}.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'DIPPED_DRYING':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: DIPPED & DRYING* \n` +
          `Your item has been dipped in liquid glaze and is currently drying. \n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection. \n\n` +
          `Currently your ETA is ${etaText}.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'FIRING_2':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: IN KILN - FIRING 2* \n` +
          `Your item is in the kiln for it's second firing cycle @ 1100°C - GLAZING. \n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection. \n\n` +
          `Currently your ETA is ${etaText}.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'QC':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: QUALITY CHECK* \n` +
          `Your item has been removed from the kiln and has cooled down. Currently we are assesing the item for any damage or quality issues.\n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection. \n\n` +
          `Currently your ETA is ${etaText}.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'SUCCESS':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: SUCCESS* \n` +
          `Your item has been evaluated and the firing process was SUCCESSFUL!\n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection. \n\n` +
          `Currently your ETA is ${etaText}.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'FAILURE':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: FAILURE* \n` +
          `Your item has been evaluated and the firing process was a FAILURE!\n\n` +
          `Someone from our studio will be in contact with you shortly to discuss the issues that arose from firing the piece.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'READY_FOR_COLLECTION':
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `*STATUS: READY TO COLLECT* \n` +
          `Your item has been packaged and is ready to collect!\n\n` +
          `Please let us know when you would like to collect your item at our studio @ 37 Theo Str, Wilkoppies, Klerksdorp.\n\n` +
          `You are welcome to contact us on this number with any queries.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      case 'COLLECTED':
        return (
          `Hi ${clientName}. We would like to thank you for visiting us on ${collectionDateText || 'your collection date'} to collect your ${itemName}.\n\n` +
          `*STATUS: COLLECTED* \n\n` +
          `We can't wait to host you again! Please do make a booking @ www.urban-bloom.co.za or just reply to this message with an enquiry.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
      default:
        return (
          `Hi ${clientName}, just a quick update on your ${itemName} submitted at Urban Bloom Ceramic Cafè on ${receivedDateText}.\n\n` +
          `We will keep you posted on the progress of your item. Please allow 4-6 weeks for delivery/collection.\n\n` +
          `Kind regards,\n` +
          `Urban Bloom Ceramic Cafè`
        )
    }
  }

  const handleMarkCollected = async () => {
    if (!job) return
    setMarkingCollected(true)
    setError(null)

    const today = new Date().toISOString().slice(0, 10)

    const { error: updateError } = await supabase
      .from('artwork_jobs')
      .update({ collection_date: today, status: 'collected' })
      .eq('id', job.id)

    if (updateError) {
      setError(updateError.message)
      setMarkingCollected(false)
      return
    }

    await supabase.from('artwork_job_events').insert({
      job_id: job.id,
      event_type: 'collection',
      meta: { collection_date: today },
    })

    const updatedJob = { ...job, collection_date: today, status: 'collected' }
    setJob(updatedJob)
    setWhatsAppMessage(buildDefaultWhatsappMessage(updatedJob))
    setMarkingCollected(false)
  }

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!job) return

    const rating = feedbackRating ? parseInt(feedbackRating, 10) : null
    if (!rating) return

    setSavingFeedback(true)
    setError(null)

    const { error: insertError } = await supabase.from('artwork_job_events').insert({
      job_id: job.id,
      event_type: 'feedback',
      meta: {
        rating,
        comment: feedbackComment.trim() || null,
      },
    })

    if (insertError) {
      setError(insertError.message)
      setSavingFeedback(false)
      return
    }

    setFeedbackRating('')
    setFeedbackComment('')

    const { data: eventsData, error: eventsError } = await supabase
      .from('artwork_job_events')
      .select('*')
      .eq('job_id', job.id)
      .order('created_at', { ascending: true })

    if (!eventsError && eventsData) {
      setEvents(eventsData as unknown as ArtworkJobEvent[])
    }

    setSavingFeedback(false)
  }

  const handleSaveJobDetails = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!job) return
    setSavingJobDetails(true)
    setError(null)

    const { data, error } = await supabase
      .from('artwork_jobs')
      .update({
        title: editTitle.trim() || job.title,
        description: editDescription.trim() || null,
        received_date: editReceivedDate || null,
        status: editStatus,
      })
      .eq('id', job.id)
      .select('*')
      .single()

    if (error) {
      setError(error.message)
      setSavingJobDetails(false)
      return
    }

    setJob(data as unknown as ArtworkJob)
    setSavingJobDetails(false)
    setEditingJob(false)
  }

  const handleSaveNotes = async () => {
    if (!job) return
    setSavingNotes(true)
    setError(null)
    const value = notesValue.trim() || null
    const { data, error } = await supabase
      .from('artwork_jobs')
      .update({ internal_notes: value })
      .eq('id', job.id)
      .select('*')
      .single()
    if (error) {
      setError(error.message)
      setSavingNotes(false)
      return
    }
    setJob((prev) =>
      prev && data
        ? { ...(data as unknown as ArtworkJob), clients: prev.clients }
        : prev
    )
    setSavingNotes(false)
  }

  const handleDeleteJob = async () => {
    if (!job) return
    if (!confirm('Delete this job card and all its images/events? This cannot be undone.')) return
    setDeletingJob(true)
    setError(null)

    const { error } = await supabase.from('artwork_jobs').delete().eq('id', job.id)
    if (error) {
      setError(error.message)
      setDeletingJob(false)
      return
    }

    router.push('/admin/dashboard')
  }

  const toggleRemoveBefore = (id: string) => {
    setBeforeToRemove((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const toggleRemoveAfter = (id: string) => {
    setAfterToRemove((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const handleSaveImages = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!job) return
    setSavingImages(true)
    setError(null)

    const bucket = 'artwork-images'

    try {
      // Delete selected before images
      const beforeImagesToDelete = images.filter(
        (img) => img.type === 'before' && beforeToRemove.includes(img.id),
      )
      if (beforeImagesToDelete.length > 0) {
        const paths = beforeImagesToDelete.map((img) => img.storage_path)
        await supabase.storage.from(bucket).remove(paths)
        await supabase
          .from('artwork_job_images')
          .delete()
          .in(
            'id',
            beforeImagesToDelete.map((img) => img.id),
          )
      }

      // Delete selected after images
      const afterImagesToDelete = images.filter(
        (img) => img.type === 'after' && afterToRemove.includes(img.id),
      )
      if (afterImagesToDelete.length > 0) {
        const paths = afterImagesToDelete.map((img) => img.storage_path)
        await supabase.storage.from(bucket).remove(paths)
        await supabase
          .from('artwork_job_images')
          .delete()
          .in(
            'id',
            afterImagesToDelete.map((img) => img.id),
          )
      }

      const uploads: Promise<unknown>[] = []

      const addFiles = (files: FileList | null, type: 'before' | 'after') => {
        if (!files) return
        Array.from(files).forEach((file, index) => {
          const path = `${job.id}/${type}-${Date.now()}-${index}-${file.name}`
          uploads.push(
            supabase.storage
              .from(bucket)
              .upload(path, file)
              .then(() =>
                supabase.from('artwork_job_images').insert({
                  job_id: job.id,
                  type,
                  storage_path: path,
                  order_index: index,
                }),
              ),
          )
        })
      }

      addFiles(newBeforeFiles, 'before')
      addFiles(newAfterFiles, 'after')

      if (uploads.length > 0) {
        await Promise.all(uploads)
      }

      // Reload images
      const { data: freshImages, error: imagesError } = await supabase
        .from('artwork_job_images')
        .select('*')
        .eq('job_id', job.id)
        .order('type', { ascending: true })
        .order('order_index', { ascending: true, nullsFirst: true })

      if (!imagesError && freshImages) {
        const withUrls: ArtworkJobImage[] = (freshImages as any[]).map((img) => {
          const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(img.storage_path)
          return {
            ...(img as ArtworkJobImage),
            url: publicData?.publicUrl || '',
          }
        })
        setImages(withUrls)
      }

      setBeforeToRemove([])
      setAfterToRemove([])
      setNewBeforeFiles(null)
      setNewAfterFiles(null)
      setEditingImages(false)
    } catch (err: any) {
      setError(err?.message || 'Failed to update images')
    }

    setSavingImages(false)
  }

  const beforeImages = images.filter((img) => img.type === 'before')
  const afterImages = images.filter((img) => img.type === 'after')

  const latestFeedback = [...events]
    .filter((e) => e.event_type === 'feedback')
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))[0]

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-8">
        <p className="text-sm text-muted-foreground">Loading job…</p>
      </main>
    )
  }

  if (!job) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-8 space-y-4">
        <p className="text-sm text-red-600">Job not found.</p>
        <Button type="button" variant="outline" onClick={() => router.push('/admin/dashboard')}>
          Back to dashboard
        </Button>
      </main>
    )
  }

  const clientAvatarUrl = getClientAvatarUrl(job.clients?.avatar_path)

  const handleStatusBadgeClick = async (newStatus: (typeof ITEM_STATUSES)[number]) => {
    if (!job || newStatus === job.status) return
    setError(null)

    const { error: updateError } = await supabase
      .from('artwork_jobs')
      .update({ status: newStatus })
      .eq('id', job.id)

    if (updateError) {
      setError(updateError.message)
      return
    }

    await supabase.from('artwork_job_events').insert({
      job_id: job.id,
      event_type: 'status_change',
      old_status: job.status,
      new_status: newStatus,
    })

    const updatedJob = { ...job, status: newStatus }
    setJob(updatedJob)
    setWhatsAppMessage(buildDefaultWhatsappMessage(updatedJob))
  }

  const handleSendWhatsApp = () => {
    if (!job?.clients?.phone || !whatsAppMessage.trim()) return
    const digits = job.clients.phone.replace(/\D/g, '')
    const waNum = digits.startsWith('27') ? digits : `27${digits}`
    const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(whatsAppMessage)}`
    window.open(waUrl, '_blank')
    supabase.from('artwork_job_events').insert({
      job_id: job.id,
      event_type: 'whatsapp_sent',
      whatsapp_number: job.clients.phone,
      message_template: whatsAppMessage.trim(),
    })
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      <div className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
        <Link href="/admin/dashboard" className="underline-offset-2 hover:underline">
          ← Back to dashboard
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-mono">Job #{job.job_number || '—'}</span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setEditingJob((prev) => !prev)}
          >
            {editingJob ? 'Cancel edit' : 'Edit job card'}
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={handleDeleteJob}
            disabled={deletingJob}
          >
            {deletingJob ? 'Deleting…' : 'Delete job'}
          </Button>
        </div>
      </div>

      {error && <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-700">{error}</p>}

      {/* Top: client & item details */}
      <section className="grid gap-4 rounded-lg border bg-white p-4 shadow-sm md:grid-cols-[2fr,3fr]">
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Client</h2>
          <div className="flex items-center gap-3">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200">
              {clientAvatarUrl ? (
                <img src={clientAvatarUrl} alt="Client avatar" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs text-gray-500">No avatar</span>
              )}
            </div>
            <div className="min-w-0 text-sm">
              <p className="font-semibold text-gray-900 truncate">
                {`${job.clients?.name || ''} ${job.clients?.surname || ''}`.trim() || 'Unknown client'}
              </p>
              {job.clients?.phone && (
                <p className="text-xs text-muted-foreground truncate">{job.clients.phone}</p>
              )}
              {job.clients?.email && (
                <p className="text-xs text-muted-foreground truncate">{job.clients.email}</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Item details</h2>
            <div className="text-right">
              <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Status</p>
              <span
                className={`mt-1 inline-block rounded-full border px-3 py-1 text-xs font-semibold ${getStatusBadgeClasses(
                  job.status,
                  true,
                )}`}
                title={PROGRESS_STEPS.find((s) => s.value === job.status)?.label}
              >
                {PROGRESS_STEPS.find((s) => s.value === job.status)?.label || job.status.replace(/_/g, ' ')}
              </span>
            </div>
          </div>
          <p className="text-base font-semibold text-gray-900">{job.title}</p>
          {job.description && <p className="text-xs text-muted-foreground">{job.description}</p>}
          <div className="mt-2 flex flex-wrap gap-6">
            <div>
              <p className="text-xs font-medium text-gray-700">Received</p>
              <p className="text-base font-medium text-gray-900">{job.received_date || 'n/a'}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-700">ETA</p>
              <p className="text-base font-medium text-gray-900">
                {etaFromReceived(job.received_date) || 'n/a'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {editingJob && (
        <section className="rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">Edit job details</h2>
          <form onSubmit={handleSaveJobDetails} className="space-y-3 text-sm">
            <div>
              <label className="text-sm font-medium">Title / item</label>
              <input
                className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea
                className="mt-1 min-h-[60px] w-full rounded-md border px-3 py-2 text-sm"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />
            </div>
                <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[140px]">
                <label className="text-sm font-medium">Status</label>
                <select
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                >
                  {ITEM_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {PROGRESS_STEPS.find((step) => step.value === s)?.label || s.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex-1 min-w-[140px]">
                <label className="text-sm font-medium">Received date</label>
                <input
                  type="date"
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                  value={editReceivedDate || ''}
                  onChange={(e) => setEditReceivedDate(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button type="submit" size="sm" disabled={savingJobDetails}>
                {savingJobDetails ? 'Saving…' : 'Save changes'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setEditingJob(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </section>
      )}

      {/* Status / WhatsApp */}
      <section className="space-y-3 rounded-lg border bg-white p-4 text-sm shadow-sm">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">Status</h2>
        <div className="flex flex-wrap gap-2">
          {PROGRESS_STEPS.map((step) => {
            const active = step.value === job.status
            return (
              <button
                key={step.value}
                type="button"
                onClick={() => handleStatusBadgeClick(step.value)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusBadgeClasses(
                  step.value,
                  active,
                )}`}
              >
                {step.label}
              </button>
            )
          })}
        </div>

        {job.clients?.phone && (
          <div className="space-y-2 pt-2">
            <label className="text-sm font-medium">WhatsApp message</label>
            <textarea
              className="w-full rounded-md border px-3 py-2 text-sm"
              rows={3}
              value={whatsAppMessage}
              onChange={(e) => setWhatsAppMessage(e.target.value)}
            />
            <Button type="button" size="sm" variant="outline" onClick={handleSendWhatsApp}>
              Send WhatsApp
            </Button>
          </div>
        )}
      </section>

      {/* Notes */}
      <section className="rounded-lg border bg-white p-4 text-sm shadow-sm">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">Notes</h2>
        <textarea
          className="min-h-[120px] w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          placeholder="Add internal notes for this job…"
          value={notesValue}
          onChange={(e) => setNotesValue(e.target.value)}
        />
        <Button
          type="button"
          size="sm"
          className="mt-2"
          onClick={handleSaveNotes}
          disabled={savingNotes}
        >
          {savingNotes ? 'Saving…' : 'Save notes'}
        </Button>
      </section>

      {/* Images */}
      <section className="space-y-4 rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">Images</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setEditingImages((prev) => !prev)}
          >
            {editingImages ? 'Cancel image edit' : 'Edit images'}
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Before</h3>
            {beforeImages.length === 0 ? (
              <p className="text-sm text-muted-foreground">No before images uploaded yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {beforeImages.map((img) => (
                  <figure key={img.id} className="space-y-1 text-xs">
                    {img.url ? (
                      <img
                        src={img.url}
                        alt={img.caption || 'Before image'}
                        className="h-40 w-full rounded-md object-cover"
                      />
                    ) : (
                      <div className="flex h-40 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
                        Image URL not available
                      </div>
                    )}
                    {img.caption && <figcaption className="text-xs text-muted-foreground">{img.caption}</figcaption>}
                    {editingImages && (
                      <label className="flex items-center gap-1 text-[11px] text-red-600">
                        <input
                          type="checkbox"
                          className="h-3 w-3"
                          checked={beforeToRemove.includes(img.id)}
                          onChange={() => toggleRemoveBefore(img.id)}
                        />
                        Remove
                      </label>
                    )}
                  </figure>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">After</h3>
            {afterImages.length === 0 ? (
              <p className="text-sm text-muted-foreground">No after images uploaded yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {afterImages.map((img) => (
                  <figure key={img.id} className="space-y-1 text-xs">
                    {img.url ? (
                      <img
                        src={img.url}
                        alt={img.caption || 'After image'}
                        className="h-40 w-full rounded-md object-cover"
                      />
                    ) : (
                      <div className="flex h-40 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
                        Image URL not available
                      </div>
                    )}
                    {img.caption && <figcaption className="text-xs text-muted-foreground">{img.caption}</figcaption>}
                    {editingImages && (
                      <label className="flex items-center gap-1 text-[11px] text-red-600">
                        <input
                          type="checkbox"
                          className="h-3 w-3"
                          checked={afterToRemove.includes(img.id)}
                          onChange={() => toggleRemoveAfter(img.id)}
                        />
                        Remove
                      </label>
                    )}
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>

        {editingImages && (
          <form onSubmit={handleSaveImages} className="mt-4 space-y-3 border-t pt-3 text-sm">
            <div>
              <label className="text-sm font-medium">Add / replace before images</label>
              <input
                type="file"
                multiple
                accept="image/*"
                className="mt-1 w-full text-sm"
                onChange={(e) => setNewBeforeFiles(e.target.files)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Add / replace after images</label>
              <input
                type="file"
                multiple
                accept="image/*"
                className="mt-1 w-full text-sm"
                onChange={(e) => setNewAfterFiles(e.target.files)}
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button type="submit" size="sm" disabled={savingImages}>
                {savingImages ? 'Saving images…' : 'Save image changes'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setEditingImages(false)
                  setBeforeToRemove([])
                  setAfterToRemove([])
                  setNewBeforeFiles(null)
                  setNewAfterFiles(null)
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </section>

      <section className="grid gap-6 md:grid-cols-[2fr,3fr]">
        <div className="space-y-3 rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">Client feedback</h2>
          {latestFeedback ? (
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium">Rating:</span>{' '}
                {latestFeedback.meta?.rating ? `${latestFeedback.meta.rating}/5` : 'n/a'}
              </p>
              {latestFeedback.meta?.comment && (
                <p>
                  <span className="font-medium">Comment:</span> {latestFeedback.meta.comment}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Logged on {new Date(latestFeedback.created_at).toLocaleString()}
              </p>
            </div>
          ) : job.collection_date ? (
            <form onSubmit={handleSubmitFeedback} className="space-y-3 text-sm">
              <div className="space-y-1">
                <label className="text-sm font-medium">Rating</label>
                <select
                  className="w-full rounded-md border px-3 py-2 text-sm"
                  value={feedbackRating}
                  onChange={(e) => setFeedbackRating(e.target.value)}
                  required
                >
                  <option value="">Select rating…</option>
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} / 5
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Client comments (optional)</label>
                <textarea
                  className="min-h-[60px] w-full rounded-md border px-3 py-2 text-sm"
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                />
              </div>
              <Button type="submit" disabled={savingFeedback}>
                {savingFeedback ? 'Saving…' : 'Save feedback'}
              </Button>
            </form>
          ) : (
            <p className="text-sm text-muted-foreground">
              Mark the item as collected first, then you can log the client&apos;s feedback here.
            </p>
          )}
        </div>

        <div className="space-y-3 rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-2 text-lg font-semibold text-gray-900">Activity</h2>
          {events.length === 0 ? (
            <p className="text-sm text-muted-foreground">No activity yet.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {events.map((event) => (
                <li key={event.id} className="border-l pl-3">
                  <p className="font-medium capitalize">{event.event_type.replace(/_/g, ' ')}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(event.created_at).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  )
}

