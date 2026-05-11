'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, Send, CheckCircle2, XCircle, ChevronDown, ChevronUp, Key } from 'lucide-react'

const TEST_MESSAGE = '🎯 D365 Cert Academy — Recordatorio de estudio!\n\n¿Cuál es la unidad de compilación y despliegue en D365 F&O?\n\nA) Modelo\nB) Paquete\nC) Proyecto de VS\nD) Solución .sln\n\nRespuesta: B — El Paquete (Package) es la unidad de compilación.'

export default function WhatsAppWidget() {
  const [open, setOpen]     = useState(false)
  const [phone, setPhone]   = useState('')
  const [apikey, setApikey] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [errMsg, setErrMsg] = useState('')

  // Cargar valores guardados
  useEffect(() => {
    setPhone(localStorage.getItem('wa_phone')  ?? '')
    setApikey(localStorage.getItem('wa_apikey') ?? '')
  }, [])

  async function handleSend() {
    const cleanPhone = phone.replace(/\s/g, '')
    if (!cleanPhone.startsWith('+') || cleanPhone.length < 10) {
      setErrMsg('Incluí el código de país, ej: +573193102055')
      setStatus('error')
      return
    }
    if (!apikey.trim()) {
      setErrMsg('Ingresá tu API key de CallMeBot')
      setStatus('error')
      return
    }

    // Guardar para la próxima vez
    localStorage.setItem('wa_phone',  cleanPhone)
    localStorage.setItem('wa_apikey', apikey.trim())

    setStatus('sending')
    setErrMsg('')

    try {
      const res = await fetch('/api/whatsapp', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, apikey: apikey.trim(), message: TEST_MESSAGE }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Error al enviar')
      setStatus('ok')
    } catch (e: unknown) {
      setErrMsg(e instanceof Error ? e.message : 'Error desconocido')
      setStatus('error')
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
         style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>

      {/* Header toggle */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
            <MessageCircle size={15} className="text-white" strokeWidth={2.5} />
          </div>
          <div className="text-left">
            <p className="font-bold text-[#111827] text-sm leading-none">Recordatorios WhatsApp</p>
            <p className="text-[11px] text-[#9CA3AF] font-medium mt-0.5">Recibí preguntas en tu teléfono</p>
          </div>
        </div>
        {open ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>

      {/* Body */}
      {open && (
        <div className="px-4 pb-4 pt-2 border-t border-gray-50 space-y-3">

          {status !== 'ok' ? (
            <>
              {/* Instrucciones */}
              <div className="bg-green-50 rounded-xl p-3 border border-green-100">
                <p className="text-xs font-bold text-green-700 mb-1">Antes de continuar:</p>
                <p className="text-xs text-green-700 leading-relaxed">
                  Enviá <span className="font-mono bg-green-100 px-1 rounded">I allow callmebot to send me messages</span> al <span className="font-bold">+34 644 60 79 97</span> por WhatsApp. Recibirás tu API key en segundos.
                </p>
              </div>

              {/* Teléfono */}
              <div>
                <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-1 block">
                  Tu número
                </label>
                <input
                  type="tel"
                  placeholder="+573193102055"
                  value={phone}
                  onChange={e => { setPhone(e.target.value); setStatus('idle'); setErrMsg('') }}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                />
              </div>

              {/* API Key */}
              <div>
                <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Key size={10} /> API Key de CallMeBot
                </label>
                <input
                  type="text"
                  placeholder="ej: 1234567"
                  value={apikey}
                  onChange={e => { setApikey(e.target.value); setStatus('idle'); setErrMsg('') }}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                />
              </div>

              {/* Error */}
              {status === 'error' && (
                <div className="flex items-start gap-2 bg-red-50 rounded-xl p-3 border border-red-100">
                  <XCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-red-600 font-medium">{errMsg}</p>
                </div>
              )}

              {/* Botón */}
              <button
                onClick={handleSend}
                disabled={status === 'sending' || !phone || !apikey}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-white text-sm transition-opacity disabled:opacity-40 hover:opacity-90 active:opacity-80"
                style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
              >
                {status === 'sending'
                  ? <span className="animate-spin">⏳</span>
                  : <Send size={14} strokeWidth={2.5} />
                }
                {status === 'sending' ? 'Enviando...' : 'Enviar mensaje de prueba'}
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3 bg-green-50 rounded-xl p-3.5 border border-green-100">
              <CheckCircle2 size={20} className="text-green-500 shrink-0" />
              <div>
                <p className="text-sm font-bold text-green-700">¡Mensaje enviado!</p>
                <p className="text-xs text-green-600 mt-0.5">Revisá tu WhatsApp en {phone}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
