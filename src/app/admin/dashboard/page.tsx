'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { normaliseMobileToPlus27, buildJobNumber } from '@/lib/studio-utils'
import { Plus, Pencil, Trash2, User, ArrowLeft } from 'lucide-react'

type Client = {
  id: string
  name: string
  surname?: string | null
  phone: string | null
  email: string | null
  notes: string | null
  avatar_path: string | null
}

type ArtworkJob = {
  id: string
  job_number: string | null
  client_id: string
  title: string
  description: string | null
  status: string
  received_date: string
  clients?: { name: string; surname?: string | null; phone: string | null } | null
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

const AVATAR_BUCKET = 'client-avatars'

export default function AdminDashboardPage() {
  const supabase = createClient()
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [clients, setClients] = useState<Client[]>([])
  const [jobs, setJobs] = useState<ArtworkJob[]>([])
  const [jobThumbnails, setJobThumbnails] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)
  const [clientSearch, setClientSearch] = useState('')

  const [clientModal, setClientModal] = useState<'add' | null | string>(null)
  const [clientForm, setClientForm] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    notes: '',
    avatarFile: null as File | null,
  })
  const [clientModalTab, setClientModalTab] = useState<'details' | 'jobs'>('details')
  const [clientFormPhoneDisplay, setClientFormPhoneDisplay] = useState('')
  const [savingClient, setSavingClient] = useState(false)
  const [deletingClient, setDeletingClient] = useState(false)

  const [jobModalOpen, setJobModalOpen] = useState(false)
  const [jobForm, setJobForm] = useState({
    client_id: '',
    title: '',
    description: '',
    status: 'received' as (typeof ITEM_STATUSES)[number],
    received_date: new Date().toISOString().slice(0, 10),
  })
  const [beforeFiles, setBeforeFiles] = useState<FileList | null>(null)
  const [afterFiles, setAfterFiles] = useState<FileList | null>(null)
  const [savingJob, setSavingJob] = useState(false)

  const todayStr = new Date().toISOString().slice(0, 10)
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    event_date: todayStr,
    end_date: '',
    event_time: '',
    location: 'Urban Bloom Ceramic Café',
    capacity: '',
    price: '',
    image_url: '',
    is_featured: false,
    is_active: true,
  })
  const [savingEvent, setSavingEvent] = useState(false)
  const [eventMessage, setEventMessage] = useState<string | null>(null)
  const [eventError, setEventError] = useState<string | null>(null)

  useEffect(() => {
    const init = async () => {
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

      await load()
    }

    init()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function load() {
    setLoading(true)
    setError(null)
    const [clientsRes, jobsRes, imagesRes] = await Promise.all([
      supabase.from('clients').select('*').order('surname').order('name'),
      supabase
        .from('artwork_jobs')
        .select(
          'id, job_number, client_id, title, description, status, received_date, clients ( name, surname, phone )',
        )
        .order('received_date', { ascending: false })
        .order('created_at', { ascending: false }),
      supabase
        .from('artwork_job_images')
        .select('job_id, storage_path')
        .eq('type', 'before')
        .order('created_at', { ascending: true }),
    ])
    if (clientsRes.error) setError(clientsRes.error.message)
    else setClients((clientsRes.data || []) as Client[])
    if (jobsRes.error) setError(jobsRes.error.message)
    else setJobs((jobsRes.data || []) as unknown as ArtworkJob[])

    const bucket = 'artwork-images'
    const thumbnails: Record<string, string> = {}
    if (!imagesRes.error && imagesRes.data) {
      const byJob = new Map<string, string>()
      for (const row of imagesRes.data as { job_id: string; storage_path: string }[]) {
        if (!byJob.has(row.job_id)) byJob.set(row.job_id, row.storage_path)
      }
      byJob.forEach((path, jobId) => {
        const { data } = supabase.storage.from(bucket).getPublicUrl(path)
        if (data?.publicUrl) thumbnails[jobId] = data.publicUrl
      })
    }
    setJobThumbnails(thumbnails)
    setLoading(false)
  }

  function openAddClient() {
    setClientForm({ name: '', surname: '', phone: '', email: '', notes: '', avatarFile: null })
    setClientFormPhoneDisplay('')
    setClientModal('add')
    setClientModalTab('details')
  }

  function openEditClient(c: Client) {
    setClientForm({
      name: c.name,
      surname: c.surname || '',
      phone: c.phone || '',
      email: c.email || '',
      notes: c.notes || '',
      avatarFile: null,
    })
    setClientFormPhoneDisplay(c.phone || '')
    setClientModal(c.id)
    setClientModalTab('details')
  }

  function closeClientModal() {
    setClientModal(null)
  }

  function handleClientPhoneChange(raw: string) {
    setClientFormPhoneDisplay(raw)
    const normalised = normaliseMobileToPlus27(raw)
    setClientForm((f) => ({ ...f, phone: normalised }))
  }

  function handleClientPhoneBlur() {
    const n = normaliseMobileToPlus27(clientFormPhoneDisplay)
    if (n) setClientFormPhoneDisplay(n)
  }

  async function createEvent(e: React.FormEvent) {
    e.preventDefault()
    if (!eventForm.title.trim() || !eventForm.event_date) {
      setEventError('Title and event date are required.')
      return
    }
    setSavingEvent(true)
    setEventError(null)
    setEventMessage(null)

    const payload = {
      title: eventForm.title.trim(),
      description: eventForm.description.trim() || null,
      event_date: eventForm.event_date,
      end_date: eventForm.end_date || null,
      event_time: eventForm.event_time || null,
      location: eventForm.location.trim() || null,
      capacity: eventForm.capacity ? Number(eventForm.capacity) : null,
      price: eventForm.price ? Number(eventForm.price) : null,
      image_url: eventForm.image_url.trim() || null,
      is_featured: eventForm.is_featured,
      is_active: eventForm.is_active,
    }

    const { error } = await supabase.from('events').insert(payload)

    if (error) {
      setEventError(error.message)
      setSavingEvent(false)
      return
    }

    setEventMessage('Event created. It will now appear on the Events page.')
    setEventForm({
      title: '',
      description: '',
      event_date: todayStr,
      end_date: '',
      event_time: '',
      location: 'Urban Bloom Ceramic Café',
      capacity: '',
      price: '',
      image_url: '',
      is_featured: false,
      is_active: true,
    })
    setSavingEvent(false)
  }

  async function saveClient(e: React.FormEvent) {
    e.preventDefault()
    if (!clientForm.name.trim()) return
    setSavingClient(true)
    setError(null)

    let avatarPath: string | null = null
    if (clientForm.avatarFile) {
      const path = `avatars/${clientModal === 'add' ? crypto.randomUUID() : clientModal}-${Date.now()}-${clientForm.avatarFile.name}`
      const { error: upErr } = await supabase.storage.from(AVATAR_BUCKET).upload(path, clientForm.avatarFile)
      if (upErr) {
        setError(upErr.message)
        setSavingClient(false)
        return
      }
      avatarPath = path
    }

    if (clientModal === 'add') {
      const { data, error: insertError } = await supabase
        .from('clients')
        .insert({
          name: clientForm.name.trim(),
          surname: clientForm.surname.trim() || null,
          phone: clientForm.phone || null,
          email: clientForm.email.trim() || null,
          notes: clientForm.notes.trim() || null,
          avatar_path: avatarPath,
        })
        .select('*')
        .single()
      if (insertError) setError(insertError.message)
      else {
        setClients((prev) => [...prev, data as Client].sort((a, b) => a.name.localeCompare(b.name)))
        closeClientModal()
      }
    } else {
      const updates: Partial<Client> = {
        name: clientForm.name.trim(),
        surname: clientForm.surname?.trim() || null,
        phone: clientForm.phone || null,
        email: clientForm.email.trim() || null,
        notes: clientForm.notes.trim() || null,
      }
      if (avatarPath) updates.avatar_path = avatarPath
      const { data, error: updateError } = await supabase
        .from('clients')
        .update(updates)
        .eq('id', clientModal)
        .select('*')
        .single()
      if (updateError) setError(updateError.message)
      else {
        setClients((prev) => prev.map((c) => (c.id === clientModal ? (data as Client) : c)))
        closeClientModal()
      }
    }
    setSavingClient(false)
  }

  async function deleteClient(id: string) {
    if (!confirm('Delete this client? This cannot be undone.')) return
    setDeletingClient(true)
    setError(null)
    const { error: delError } = await supabase.from('clients').delete().eq('id', id)
    if (delError) setError(delError.message)
    else {
      setClients((prev) => prev.filter((c) => c.id !== id))
      closeClientModal()
    }
    setDeletingClient(false)
  }

  function openAddJob() {
    setJobForm({
      client_id: '',
      title: '',
      description: '',
      status: 'received',
      received_date: todayStr,
    })
    setBeforeFiles(null)
    setAfterFiles(null)
    setJobModalOpen(true)
  }

  async function saveJob(e: React.FormEvent) {
    e.preventDefault()
    if (!jobForm.client_id || !jobForm.title.trim()) return
    setSavingJob(true)
    setError(null)

    const receivedDate = jobForm.received_date || todayStr
    const dateForCount = receivedDate
    const { count, error: countErr } = await supabase
      .from('artwork_jobs')
      .select('*', { count: 'exact', head: true })
      .eq('received_date', dateForCount)
    if (countErr) {
      setError(countErr.message)
      setSavingJob(false)
      return
    }
    const sequence = (count ?? 0) + 1
    const jobNumber = buildJobNumber(receivedDate, sequence)

    const { data, error: insertError } = await supabase
      .from('artwork_jobs')
      .insert({
        client_id: jobForm.client_id,
        title: jobForm.title.trim(),
        description: jobForm.description.trim() || null,
        status: jobForm.status,
        received_date: receivedDate,
        job_number: jobNumber,
      })
      .select('id')
      .single()

    if (insertError || !data) {
      setError(insertError?.message || 'Could not create job')
      setSavingJob(false)
      return
    }

    const jobId = data.id as string
    const bucket = 'artwork-images'
    const uploads: Promise<unknown>[] = []
    const addFiles = (files: FileList | null, type: 'before' | 'after') => {
      if (!files) return
      Array.from(files).forEach((file, index) => {
        const path = `${jobId}/${type}-${Date.now()}-${index}-${file.name}`
        uploads.push(
          supabase.storage.from(bucket).upload(path, file).then(() =>
            supabase.from('artwork_job_images').insert({
              job_id: jobId,
              type,
              storage_path: path,
              order_index: index,
            })
          )
        )
      })
    }
    addFiles(beforeFiles, 'before')
    addFiles(afterFiles, 'after')
    await Promise.all(uploads).catch((err) => setError(err?.message || 'Image upload failed'))

    await load()
    setJobModalOpen(false)
    setSavingJob(false)
  }

  function getAvatarUrl(path: string | null): string | null {
    if (!path) return null
    const { data } = supabase.storage.from(AVATAR_BUCKET).getPublicUrl(path)
    return data?.publicUrl || null
  }

  function formatClientDisplayName(name: string | null, surname: string | null): string {
    const safeName = (name || '').trim()
    const safeSurname = (surname || '').trim()
    if (safeSurname && safeName) return `${safeSurname}, ${safeName}`
    if (safeSurname) return safeSurname
    if (!safeName) return ''
    const parts = safeName.split(/\s+/)
    if (parts.length <= 1) return safeName
    const last = parts[parts.length - 1]
    const firstNames = parts.slice(0, -1).join(' ')
    return `${last}, ${firstNames}`
  }

  const search = clientSearch.trim().toLowerCase()
  const filteredClients = clients.filter((c) => {
    if (!search) return true
    const composite = `${c.name || ''} ${c.surname || ''} ${c.phone || ''}`.toLowerCase()
    return composite.includes(search)
  })
  const sortedClients = [...filteredClients].sort((a, b) =>
    formatClientDisplayName(a.name, a.surname || null).localeCompare(
      formatClientDisplayName(b.name, b.surname || null),
    ),
  )

  const currentClient =
    typeof clientModal === 'string' && clientModal !== 'add'
      ? clients.find((c) => c.id === clientModal) || null
      : null
  const currentAvatarUrl = currentClient ? getAvatarUrl(currentClient.avatar_path) : null

  const filteredJobs = jobs.filter((job) => {
    if (!search) return job.status !== 'collected'
    const composite = `${job.title || ''} ${job.job_number || ''} ${job.status || ''} ${
      job.clients?.name || ''
    } ${job.clients?.surname || ''} ${job.clients?.phone || ''}`.toLowerCase()
    return composite.includes(search)
  })

  const openFilteredJobs = filteredJobs.filter((job) => job.status !== 'collected')
  const currentClientJobs =
    currentClient != null ? jobs.filter((job) => job.client_id === currentClient.id) : []

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-4 text-2xl font-semibold">Studio Dashboard</h1>
        <p className="text-muted-foreground">Loading…</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Studio Dashboard</h1>
        <Button type="button" variant="outline" size="sm" asChild>
          <Link href="/" className="gap-1.5">
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
        </Button>
      </div>
      <div className="w-full">
        <input
          type="text"
          placeholder="Search by client, mobile, job number or title…"
          className="w-full rounded-md border px-3 py-3 text-sm"
          value={clientSearch}
          onChange={(e) => setClientSearch(e.target.value)}
        />
      </div>
      {error && <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Clients card */}
        <section className="rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Clients</h2>
            <Button type="button" size="sm" onClick={openAddClient} className="gap-1">
              <Plus className="h-4 w-4" />
              Add client
            </Button>
          </div>
          <div className="max-h-[420px] overflow-y-auto rounded-lg border border-gray-100">
            {clients.length === 0 ? (
              <p className="p-4 text-sm text-muted-foreground">No clients yet. Click Add client to create one.</p>
            ) : (
              <ul className="divide-y divide-gray-100">
                {sortedClients.map((c) => {
                  const avatarUrl = getAvatarUrl(c.avatar_path)
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => openEditClient(c)}
                        className="flex w-full items-center gap-3 p-3 text-left hover:bg-gray-50"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200">
                          {avatarUrl ? (
                            <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <User className="h-5 w-5 text-gray-500" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-gray-900 truncate">
                            {formatClientDisplayName(c.name, c.surname || null)}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">{c.phone || 'No mobile'}</p>
                        </div>
                        <Pencil className="h-4 w-4 shrink-0 text-gray-400" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Job cards card */}
        <section className="rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Job cards</h2>
            <Button type="button" size="sm" onClick={openAddJob} className="gap-1">
              <Plus className="h-4 w-4" />
              Add job card
            </Button>
          </div>
          <div className="max-h-[420px] overflow-y-auto rounded-lg border border-gray-100">
            {openFilteredJobs.length === 0 ? (
              <p className="p-4 text-sm text-muted-foreground">No incomplete jobs. Click Add job card to create one.</p>
            ) : (
              <ul className="divide-y divide-gray-100">
                {openFilteredJobs.map((job) => (
                  <li key={job.id}>
                    <Link
                      href={`/admin/jobs/${job.id}`}
                      className="flex w-full items-center gap-3 p-3 text-left hover:bg-gray-50"
                    >
                      <div className="shrink-0 rounded bg-gray-100 px-2 py-1 font-mono text-xs text-gray-600">
                        {job.job_number || '—'}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-900 truncate">{job.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {job.clients?.name || 'Unknown'} · {job.status.replace(/_/g, ' ')}
                        </p>
                      </div>
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded border border-gray-200 bg-gray-100">
                        {jobThumbnails[job.id] ? (
                          <img
                            src={jobThumbnails[job.id]}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                            No img
                          </div>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Events creation */}
      <section className="rounded-2xl border-2 border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Events</h2>
            <p className="text-sm text-muted-foreground">Create events that appear on the public Events page.</p>
          </div>
        </div>

        {eventError && <p className="mb-3 rounded-md bg-red-100 px-3 py-2 text-sm text-red-700">{eventError}</p>}
        {eventMessage && <p className="mb-3 rounded-md bg-green-100 px-3 py-2 text-sm text-green-700">{eventMessage}</p>}

        <form className="grid gap-4 md:grid-cols-2" onSubmit={createEvent}>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">Title *</label>
            <input
              type="text"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.title}
              onChange={(e) => setEventForm((f) => ({ ...f, title: e.target.value }))}
              required
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">Date *</label>
            <input
              type="date"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.event_date}
              onChange={(e) => setEventForm((f) => ({ ...f, event_date: e.target.value }))}
              required
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">End date</label>
            <input
              type="date"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.end_date}
              onChange={(e) => setEventForm((f) => ({ ...f, end_date: e.target.value }))}
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">Time (HH:MM, 24h)</label>
            <input
              type="time"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.event_time}
              onChange={(e) => setEventForm((f) => ({ ...f, event_time: e.target.value }))}
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-800">Description</label>
            <textarea
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              rows={3}
              value={eventForm.description}
              onChange={(e) => setEventForm((f) => ({ ...f, description: e.target.value }))}
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">Location</label>
            <input
              type="text"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.location}
              onChange={(e) => setEventForm((f) => ({ ...f, location: e.target.value }))}
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">Capacity</label>
            <input
              type="number"
              min="1"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.capacity}
              onChange={(e) => setEventForm((f) => ({ ...f, capacity: e.target.value }))}
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">Price (R)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.price}
              onChange={(e) => setEventForm((f) => ({ ...f, price: e.target.value }))}
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm font-medium text-gray-800">Image URL</label>
            <input
              type="url"
              className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
              value={eventForm.image_url}
              onChange={(e) => setEventForm((f) => ({ ...f, image_url: e.target.value }))}
            />
          </div>
          <div className="md:col-span-2 flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-800">
              <input
                type="checkbox"
                checked={eventForm.is_featured}
                onChange={(e) => setEventForm((f) => ({ ...f, is_featured: e.target.checked }))}
              />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-800">
              <input
                type="checkbox"
                checked={eventForm.is_active}
                onChange={(e) => setEventForm((f) => ({ ...f, is_active: e.target.checked }))}
              />
              Active (visible on site)
            </label>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" disabled={savingEvent} className="gap-2">
              {savingEvent ? 'Saving…' : 'Create event'}
            </Button>
          </div>
        </form>
      </section>

      {/* Client modal */}
      {clientModal !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={closeClientModal}>
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold">{clientModal === 'add' ? 'Add client' : 'Edit client'}</h3>
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-gray-50 text-xs text-gray-500">
                {currentAvatarUrl ? (
                  <img src={currentAvatarUrl} alt="Client avatar" className="h-full w-full object-cover" />
                ) : (
                  <span>No avatar</span>
                )}
              </div>
            </div>
            {clientModal !== 'add' && (
              <div className="mb-4 flex border-b text-sm">
                <button
                  type="button"
                  className={`px-3 py-2 ${
                    clientModalTab === 'details'
                      ? 'border-b-2 border-gray-900 font-medium text-gray-900'
                      : 'text-gray-500'
                  }`}
                  onClick={() => setClientModalTab('details')}
                >
                  Client details
                </button>
                <button
                  type="button"
                  className={`px-3 py-2 ${
                    clientModalTab === 'jobs'
                      ? 'border-b-2 border-gray-900 font-medium text-gray-900'
                      : 'text-gray-500'
                  }`}
                  onClick={() => setClientModalTab('jobs')}
                >
                  Job cards
                </button>
              </div>
            )}
            {clientModalTab === 'jobs' && currentClient ? (
              <div className="space-y-3">
                {currentClientJobs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No job cards for this client yet.
                  </p>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {currentClientJobs.map((job) => (
                      <li key={job.id} className="flex items-center justify-between gap-2 border-b pb-1">
                        <div>
                          <p className="font-medium">
                            {job.job_number || '—'} · {job.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Status: {job.status.replace(/_/g, ' ')} · Received: {job.received_date || 'n/a'}
                          </p>
                        </div>
                        <Link
                          href={`/admin/jobs/${job.id}`}
                          className="text-xs text-primary underline-offset-2 hover:underline"
                        >
                          Open
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="pt-2">
                  <Button type="button" variant="outline" onClick={closeClientModal}>
                    Close
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={saveClient} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <input
                    className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                    value={clientForm.name}
                    onChange={(e) => setClientForm((f) => ({ ...f, name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Surname</label>
                  <input
                    className="mt1 w-full rounded-md border px-3 py-2 text-sm"
                    value={clientForm.surname}
                    onChange={(e) => setClientForm((f) => ({ ...f, surname: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Mobile (used for WhatsApp)</label>
                  <input
                    className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                    type="tel"
                    placeholder="083 123 4567 or +27831234567"
                    value={clientFormPhoneDisplay}
                    onChange={(e) => handleClientPhoneChange(e.target.value)}
                    onBlur={handleClientPhoneBlur}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input
                    className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                    type="email"
                    value={clientForm.email}
                    onChange={(e) => setClientForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Notes</label>
                  <textarea
                    className="mt-1 min-h-[60px] w-full rounded-md border px-3 py-2 text-sm"
                    value={clientForm.notes}
                    onChange={(e) => setClientForm((f) => ({ ...f, notes: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Avatar</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-1 w-full text-sm"
                    onChange={(e) => setClientForm((f) => ({ ...f, avatarFile: e.target.files?.[0] ?? null }))}
                  />
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button type="submit" disabled={savingClient}>
                    {savingClient ? 'Saving…' : 'Save'}
                  </Button>
                  {clientModal !== 'add' && (
                    <Button
                      type="button"
                      variant="destructive"
                      disabled={deletingClient}
                      onClick={() => clientModal !== 'add' && deleteClient(clientModal)}
                    >
                      {deletingClient ? 'Deleting…' : 'Delete'}
                    </Button>
                  )}
                  <Button type="button" variant="outline" onClick={closeClientModal}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* New job modal */}
      {jobModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setJobModalOpen(false)}>
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-4 text-lg font-semibold">New job card</h3>
            <form onSubmit={saveJob} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Client</label>
                <select
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                  value={jobForm.client_id}
                  onChange={(e) => setJobForm((j) => ({ ...j, client_id: e.target.value }))}
                  required
                >
                  <option value="">Select client…</option>
                  {sortedClients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {formatClientDisplayName(c.name, c.surname || null)} {c.phone ? `(${c.phone})` : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Title / item</label>
                <input
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                  value={jobForm.title}
                  onChange={(e) => setJobForm((j) => ({ ...j, title: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <textarea
                  className="mt-1 min-h-[60px] w-full rounded-md border px-3 py-2 text-sm"
                  value={jobForm.description}
                  onChange={(e) => setJobForm((j) => ({ ...j, description: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Received date</label>
                <input
                  type="date"
                  className="mt-1 w-full rounded-md border px-3 py-2 text-sm"
                  value={jobForm.received_date}
                  onChange={(e) => setJobForm((j) => ({ ...j, received_date: e.target.value }))}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Job number will be auto-assigned (e.g. {jobForm.received_date ? buildJobNumber(jobForm.received_date, 1) : '250225-1'}).
              </p>
              <div>
                <label className="text-sm font-medium">Before images</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="mt-1 w-full text-sm"
                  onChange={(e) => setBeforeFiles(e.target.files)}
                />
              </div>
              <div>
                <label className="text-sm font-medium">After images</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="mt-1 w-full text-sm"
                  onChange={(e) => setAfterFiles(e.target.files)}
                />
              </div>
              <div className="flex gap-2 pt-2">
                <Button type="submit" disabled={savingJob}>
                  {savingJob ? 'Creating…' : 'Create job'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setJobModalOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
