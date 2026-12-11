import { useState } from 'react'

// Parte 1: contador simples pra entender a re-renderização.
// Cada vez que chamo setContador, o React renderiza o componente de novo com o valor novo.
export default function Contador() {
  const [contador, setContador] = useState(0)

  return (
    <section className="mb-8 rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold">Contador (Parte 1)</h2>
      <p className="my-2 text-3xl font-bold tabular-nums" data-testid="contador">
        {contador}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setContador(contador - 1)}
          className="rounded-lg bg-ink/10 px-4 py-2 font-semibold hover:bg-ink/20 focus-visible:ring-4 focus-visible:ring-ink/20"
        >
          −1
        </button>
        <button
          type="button"
          onClick={() => setContador(contador + 1)}
          className="rounded-lg bg-ink px-4 py-2 font-semibold text-white hover:bg-ink/85 focus-visible:ring-4 focus-visible:ring-ink/30"
        >
          +1
        </button>
        <button
          type="button"
          onClick={() => setContador(0)}
          className="rounded-lg px-4 py-2 font-semibold text-ink/70 hover:bg-ink/10 focus-visible:ring-4 focus-visible:ring-ink/20"
        >
          Zerar
        </button>
      </div>
    </section>
  )
}
