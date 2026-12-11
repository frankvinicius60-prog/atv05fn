import { useState } from 'react'

export default function Checkout({ temItens, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()
    setSucesso('')

    // validação simples: nome não pode ficar vazio
    if (!nome.trim()) {
      setErro('Preencha o seu nome para finalizar a compra.')
      return
    }
    if (!temItens) {
      setErro('Adicione pelo menos um produto ao carrinho.')
      return
    }

    setErro('')
    onFinalizar()
    setSucesso(`Obrigado, ${nome.trim()}! Seu pedido foi realizado.`)
    setNome('')
  }

  const erroNome = erro.toLowerCase().includes('nome')

  return (
    <section>
      <h2 className="mb-3 text-xl font-bold">Checkout</h2>
      <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-white p-5 shadow-sm">
        <label htmlFor="nome" className="block font-semibold">
          Nome completo
        </label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          aria-invalid={erroNome}
          aria-describedby={erro ? 'erro-checkout' : undefined}
          className={`mt-1 w-full rounded-lg border-2 px-4 py-3 outline-none focus-visible:ring-4 ${
            erroNome
              ? 'border-red-600 focus-visible:ring-red-600/20'
              : 'border-ink/20 focus:border-ink focus-visible:ring-ink/15'
          }`}
        />
        {erro && (
          <p id="erro-checkout" role="alert" className="mt-2 text-sm font-medium text-red-600">
            {erro}
          </p>
        )}
        <button
          type="submit"
          className="mt-4 w-full rounded-lg bg-ink px-5 py-3 font-semibold text-white hover:bg-ink/85 focus-visible:ring-4 focus-visible:ring-ink/30"
        >
          Finalizar compra
        </button>
        {sucesso && (
          <p role="status" className="mt-3 font-semibold text-moss">
            {sucesso}
          </p>
        )}
      </form>
    </section>
  )
}
